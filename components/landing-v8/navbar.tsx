"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import { NavbarThemeButton } from "@/components/landing-theme-launcher";

/**
 * Navbar (v8.1 — polish + TASK-3 دو-تم) — نوبار شیشه‌ای چسبان
 * ===========================================================================
 * • بالای صفحه (روی هیرو): شفاف با متن مُد-آگاه (--lnd-hero-ink):
 *   تاریک = روشن مثل قبل، روشن = جوهر تیره روی کاغذ عاجی.
 * • بعد از ۲۴px اسکرول: شیشه‌ای با blur + قاب توکن‌محور (bg-background)
 *   → در مُد روشن و تاریک هر دو درست دیده می‌شود.
 * • TASK-3: دکمهٔ تغییر تم (روشن/تاریک/سیستم) حالا در نوبار — برجسته،
 *   هم‌ارتفاع سایر اکشن‌ها (چرخه: light → dark → system).
 * • POLLISH(G15): نشان هندسی جدید — مربع گردگوشه با شبکهٔ ۲×۲ از خانه‌های
 *   گرد (یک خانهٔ پر روشن + سه خانهٔ توپرخط)؛ خوانا در ۲۴px، بدون نشان
 *   تقویمی/تیک تزئینی. لوگوی آپلودی سوپرادمین همچنان پشتیبانی می‌شود.
 * • POLLISH(G16): «ورود» به‌صورت دکمهٔ ghost با قاب و هم‌ارتفاع CTA.
 * • موبایل: همبرگر → پنل سر پایین با انیمیشن CSS؛ بستن با Escape.
 * • هدف لمسی ≥ ۴۴px، focus-visible روی همهٔ اکشن‌ها.
 */

const NAV = [
  { href: "/#features", label: "ویژگی‌ها" },
  { href: "/#industries", label: "صنایع" },
  { href: "/#pricing", label: "تعرفه" },
  { href: "/blog", label: "وبلاگ" },
  { href: "/#faq", label: "سوالات" },
];

interface Branding {
  appName: string;
  logoUrl: string;
}

