#!/bin/bash
# dev-supervisor.sh — سوپروایزر دائمی سرور dev «Rental OS» (v5)
# =============================================================================
# FIX(v5-stability — ریشهٔ «سایت گیر می‌کند / بالا نمی‌آید»):
#  ۱) باگ تکرار پروسه: قبلاً اگر health-check در میانهٔ کامپایل طولانی
#     تایم‌اوت می‌شد (رفتار عادی dev)، سوپروایزر فکر می‌کرد سرور مرده و
#     یک «next dev» دوم لانچ می‌کرد که با EADDRINUSE کرش می‌کرد و حلقهٔ
#     بی‌نهایت «next dev exited rc=0» می‌ساخت + dev.log مدام خالی می‌شد.
#     حالا قبل از لانچ، وجودِ خودِ پروسه چک می‌شود (pgrep) — پروسهٔ زنده
#     یعنی «در حال کامپایل»، نه «مرده».
#  ۲) بازیافت حافظهٔ پیش‌رونده: آستانهٔ ۲۶۵۰MB عملاً هر ۲ دقیقه ری‌استارت
#     می‌زد و درخواست‌های در-جریان کاربر را می‌کشت (لودر ابدی). حالا:
#     - آستانه به ۳۴۵۰MB رفت (فقط نزدیک OOM واقعی کرنل)
#     - هر ۳ دقیقه چک می‌شود
#     - اگر کاربری «همین حالا» متصل است (اتصال ESTABLISHED روی ۳۰۰۰)
#       هرگز ری‌استارت نمی‌زنیم — فقط وقتی سایت بیکار است.
#  ۳) dev.log فقط هنگام راه‌اندازی واقعی (پروسهٔ مرده) خالی می‌شود.
# =============================================================================

ROOT="/home/z/my-project"
LOG="$ROOT/supervisor.log"
DEVLOG="$ROOT/dev.log"
# FIX(v8): آستانهٔ ۳۴۵۰ دیر بود — کرنل در ~۳.۰۸GB (قبل از رسیدن چک ۳‌دقیقه‌ای)
# OOM-kill می‌زد. آستانهٔ ۲۹۵۰ + چک هر ۶۰s = ری‌استارت کنترل‌شده قبل از مرگ.
# نکته: حالت پایدار پس از کامپایل /app حدود ~۲.۷GB است — آستانه باید بالاتر
# از آن باشد وگرنه سرورِ سالمِ در حال کار مدام ری‌استارت می‌شود.
RSS_RECYCLE_LIMIT_MB=2950   # فقط وقتی بیکار است (کاربر متصل ≠ ری‌استارت)
MEM_CHECK_INTERVAL=60       # هر ۶۰ ثانیه — واکنش سریع به رشد حافظه
log() { echo "[$(date '+%F %H:%M:%S')] $*" >> "$LOG"; }

LOCK=/tmp/rentalos-dev-supervisor.lock
if [ -f "$LOCK" ] && kill -0 "$(cat $LOCK)" 2>/dev/null; then
  log "another supervisor alive (pid $(cat $LOCK)) — exiting"
  exit 0
fi
echo $$ > "$LOCK"
log "=== supervisor v5 started (pid $$) ==="

bash "$ROOT/scripts/dev-services.sh" >> "$LOG" 2>&1
LAST_MINI_CHECK=$(date +%s)
LAST_MEM_CHECK=$(date +%s)
# FIX(v7): WARMED باید بعد از «هر» ری‌استارت سرور ریست شود — قبلاً فقط
# یک‌بار در عمرِ سوپروایزر گرم می‌شد؛ سرورِ تازه‌ری‌استارت‌شده سرد می‌ماند و
# اولین کاربر کامپایل سنگین /app را می‌کشید (ریشهٔ «در حال آماده‌سازی» ابدی).
LAST_KNOWN_PID=""
WARMED=""

next_pid() { pgrep -f "next-server" | head -1; }

# FIX(v56-heal — «درخت مسیرها پس از OOM خراب می‌شود»):
# بعد از هر بوت، یک API نمونه با POST می‌گیریم؛ اگر HTML/404 برگرداند یعنی
# درخت مسیرها ناقص بالا آمده (پس‌لرزهٔ OOM-kill). درمان قطعی: پاک‌سازی .next
# و ری‌استارت تمیز (کش دیسک سالمِ نو می‌سازد — بدون کپی خراب).
# کاناری: /api/auth/login با بدنهٔ خالی → پاسخ سالم = JSON خطای اعتبارسنجی
# (بدون ایجاد هیچ داده‌ای در DB، برخلاف کاناری demo/access).
verify_route_tree() {
  local body
  body=$(curl -s -m 30 -X POST -H "Content-Type: application/json" \
    -d '{}' "http://127.0.0.1:3000/api/auth/login" 2>/dev/null | head -c 120)
  # پاسخ سالم = JSON (با { شروع می‌شود — حتی خطای اعتبارسنجی)
  case "$body" in
    "{"*) return 0 ;;
    *) return 1 ;;
  esac
}

