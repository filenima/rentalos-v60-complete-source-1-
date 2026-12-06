"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { toPersianDigits } from "@/lib/persian";

/* ============================================================
 * ReviewsCarousel — کاروسل مدرن نظرات مشتریان (v53)
 * ============================================================
 *  • scroll-snap بومی → سوایپ نرم روی موبایل بدون کتابخانه
 *  • پخش خودکار (۴.۵s) — با hover/touch/تعامل متوقف می‌شود
 *  • فلش‌های RTL-آگاه + نقاط ناوبری + شمارندهٔ فعال
 *  • امتیاز میانگین + تعداد نظر (اثبات اجتماعی)
 *  • بدون framer-motion — فقط CSS (روان روی ضعیف‌ترین گوشی)
 *  • محتوا server-side رندر می‌شود (prop) → سئو دست‌نخورده
 * ============================================================ */

export interface ReviewItem {
  id: string;
  name: string;
  role?: string | null;
  org?: string | null;
  content: string;
  rating: number;
  featured?: boolean;
}

/** رنگ آواتار بر اساس حرف اول — پالت برند emerald/teal */
const AVATAR_GRADS = [
  "from-emerald-500 to-teal-600",
  "from-teal-500 to-cyan-600",
  "from-emerald-600 to-green-600",
  "from-teal-600 to-emerald-700",
  "from-green-500 to-teal-700",
];

function Stars({ n, size = "h-4 w-4" }: { n: number; size?: string }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`امتیاز ${toPersianDigits(n)} از ${toPersianDigits(5)}`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`${size} ${i < n ? "fill-emerald-400 text-emerald-400" : "fill-transparent text-stone-300 dark:text-stone-600"}`}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