/** نشان هندسی — شبکهٔ ۲×۲ (POLLISH G15)؛ بدون آیکون تقویم/تیک */
function NavLogoMark({ logoUrl, appName }: { logoUrl?: string; appName: string }) {
  const [imgBroken, setImgBroken] = React.useState(false);
  // FIX(hydration/v55): useId در رندرهای HMR/استریم بین سرور و کلاینت پیشوند
  // متفاوت می‌ساخت (هشدار mismatch روی id گرادیان). id ایستا و قطعی —
  // این کامپوننت فقط یک‌بار در صفحه رندر می‌شود پس تصادم id ممکن نیست.
  const gid = "rental-nav-logo-grad";

  if (logoUrl && !imgBroken) {
    return (
      <img
        src={logoUrl}
        alt={appName}
        className="h-9 w-9 rounded-xl object-cover"
        onError={() => setImgBroken(true)}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 32 32"
      role="img"
      aria-label={appName}
      className="h-9 w-9 select-none rounded-xl drop-shadow-[0_2px_8px_rgba(2,32,28,.35)]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0f766e" />
          <stop offset="1" stopColor="#134e4a" />
        </linearGradient>
        <linearGradient id={`${gid}-cell`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#99f6e4" />
          <stop offset="1" stopColor="#6ee7b7" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="30" height="30" rx="9" fill={`url(#${gid})`} />
      <rect x="1.5" y="1.5" width="29" height="29" rx="8.5" fill="none" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1" />
      <rect x="17" y="8" width="7" height="7" rx="2.4" fill={`url(#${gid}-cell)`} />
      <rect x="8" y="8" width="7" height="7" rx="2.4" fill="none" stroke="#ffffff" strokeOpacity="0.9" strokeWidth="1.7" />
      <rect x="8" y="17" width="7" height="7" rx="2.4" fill="none" stroke="#ffffff" strokeOpacity="0.9" strokeWidth="1.7" />
      <rect x="17" y="17" width="7" height="7" rx="2.4" fill="none" stroke="#ffffff" strokeOpacity="0.9" strokeWidth="1.7" />
    </svg>
  );
}

export function LandingNavbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [brand, setBrand] = React.useState<Branding | null>(null);

  // v59: هدر شفاف است (بدون پس‌زمینه) و موقع اسکرول به پایین مخفی می‌شود؛
  // با اسکرول به بالا یا رسیدن به بالای صفحه دوباره ظاهر می‌شود (الگوی
  // hide-on-scroll-down رایج در سایت‌های مدرن — فضای صفحه را آزاد می‌کند).
  const lastY = React.useRef(0);
  React.useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const goingDown = y > lastY.current;
      setScrolled(y > 24);
      // فقط بعد از عبور از نوار خودش مخفی شود (فاصلهٔ امن = ارتفاع نوار × ۲)
      setHidden(goingDown && y > 128 && !open);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  // با باز شدن منوی موبایل هدر ظاهر می‌ماند
  React.useEffect(() => {
    if (open) setHidden(false);
  }, [open]);

  React.useEffect(() => {
    let alive = true;
    fetch("/api/branding")
      .then((r) => r.json())
      .then((d) => {
        if (alive && d?.appName) {
          setBrand({ appName: d.appName, logoUrl: d.logoUrl || "" });
        }
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  // بستن پنل موبایل با Escape
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const appName = brand?.appName || "اجاره‌بان";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 will-change-transform",
        hidden
          ? "pointer-events-none -translate-y-full opacity-0"
          : "translate-y-0 opacity-100",
        scrolled || open
          ? "border-b border-border bg-background/85 shadow-[0_8px_30px_-12px_rgba(2,20,18,.25)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
      aria-hidden={hidden}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* لوگو */}
        <Link
          href="/"
          className="flex min-h-[44px] items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-400"
          aria-label={`${appName} — صفحهٔ اصلی`}
        >
          <NavLogoMark logoUrl={brand?.logoUrl || undefined} appName={appName} />
          <span
            className={cn(
              "text-base font-extrabold tracking-tight transition-colors duration-300",
              scrolled || open ? "text-foreground" : "text-[var(--lnd-hero-ink)]"
            )}
          >
            {appName}
          </span>
        </Link>

        {/* ناوبری دسکتاپ */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="ناوبری اصلی">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-lg px-3.5 py-2.5 text-[13.5px] font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400",
                scrolled
                  ? "text-foreground/75 hover:bg-teal-500/10 hover:text-teal-700"
                  : "text-[var(--lnd-hero-ink)]/80 hover:bg-black/5 hover:text-[var(--lnd-hero-ink)] dark:hover:bg-white/10 dark:hover:text-white"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* اکشن‌ها — POLLISH(G16): ورود به‌صورت ghost با قاب، هم‌ارتفاع CTA
            + TASK-3: کلید تغییر تم برجسته (روشن/تاریک/سیستم) */}
        <div className="flex items-center gap-2">
          {/* v60: آیکن مینیمال تم رنگی — درخواست مالک (کلیک = تعویض تم کل سایت) */}
          <NavbarThemeButton
            className={cn(
              "h-11 w-11",
              scrolled || open
                ? "border-border bg-card/60 hover:border-teal-400/60"
                : "lnd-glass border-[var(--lnd-ghost-border)] hover:border-[var(--lnd-ghost-hover-border)]"
            )}
          />
          {/* کلید تم — همیشه نمایان (دسکتاپ + موبایل)، قاب‌دار و برجسته */}
          <ThemeToggle
            className={cn(
              "h-11 w-11 shrink-0 rounded-xl border text-[var(--lnd-hero-ink)] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400",
              scrolled || open
                ? "border-border bg-card/60 text-foreground hover:border-teal-400/60 hover:text-teal-700"
                : "lnd-glass border-[var(--lnd-ghost-border)] text-[var(--lnd-hero-ink)] hover:border-[var(--lnd-ghost-hover-border)]"
            )}
          />
          <Link
            href="/auth"
            className={cn(
              "hidden h-11 items-center rounded-xl border px-4 text-[13.5px] font-bold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 sm:inline-flex",
              scrolled || open
                ? "border-border bg-card/60 text-foreground/80 hover:border-teal-400/60 hover:text-teal-700"
                : "lnd-btn-ghost"
            )}
          >
            ورود
          </Link>
          <Link
            href="/auth?start=trial"
            className="l8-btn-primary l8-shine group inline-flex h-11 items-center gap-1.5 rounded-xl px-4 text-[13.5px] font-extrabold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 sm:px-5"
          >
            شروع رایگان
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          {/* همبرگر موبایل */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "بستن منو" : "باز کردن منو"}
            aria-expanded={open}
            aria-controls="l8-mobile-panel"
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 lg:hidden",
              scrolled || open
                ? "text-foreground hover:bg-secondary"
                : "text-[var(--lnd-hero-ink)] hover:bg-black/5 dark:hover:bg-white/10"
            )}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* پنل موبایل — سر پایین زیر نوبار */}
      {open && (
        <div
          id="l8-mobile-panel"
          className="l8-panel border-t border-border bg-background/95 backdrop-blur-2xl lg:hidden"
        >
          <nav className="mx-auto max-w-7xl px-4 pb-5 pt-2 sm:px-6" aria-label="ناوبری موبایل">
            {NAV.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                style={{ animationDelay: `${i * 55}ms` }}
                className="l8-menu-item flex min-h-[48px] items-center justify-between border-b border-border/60 py-3 text-[15.5px] font-extrabold text-foreground/85 transition-colors hover:text-teal-700"
              >
                {item.label}
                <ArrowLeft className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              </Link>
            ))}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link
                href="/auth"
                onClick={() => setOpen(false)}
                className="inline-flex h-12 items-center justify-center rounded-2xl border border-border bg-card text-[14px] font-bold text-foreground transition-colors hover:border-teal-400"
              >
                ورود
              </Link>
              <Link
                href="/auth?start=trial"
                onClick={() => setOpen(false)}
                className="l8-btn-primary inline-flex h-12 items-center justify-center rounded-2xl text-[14px] font-extrabold"
              >
                شروع رایگان
              </Link>
            </div>
            {/* TASK-3: راهنمای تم داخل پنل موبایل — کلید تم بالای پنل همیشه دیده می‌شود */}
            <p className="mt-3 text-center text-[10.5px] font-semibold text-muted-foreground">
              با کلید بالا، حالت روشن/تاریک/سیستم را عوض کنید
            </p>
          </nav>
        </div>
      )}
    </header>
  );
}
