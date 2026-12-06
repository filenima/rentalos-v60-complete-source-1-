import * as React from "react";

/* ============================================================
 * MinimalLoader — «تک‌لودر» رسمی اجاره‌بان (v60)
 * ============================================================
 * طبق خواستهٔ مالک: همهٔ صفحه‌های «در حال بارگذاری» مختلف حذف شدند و
 * فقط همین یک لودر مینیمال/مدرن در کل محصول استفاده می‌شود:
 *
 *   • نشان برند (جعبه‌ای که تقویم‌تیک می‌شود) — draw-on با CSS خالص
 *     (stroke-dashoffset؛ بدون رپینت و بدون یک بایت JS انیمیشن)
 *   • یک نوار پیشرفت باریک درست زیر نشان
 *   • نام برند + زیرنویس کوتاه (اختیاری)
 *   • دو مُد روشن/تاریک با توکن‌های --lnd-* (هیچ فلش رنگی هنگام لود)
 *   • prefers-reduced-motion → همهٔ انیمیشن‌ها خاموش
 *   • صفر وابستگی (بدون framer/radix) → در سرور و کلاینت، لندینگ و
 *     پنل، مسیر /auth و /app همه بدون هزینهٔ باندل
 *
 * variant="screen" → تمام‌صفحه (fixed inset-0) — جابه‌جایی مسیرها
 * variant="card"   → درون کارت/پنل (relative) — گیت ورود و اسکلتون‌ها
 */

export function AjarbanMark({
  className = "h-12 w-12",
  stroke,
  check,
}: {
  className?: string;
  /** رنگ استروک بدنه/حلقه‌ها — پیش‌فرض: توکن تم */
  stroke?: string;
  /** رنگ تیک — پیش‌فرض: کهربای برند */
  check?: string;
}) {
  const body = stroke ?? "var(--lnd-accent-ink, #0f766e)";
  const tick = check ?? "var(--lnd-glow-text, #f59e0b)";
  return (
    <svg
      viewBox="0 0 96 96"
      className={className}
      role="img"
      aria-label="نشان اجاره‌بان"
      fill="none"
    >
      {/* بدنهٔ جعبه/تقویم */}
      <rect
        x="18" y="22" width="60" height="56" rx="13"
        stroke={body}
        strokeWidth="4.5" strokeLinecap="round"
        strokeDasharray="232" className="ajl-box"
      />
      {/* حلقه‌های تقویم */}
      <path
        d="M34 12 v10"
        stroke={body}
        strokeWidth="4.5" strokeLinecap="round"
        strokeDasharray="26" className="ajl-hang"
      />
      <path
        d="M62 12 v10"
        stroke={body}
        strokeWidth="4.5" strokeLinecap="round"
        strokeDasharray="26" className="ajl-hang"
      />
      {/* تیک برند */}
      <path
        d="M34 52 l10 10 l20 -21"
        stroke={tick}
        strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray="50" className="ajl-check"
      />
    </svg>
  );
}

export interface MinimalLoaderProps {
  /** نام نمایشی زیر نشان */
  label?: string;
  /** زیرنویس کوتاه (وضعیت/مرحله) */
  sublabel?: string;
  /** متن کمکی ریز (مثل «تلاش ۳ از ۵») */
  hint?: string;
  /** اندازهٔ نشان */
  size?: "sm" | "md" | "lg";
  /** screen = تمام‌صفحه، card = درون‌کارت */
  variant?: "screen" | "card";
  /** روی پس‌زمینهٔ تیره — متن/نشان روشن */
  dark?: boolean;
  /** aria-label وضعیت */
  ariaLabel?: string;
}

const SIZES: Record<NonNullable<MinimalLoaderProps["size"]>, string> = {
  sm: "h-10 w-10",
  md: "h-16 w-16 sm:h-20 sm:w-20",
  lg: "h-20 w-20 sm:h-24 sm:w-24",
};

export function MinimalLoader({
  label = "اجاره‌بان",
  sublabel,
  hint,
  size = "md",
  variant = "screen",
  dark = false,
  ariaLabel = "در حال بارگذاری اجاره‌بان",
}: MinimalLoaderProps) {
  const ink = dark ? "#f0fdfa" : undefined;
  const tick = dark ? "#fbbf24" : undefined;
  const labelCls = dark
    ? "mt-4 text-base font-extrabold tracking-tight text-white"
    : "mt-4 text-base font-extrabold tracking-tight text-[var(--lnd-text,var(--foreground))]";
  const subCls = dark
    ? "mt-1 text-[12px] font-medium leading-6 text-white/65"
    : "mt-1 text-[12px] font-medium leading-6 lnd-muted";
  const hintCls = dark ? "mt-3 text-[11px] tabular-nums text-white/50" : "mt-3 text-[11px] tabular-nums lnd-muted";
  const barTrack = dark
    ? "mt-4 h-[3px] w-36 overflow-hidden rounded-full bg-white/10"
    : "mt-4 h-[3px] w-36 overflow-hidden rounded-full bg-[var(--lnd-divider,rgba(15,118,110,.18))]";
  const mark = (
    <div className="flex flex-col items-center">
      <AjarbanMark className={SIZES[size]} stroke={ink} check={tick} />
      {label ? <p className={labelCls}>{label}</p> : null}
      {sublabel ? <p className={subCls}>{sublabel}</p> : null}
      {/* نوار پیشرفت باریک — یک‌تکه، نفس‌کش */}
      <div className={barTrack}>
        <div className="ajl-bar h-full w-[55%] rounded-full bg-gradient-to-l from-teal-300 via-teal-400 to-amber-400" />
      </div>
      {hint ? (
        <p className={hintCls} dir="rtl">
          {hint}
        </p>
      ) : null}
    </div>
  );

  if (variant === "card") {
    return (
      <div
        dir="rtl"
        role="status"
        aria-live="polite"
        aria-label={ariaLabel}
        className="flex w-full flex-col items-center justify-center py-8"
      >
        {mark}
      </div>
    );
  }

  return (
    <div
      dir="rtl"
      lang="fa"
      role="status"
      aria-live="polite"
      aria-label={ariaLabel}
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[var(--lnd-loader-bg,#f7f5ef)] px-4 text-[var(--lnd-text,#1c1917)] dark:bg-[#0a1f1c] dark:text-[#e7f5f2]"
    >
      {mark}
    </div>
  );
}

export default MinimalLoader;