export function ReviewsCarousel({ reviews }: { reviews: ReviewItem[] }) {
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const [active, setActive] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const [perView, setPerView] = React.useState(1);

  // تعداد کارت در هر «صفحه» بر اساس عرض — برای نقطه‌ها
  const updatePerView = React.useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.querySelector<HTMLElement>("[data-review-card]");
    if (!first) return;
    const cardW = first.offsetWidth + 16; // + gap
    setPerView(Math.max(1, Math.round(el.offsetWidth / cardW)));
  }, []);

  // ایندکس فعال از روی scrollLeft
  const updateActive = React.useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.querySelector<HTMLElement>("[data-review-card]");
    if (!first) return;
    const cardW = first.offsetWidth + 16;
    const idx = Math.round(Math.abs(el.scrollLeft) / cardW);
    setActive(Math.min(idx, reviews.length - 1));
  }, [reviews.length]);

  React.useEffect(() => {
    updatePerView();
    const el = trackRef.current;
    if (!el) return;
    const onScroll = () => {
      window.requestAnimationFrame(updateActive);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updatePerView);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updatePerView);
    };
  }, [updateActive, updatePerView]);

  // پخش خودکار — v53 fix: بعد از پایان لمس دوباره ادامه می‌یابد (قبلاً یک لمسautoplay را برای همیشه خاموش می‌کرد)
  React.useEffect(() => {
    if (paused || reviews.length < 2) return;
    const t = setInterval(() => {
      const el = trackRef.current;
      if (!el) return;
      const first = el.querySelector<HTMLElement>("[data-review-card]");
      if (!first) return;
      const cardW = first.offsetWidth + 16;
      const isEnd = Math.abs(el.scrollLeft) + el.offsetWidth >= el.scrollWidth - 8;
      if (isEnd) {
        // RTL: برگشت به ابتدا (راست)
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: -cardW, behavior: "smooth" }); // RTL: چپ = جلو
      }
    }, 4500);
    return () => clearInterval(t);
  }, [paused, reviews.length]);

  const go = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.querySelector<HTMLElement>("[data-review-card]");
    if (!first) return;
    const cardW = first.offsetWidth + 16;
    el.scrollBy({ left: -cardW * dir, behavior: "smooth" });
  };

  if (reviews.length === 0) return null;

  const avg = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => window.setTimeout(() => setPaused(false), 4000)}
      role="region"
      aria-label="کاروسل نظرات مشتریان"
    >
      {/* نوار خلاصهٔ امتیاز */}
      <div className="mx-auto mb-8 flex w-fit flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-2xl border border-emerald-500/20 bg-emerald-500/[.06] px-5 py-3">
        <span className="flex items-center gap-2">
          <span className="text-2xl font-black text-emerald-700 dark:text-emerald-300 tnum" dir="ltr">{toPersianDigits(avg)}</span>
          <Stars n={Math.round(Number(avg))} size="h-4.5 w-4.5" />
        </span>
        <span className="h-5 w-px bg-border" aria-hidden="true" />
        <span className="text-[13px] font-semibold text-foreground/70">
          از {toPersianDigits(reviews.length)} نظر مشتریان واقعی
        </span>
      </div>

      {/* تراک کاروسل */}
      <div
        ref={trackRef}
        dir="rtl"
        className="rvw-track -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-1"
        style={{ scrollbarWidth: "none" }}
        tabIndex={0}
        aria-label="نظرات — برای مرور اسکرول کنید"
      >
        {reviews.map((r, i) => (
          <article
            key={r.id}
            data-review-card=""
            className="rvw-card group relative flex h-full w-[86%] shrink-0 snap-start flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-900/10 sm:w-[47%] lg:w-[31.5%]"
            aria-label={`نظر ${toPersianDigits(i + 1)} از ${toPersianDigits(reviews.length)}: ${r.name}`}
          >
            <Quote className="absolute left-5 top-5 h-8 w-8 text-emerald-200/70 transition-colors group-hover:text-emerald-300/90 dark:text-emerald-500/15 dark:group-hover:text-emerald-200" aria-hidden="true" />
            <Stars n={r.rating} />
            <blockquote className="mt-4 flex-1 text-[13.5px] leading-7 text-foreground/80">
              «{r.content}»
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-xs font-black text-white ${AVATAR_GRADS[i % AVATAR_GRADS.length]}`}
                aria-hidden="true"
              >
                {r.name.trim().charAt(0)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-bold text-foreground">
                  {r.name}
                  {r.role ? <span className="ms-1.5 text-[11px] font-medium text-muted-foreground">— {r.role}</span> : null}
                </p>
                {r.org ? <p className="truncate text-[11.5px] text-muted-foreground">{r.org}</p> : null}
              </div>
            </figcaption>
          </article>
        ))}
      </div>

      {/* کنترل‌ها: فلش + نقاط */}
      <div className="mt-2 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="نظر قبلی"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-foreground/70 transition hover:border-emerald-500/50 hover:text-emerald-600 active:scale-95 dark:hover:text-emerald-300"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="flex items-center gap-1.5" role="tablist" aria-label="صفحهٔ نظرات">
          {Array.from({ length: Math.min(Math.ceil(reviews.length / perView), 12) }).map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={active === i}
              aria-label={`صفحهٔ ${toPersianDigits(i + 1)}`}
              onClick={() => {
                const el = trackRef.current;
                const first = el?.querySelector<HTMLElement>("[data-review-card]");
                if (!el || !first) return;
                const cardW = first.offsetWidth + 16;
                el.scrollTo({ left: -cardW * i * perView, behavior: "smooth" });
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                active === i ? "w-6 bg-emerald-500" : "w-2 bg-stone-300 hover:bg-stone-400 dark:bg-stone-600 dark:hover:bg-stone-500"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="نظر بعدی"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-foreground/70 transition hover:border-emerald-500/50 hover:text-emerald-600 active:scale-95 dark:hover:text-emerald-300"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <style>{`
        .rvw-track::-webkit-scrollbar { display: none; }
        .rvw-track { -ms-overflow-style: none; scrollbar-width: none; }
        @media (prefers-reduced-motion: reduce) { .rvw-card { transition: none !important } }
      `}</style>
    </div>
  );
}