next_rss_mb() {
  local pid; pid=$(next_pid)
  [ -n "$pid" ] || { echo 0; return; }
  awk '/VmRSS/ {print int($2/1024)}' "/proc/$pid/status" 2>/dev/null || echo 0
}

# آیا کاربری همین حالا به سرور متصل است؟ (اتصال TCP برقرار روی ۳۰۰۰)
has_active_users() {
  ss -tn state established 2>/dev/null | grep -q ':3000' && return 0 || return 1
}

while true; do
  pid=$(next_pid)

  # FIX(v7): اگر PID عوض شد یعنی سرور ری‌استارت شده → کش گرم بی‌اعتبار است
  if [ -n "$LAST_KNOWN_PID" ] && [ "$pid" != "$LAST_KNOWN_PID" ]; then
    log "server restarted (pid $LAST_KNOWN_PID → ${pid:-none}) — resetting warm state"
    WARMED=""
  fi
  LAST_KNOWN_PID="$pid"

  if [ -n "$pid" ]; then
    # ===== پروسهٔ سرور زنده است =====
    code=$(curl -s -o /dev/null -w "%{http_code}" -m 8 http://127.0.0.1:3000/api/health 2>/dev/null)
    now=$(date +%s)

    if [ "$code" = "200" ]; then
      # FIX(v56-heal): درخت مسیرها را پس از هر بوتِ موفق، یک‌بار راستی‌آزمایی کن
      if [ -z "$ROUTE_TREE_OK" ]; then
        if verify_route_tree; then
          ROUTE_TREE_OK=1
        else
          log "route tree CORRUPT (API 404/HTML) — wiping .next and clean restart"
          pkill -f "next dev -p 3000" 2>/dev/null
          pkill -f "next-server" 2>/dev/null
          sleep 2
          rm -rf "$ROOT/.next" 2>/dev/null
          # حلقهٔ بعدی سرور را تمیز می‌آورد؛ WARMED ریست شده وگرنه گرم نمی‌شد
          WARMED=""
          ROUTE_TREE_OK=""
          echo "$(date +%s)" >> /tmp/rentalos-restart-times
          sleep 15
          continue
        fi
      fi
      # --- گرم‌کردن /app پس از هر بوت (v5): گراف سنگین AppShell حین
      # --- کامپایل تا ~۳.۳GB رم می‌گیرد؛ اگر اولین بازدید کاربر آن را
      # --- کامپایل کند، سرور OOM می‌میرد و کاربر خطای chunk می‌بیند.
      # --- گرم‌کردن در بیکاریِ بوت، این انفجار را به لحظهٔ ری‌استارت منتقل
      # --- می‌کند. فقط یک‌بار در هر عمرِ پروسه.
      if [ -z "$WARMED" ]; then
        RESTART_TIMES_FILE="/tmp/rentalos-restart-times"
        now_s=$(date +%s)
        recent=$(awk -v t="$now_s" '$1 > t-300' "$RESTART_TIMES_FILE" 2>/dev/null | wc -l)
        if [ "$recent" -ge 2 ]; then
          log "warm paused: $recent restarts in 5min (OOM-loop breaker) — cooling down"
          echo "$((now_s + 600))" > /tmp/rentalos-warm-paused-until
        fi
        if [ -f /tmp/rentalos-warm-paused-until ] && [ "$(cat /tmp/rentalos-warm-paused-until 2>/dev/null)" -gt "$now_s" ]; then
          # FIX(v11-warm-retry): قبلاً WARMED=1 «قبل» از چکِ pause ست می‌شد و
          # بعد از پایان cooldown دیگر warm برای این عمرِ پروسه هرگز اجرا نمی‌شد
          # (سرور سرد می‌ماند تا کرش بعدی). حالا WARMED فقط وقتی ست می‌شود که
          # warm واقعاً اجرا شود؛ پس از پایان cooldown چرخهٔ بعدی دوباره تلاش می‌کند.
          log "warm still paused (until $(cat /tmp/rentalos-warm-paused-until)) — will retry after cooldown"
        else
          WARMED=1
          log "warming critical routes (memory-aware) in background"
          (
            sleep 8
            # warm_one <route> [min_avail_mb] — پیش‌فرض ۱۲۰۰MB
            warm_one() {
              local route="$1"; local min_mb="${2:-1200}"
              # حافظهٔ آزاد قبل از هر درخواست — اگر کم است، کل warm متوقف شود
              avail=$(awk '/MemAvailable/ {print int($2/1024)}' /proc/meminfo 2>/dev/null || echo 9999)
              if [ "${avail:-9999}" -lt "$min_mb" ]; then
                log "warm aborted: low memory (${avail}MB < ${min_mb}MB) before $route"
                exit 0
              fi
              curl -s -o /dev/null -m 90 "http://127.0.0.1:3000$route"
              sleep 5
            }
            # FIX(v56-warm — تعریف تابع): بدون کوکی auth، سرور /app را با
            # ریدایرکت جواب می‌دهد و گراف سنگین AppShell هرگز کامپایل نمی‌شود
            # (ریشهٔ واقعی «وارد پنل نمی‌شوم»). این تابع با کوکیِ علامت
            # درخواست می‌کند + چانک‌های کلاینتِ لینک‌شده در HTML را می‌گیرد.
            warm_app_full() {
              local min_mb=1500
              avail=$(awk '/MemAvailable/ {print int($2/1024)}' /proc/meminfo 2>/dev/null || echo 9999)
              if [ "${avail:-9999}" -lt "$min_mb" ]; then
                log "warm /app aborted: low memory (${avail}MB < ${min_mb}MB)"
                return 0
              fi
              local html_file="/tmp/rentalos-warm-app.html"
              curl -s -m 120 -H "Cookie: rentalos_has_token=1" \
                -o "$html_file" -w "warm /app html: %{http_code} (%{time_total}s)\n" \
                "http://127.0.0.1:3000/app" >> "$LOG" 2>&1
              # چانک‌های کلاینتِ لینک‌شده در HTML (کامپایل تدریجی سمت سرور)
              local level1="/tmp/rentalos-warm-l1.$$"
              grep -o 'src="[^"]*\.js"' "$html_file" 2>/dev/null | sed 's/src="//;s/"$//' | sort -u | head -25 > "$level1"
              while read -r c; do
                case "$c" in
                  /*) u="http://127.0.0.1:3000$c" ;;
                  *) u="http://127.0.0.1:3000/$c" ;;
                esac
                curl -s -o /dev/null -m 90 "$u" || true
                sleep 1
                avail=$(awk '/MemAvailable/ {print int($2/1024)}' /proc/meminfo 2>/dev/null || echo 9999)
                if [ "${avail:-9999}" -lt 1200 ]; then
                  log "warm chunks aborted: low memory (${avail}MB) — بعداً ادامه می‌دهیم"
                  break
                fi
              done < "$level1"
              rm -f "$html_file" "$level1"
            }
            # FIX(v56-warm-order — ترتیب حیاتی): /app باید «اول» و روی
            # سرورِ تازه (RSS پایین ~۵۰۰-۹۰۰MB) گرم شود؛ اگر اول مسیرهای
            # سبک گرم شوند، RSS سرور به ~۲.۳GB می‌رسد و کامپایل /app دیگر
            # در RAM نمی‌گنجد → OOM بی‌پایان. ترتیب: /app → سپس سبک‌ها.
            warm_app_full
            # ۱) گیت سبک دمو/تریال/ورود (v8: مسیر /auth — بحرانی‌ترین مسیر
            # بازدیدکنندهٔ جدید؛ با کش دیسکِ بزرگ، بوتِ خودِ سرور ~۱.۹GB می‌گیرد
            # → آستانهٔ ۸۵۰MB کافی است چون کامپایل از کش تدریجی/ارزان است)
            warm_one "/auth?start=demo" 850
            # FIX(v12-preview): گرم‌کردن APIهای مسیر «ساخت حساب/دمو» —
            # اولین POST کاربر روی مسیر سرد، کامپایل همزمان با درخواست
            # بود که با فشار رم، OOM و قطعِ پیش‌نمایش می‌شد. GET روی مسیر
            # POST-only کد ۴۰۵ می‌دهد ولی ماژول کامپایل می‌شود (warm امن،
            # بدون ایجاد دادهٔ واقعی).
            warm_one "/api/trial/create" 800
            warm_one "/api/demo/access" 800
            warm_one "/api/auth/login" 800
            # اگر گرم‌کردن کامل موجب ری‌استارت شد (OOM)، سرور تازه دوباره
            # کش دیسک را دارد؛ یک تلاش نهایی سبک (HTML-only) انجام می‌شود.
            avail2=$(awk '/MemAvailable/ {print int($2/1024)}' /proc/meminfo 2>/dev/null || echo 9999)
            if [ "${avail2:-9999}" -ge 1500 ]; then
              curl -s -o /dev/null -m 90 -H "Cookie: rentalos_has_token=1" \
                "http://127.0.0.1:3000/app" >> "$LOG" 2>&1
            fi
            # ۳) APIهای پرکاربرد پنل — بعد از /app (چانک‌های اشتراکی آماده‌اند)
            warm_one "/api/files/upload" 800
            warm_one "/api/products" 800
            # ۴) لندینگ (اولین برخورد بازدیدکننده) — کم‌اولویت
            warm_one "/" 800
            log "warm routes done"
          ) &
        fi
      fi
      # --- بازیافت حافظه — فقط وقتی بیکار و واقعاً نزدیک OOM ---
      if [ $((now - LAST_MEM_CHECK)) -gt $MEM_CHECK_INTERVAL ]; then
        LAST_MEM_CHECK=$now
        RSS=$(next_rss_mb)
        if [ "$RSS" -gt "$RSS_RECYCLE_LIMIT_MB" ]; then
          if has_active_users; then
            log "mem high (RSS=${RSS}MB) but users active — defer recycle"
          else
            log "memory recycle: RSS=${RSS}MB > ${RSS_RECYCLE_LIMIT_MB}MB and idle — controlled restart"
            pkill -f "next dev -p 3000" 2>/dev/null
            pkill -f "next-server" 2>/dev/null
            sleep 2
          fi
        else
          log "memcheck ok: RSS=${RSS}MB health=200"
        fi
      fi
    else
      # پروسه زنده ولی health جواب نداد → کامپایل طولانی است؛ فقط صبر.
      log "server alive (pid $pid) but health=${code:-timeout} — compiling, waiting"
    fi

    # هر ۵ دقیقه mini-services چک شوند
    if [ $((now - LAST_MINI_CHECK)) -gt 300 ]; then
      bash "$ROOT/scripts/dev-services.sh" >> "$LOG" 2>&1
      LAST_MINI_CHECK=$now
    fi

    sleep 10
    continue
  fi

  # ===== پروسهٔ سرور واقعاً مرده است — راه‌اندازی =====
  log "next-server process not found — starting next dev"
  # FIX(v8): ثبت زمان ری‌استارت برای شکستن حلقهٔ OOM (اگر دوبار در ۵ دقیقه
  # ری‌استارت شده باشد، warm بعدی ۱۰ دقیقه عقب می‌افتد)
  echo "$(date +%s)" >> /tmp/rentalos-restart-times
  tail -20 /tmp/rentalos-restart-times > /tmp/rentalos-restart-times.tmp 2>/dev/null && mv /tmp/rentalos-restart-times.tmp /tmp/rentalos-restart-times
  : > "$DEVLOG"
  cd "$ROOT" || exit 1
  # FIX(v47-stability): «bunx next dev» به کش /tmp رجوع می‌کرد و next@latest
  # (نسخهٔ ناسازگار، بدون node_modules پروژه) را لانچ می‌کرد → سرور پشت
  # پورت می‌نشست و در حلقهٔ «npm install typescript» گیر می‌کرد (health=000
  # ابدی). حالا باینری «محلیِ» پروژه (16.1.3) مستقیم اجرا می‌شود.
  # FIX(v47-stability-2): سقف هیپ V8 «1536MB» کامپایل سنگین /app را با
  # «JavaScript heap out of memory» می‌کشت (حتی وقتی RAM آزاد بود!)، چون
  # Turbopack بخش زیادی از حافظه را داخل هیپ V8 نگه می‌دارد. سقف به 2560MB
  # بالا رفت — آستانهٔ بازیافت RSS سوپروایزر (2950) همچنان مرز نهایی است.
  env NODE_OPTIONS='--max-old-space-size=2560' TURBOPACK_MAX_WORKERS=1 NEXT_TELEMETRY_DISABLED=1 \
    "$ROOT/node_modules/.bin/next" dev -p 3000 -H 0.0.0.0 >> "$DEVLOG" 2>&1 &
  log "launched next dev (local binary, bg pid $!)"
  # چرخهٔ بعدی (۱۰ ثانیه بعد) سلامت را چک می‌کند — بدون wait که با
  # زنجیرهٔ bunx→node→next-server گره می‌خورد (باگ v5: wait زود برمی‌گشت
  # و لانچ تکراری EADDRINUSE می‌ساخت)
  sleep 10
done
