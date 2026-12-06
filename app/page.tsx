import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ShieldCheck,
  Timer,
  Headset,
  TrendingUp,
  CalendarX2,
  FileSearch,
  AlarmClockOff,
  Hourglass,
  QrCode,
  CalendarRange,
  FileSignature,
  Users,
  Smartphone,
  Wallet,
  Wrench,
  Quote,
  Star,
  Sparkles,
  BarChart3,
  FileSpreadsheet,
  Calculator,
  BadgeCheck,
  Check,
  ScanLine,
  Zap,
  Play,
  Store,
  Package,
  Clock,
  CreditCard,
  MousePointerClick,
  ExternalLink,
  CheckCircle2,
  Building2,
  Camera,
  Network,
  HardHat,
  Clapperboard,
  Tent,
  Stethoscope,
  Plug,
  Truck,
  Projector,
  Sprout,
  BrainCircuit,
  Send,
  MessageCircle,
  Phone,
  Instagram,
  Linkedin,
  Plus,
  ChevronLeft,
  type LucideIcon,
} from "lucide-react";

import { JsonLd } from "@/components/seo/structured-data";
import { LandingNavbar } from "@/components/landing-v8/navbar";
import { HeroMockup } from "@/components/landing-v8/hero-mockup";
import { HeroGlassCards } from "@/components/landing-v8/hero-glass-cards";
import { SectionHeader } from "@/components/landing-v8/section-header";
import { Reveal } from "@/components/landing-v8/reveal";
import { ReviewsCarousel } from "@/components/landing-v8/reviews-carousel";
import { ReviewForm } from "@/components/landing-v8/review-form";
import { CountUp } from "@/components/landing-v8/count-up";
import { OfferCountdown } from "@/components/landing-v8/offer-countdown";
import { bidi } from "@/components/landing-v8/bidi";
import { ExcelVs } from "@/components/landing-v5/excel-vs";
import { NewsletterForm } from "@/components/landing-v5/newsletter-form";
// SPEED(v54): سه ویجت شناورِ انتهای صفحه (تماس شناور / خروج-intent / نوار چسبان
// موبایل) از باندل اولیه خارج شدند — چانک جدا + مونت پس از idle (الگوی
// اثبات‌شدهٔ lazy-blog-widgets). هیچ ظاهر/قابلیتی تغییر نکرده؛ فقط لحظهٔ
// دانلود/اجرا بعد از اولین رندر می‌افتد تا با هیدریشن/LCP رقابت نکند.
import {
  LazyFloatingContact,
  LazyExitIntentOffer,
  LazyMobileStickyCta,
} from "@/components/marketing/lazy-landing-widgets";
// SPEED(v54): دادهٔ CONTACT حالا ماژول سادهٔ بدون-کلاینت است (لینک‌های tel:
// فوتر همچنان سرور-رندر می‌مانند) — ماژول کلاینتِ FloatingContact دیگر در
// گرافِ eager صفحه نیست.
import { CONTACT } from "@/components/marketing/contact-info";
import { toPersianDigits } from "@/lib/persian";
// v59: نمادهای فوتر (اینماد/ساماندهی و…) — از پنل ادمین قابل مدیریت
import { getTrustBadges } from "@/lib/system-settings";
// v59: تبلیغ محصول هم‌گروه (افق پلاس) — مدیریت از پنل ادمین
import { getLandingPromo } from "@/lib/system-settings";
// FIX(SEO-1/aggregateRating): @id/نام هم‌تراز با Product کانونیِ گراف
// (components/seo/structured-data.tsx → generateProductSchema → #product)
import { SITE_URL, SITE_NAME } from "@/lib/seo";
// تعرفه‌ها — همان منبع واحد سرور-ساید صفحهٔ قیمت (ویرایش سوپرادمین + پله‌های
// افزایش قیمت، با کش مشترک سرور)؛ در لندینگ هیچ قیمتی هاردکد نمی‌شود.
import { getEffectivePlans, monthlyPriceOfYearly, type Plan } from "@/lib/plans";
// فروشگاه آنلاین — منبع واحد قالب‌ها (lib/storefront.ts): شمارش قالب‌ها در
// لندینگ هاردکد نیست و با افزودن قالب جدید خودکار به‌روز می‌شود.
import { STOREFRONT_TEMPLATES } from "@/lib/storefront";
import "@/components/landing-v8/landing.css";

/* ============================================================
 * اجاره‌بان — لندینگ v8.2 «بازتولید وفادار لندینگ اصلی»
 * ============================================================
 * • ساختار و زبان بصری، مطابق لندینگ اصلی (landing-dynamic):
 *   هیروی دوستونهٔ اسلیت-۹۵۰ + کارت‌های شیشه‌ای، نوار آمار bg-slate-900،
 *   ریتم سفید↔slate-50 بین بخش‌ها، تیترهای ادیتوریالی (SectionHeader)،
 *   گرید ماژول‌ها، نظرات «از زبان مشتریان» و فوتر چندستونه.
 * • پالت: سطوح تیره = slate دقیقاً مثل اصل؛ سبز اصلی = زمردی/emerald
 *   + برند teal-600؛ صفر کهربا/nارنجی.
 * • رندر: PERF — همهٔ بخش‌ها سرور-رندر؛ تنها await (getEffectivePlans)
 *   داخل Suspense استریم می‌شود؛ صفر framer-motion؛ انیمیشن‌ها CSS-only
 *   روی transform/opacity + content-visibility برای زیر تاشو.
 * • سئو: JSON-LD کامل (HowTo/FAQPage) + H1 کلیدواژه‌ای + ارث‌بری متادیتا.
 * ============================================================ */

export const metadata: Metadata = {
  // FIX(SEO-5 v56): عنوان ۸۲ کاراکتری → ۶۳ کاراکتر کلیدواژه‌محور (CTR بهتر در SERP)
  title: "نرم‌افزار اجاره تجهیزات و حسابداری | اجاره‌بان",
  description:
    "نرم‌افزار اجاره تجهیزات و حسابداری اجاره‌بان از افق پلاس: تقویم موجودی زنده، قرارداد دیجیتال با امضا، مدیریت ودیعه و خسارت، تعمیرات و سودآوری هر دستگاه. ۷ روز رایگان — بدون نیاز به کارت بانکی.",
  keywords: [
    "نرم افزار اجاره",
    "نرم افزار اجاره تجهیزات",
    "اجاره تجهیزات",
    "مدیریت اجاره",
    "سیستم اجاره ماشین آلات",
    "نرم افزار اجاره دوربین",
    "اجاره ژنراتور نرم افزار",
    "قرارداد اجاره آنلاین",
    "تقویم رزرو تجهیزات",
    "مدیریت ودیعه",
    "اجاره‌بان",
    "اجاره بان",
    "اژاربان",
    "افق پلاس",
    "نرم افزار حسابداری افق پلاس",
    "نرم افزار حسابداری اجاره",
    "نرم افزار حسابداری افق پلاس",
    "افق پلاس",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "اجاره‌بان | سیستم‌عامل مدیریت اجاره تجهیزات در ایران",
    description:
      "تقویم موجودی، قرارداد دیجیتال، ودیعه و خسارت، تعمیرات و سودآوری هر دستگاه — همه در یک نرم‌افزار فارسی.",
    url: "/",
    // FIX(3-c/og-meta): type/locale/siteName جا افتاده بود — openGraph سطح صفحه
    // شیء layout را بازنویسی می‌کند و بدون این فیلدها og:type/og:site_name/og:locale
    // در صفحهٔ اصلی منتشر نمی‌شد (تشخیص نوع صفحه برای شبکه‌های اجتماعی و کرالرها).
    type: "website",
    locale: "fa_IR",
    siteName: "اجاره‌بان",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "اجاره‌بان" }],
  },
};

/* ---------- دادهٔ ثابت (بدون DB — رندر آنی) ---------- */

/** تبدیل عدد/رشته به رقم فارسی */
const fa = (n: number | string): string => toPersianDigits(n);

const MARQUEE: Array<{ icon: LucideIcon; label: string }> = [
  { icon: HardHat, label: "ساخت و ساز" },
  { icon: Projector, label: "تجهیزات رویداد" },
  { icon: Stethoscope, label: "تجهیزات پزشکی" },
  { icon: Clapperboard, label: "تولید محتوا" },
  { icon: Truck, label: "حمل‌ونقل" },
  { icon: Sprout, label: "کشاورزی" },
  { icon: Camera, label: "دوربین و فیلم‌برداری" },
  { icon: Plug, label: "ژنراتور و برق اضطراری" },
  { icon: Network, label: "IT و سرور" },
  { icon: Tent, label: "کمپ و گردشگری" },
];

const STATS = [
  { icon: CalendarX2, value: 72, suffix: "٪", decimals: 0, label: "کاهش خطای رزرو" },
  { icon: Zap, value: 3, suffix: " برابر", decimals: 0, label: "سرعت تسویهٔ حساب" },
  { icon: Building2, value: 640, suffix: "+", decimals: 0, label: "شرکت اجاره‌ای فعال" },
  { icon: Star, value: 4.9, suffix: " از ۵", decimals: 1, label: "امتیاز رضایت کاربران" },
];

const PAINS = [
  {
    icon: FileSearch,
    num: "۰۱",
    title: "قراردادها کجا هستند؟",
    desc: "فایل‌های پراکنده در واتس‌اپ، اکسل و کمد — هر بار ۲۰ دقیقه جستجو برای یک تاریخ تحویل.",
    fix: "آرشیو دیجیتال با جست‌وجوی لحظه‌ای",
  },
  {
    icon: CalendarX2,
    num: "۰۲",
    title: "رزرو دوباره و تداخل",
    desc: "دستگاهی که همین هفته به دو مشتری قول داده شده؛ خسارت اعتبار و جبران پرهزینه.",
    fix: "تقویم موجودی با قفل ضدتداخل",
  },
  {
    icon: AlarmClockOff,
    num: "۰۳",
    title: "ودیعه‌های فراموش‌شده",
    desc: "چک‌ها و ودیعه‌هایی که سر موعد پیگیری نمی‌شوند — پول شما در جیب دیگران می‌ماند.",
    fix: "یادآوری خودکار سر موعد ودیعه",
  },
  {
    icon: Hourglass,
    num: "۰۴",
    title: "سود نامعلوم هر دستگاه",
    desc: "چند روز کار دستی برای درآمد، بدهی و سود هر دستگاه — با خطای انسانی تضمین‌شده.",
    fix: "گزارش سود هر دستگاه در ۱۰ ثانیه",
  },
];

/* ماژول‌ها — همان گرید ۹+X ماژول لندینگ اصلی، ادغام‌شده با محتوای فعلی */
const MODULES: Array<{
  icon: LucideIcon;
  title: string;
  desc: string;
  chips: string[];
  featured?: boolean;
}> = [
  {
    icon: QrCode,
    title: "مدیریت تجهیزات",
    desc: "ثبت هر دستگاه با QR، شماره سریال، تصویر و مشخصات فنی؛ موقعیت و وضعیت لحظه‌ای هر تجهیز همیشه مشخص است.",
    chips: ["QR", "سریال", "تصویر", "انبار"],
    featured: true,
  },
  {
    icon: CalendarRange,
    title: "تقویم رزرو هوشمند",
    desc: "کل ناوگان را در یک نگاه ببینید: رزرو، تحویل، بازگشت و تعمیر — با رنگ‌بندی وضعیت هر دستگاه در هر روز و قفل ضدتداخل.",
    chips: ["تقویم", "ضدتداخل"],
  },
  {
    icon: FileSignature,
    title: "قرارداد دیجیتال + امضا",
    desc: "قالب‌های آماده با شماره‌گذاری خودکار و امضای مشتری در محل؛ آرشیو امن و قابل جست‌وجو.",
    chips: ["امضا", "ودیعه", "تعهدات"],
  },
  {
    icon: Wallet,
    title: "مالی و تسویه",
    desc: "اجاره‌بها، دیرکرد، خسارت و کسری به‌صورت خودکار محاسبه و در تسویه‌حساب همان قرارداد اعمال می‌شود.",
    chips: ["اجاره‌بها", "دیرکرد", "خسارت"],
  },
  {
    icon: ScanLine,
    title: "تحویل و بازگشت با QR",
    desc: "برچسب QR روی هر دستگاه → اسکن، چک‌لیست تحویل و عکس وضعیت؛ مستندسازی کامل بدون کاغذ.",
    chips: ["QR", "ثبت عکس", "چک‌لیست"],
  },
  {
    icon: Wrench,
    title: "تعمیرات و سرویس دوره‌ای",
    desc: "یادآوری سرویس‌های دوره‌ای، ثبت هزینه تعمیرات و دیدن اثر واقعی‌شان بر سود هر دستگاه.",
    chips: ["یادآوری", "هزینه‌ها"],
  },
  {
    icon: Users,
    title: "مشتریان و اعتبار",
    desc: "پروفایل هر مشتری با سابقه اجاره، سابقه خسارت و امتیاز اعتبار؛ تصمیم‌های آگاهانه‌تر برای ودیعه.",
    chips: ["سابقه", "امتیاز اعتبار"],
  },
  {
    icon: Smartphone,
    title: "پنل مشتری",
    desc: "مشتری خودش رزرو می‌کند، قرارداد و وضعیت تحویل را دنبال می‌کند — تماس‌های تکراری حذف می‌شود.",
    chips: ["رزرو خودکار", "پیگیری"],
  },
  {
    icon: TrendingUp,
    title: "سودآوری هر دستگاه",
    desc: "درآمد، هزینه و بهره‌وری هر دستگاه به‌صورت زنده — تصمیم خرید بعدی با عدد، نه حدس.",
    chips: ["ROI", "بازگشت سرمایه"],
    featured: true,
  },
  {
    icon: BarChart3,
    title: "گزارش‌ساز کشیدنی",
    desc: "گزارش دلخواه را با کشیدن و رها کردن فیلدها بسازید و خروجی اکسل/PDF بگیرید.",
    chips: ["کشیدنی", "اکسل/PDF"],
  },
  {
    icon: BrainCircuit,
    title: "دستیار هوشمند فارسی",
    desc: "پیشنهاد قیمت، هشدار تقاضای بالا و تحلیل سودآوری هر کالا — به زبان فارسی.",
    chips: ["پیشنهاد قیمت", "هشدار تقاضا"],
  },
  {
    icon: Network,
    title: "چند شعبه و انتقال تجهیزات",
    desc: "موجودی مشترک بین شعب، انتقال بین‌شعبه با تاریخ و مقصد، و گزارش تفکیکی هر شعبه — همه در یک حساب.",
    chips: ["انتقال", "گزارش شعبه"],
  },
  {
    icon: Store,
    title: "فروشگاه آنلاین خودکار",
    desc: "چند کلیک تا وب‌سایت اختصاصی اجاره‌ای شما؛ کاتالوگ تجهیزات با عکس و موجودی روز، سفارش ۲۴ ساعته و پرداخت کارت‌به‌کارت — بدون یک خط کد.",
    chips: ["سایت اختصاصی", "سفارش ۲۴ ساعته", "کارت‌به‌کارت"],
    featured: true,
  },
];

/* ویژگی‌های فروشگاه آنلاین — محتوای سکشن ویژه (۶-ب)؛ همان قابلیت‌های
 * واقعی ماژول /shop/[slug]: قالب آماده، همگام‌سازی زنده کاتالوگ، سفارش ۲۴
 * ساعته و پرداخت کارت‌به‌کارت با رسید و تأیید یک‌کلیکی. */
const STORE_FEATURES: Array<{ icon: LucideIcon; title: string; desc: string }> = [
  {
    icon: MousePointerClick,
    title: "چند کلیک تا راه‌اندازی — بدون یک خط کد",
    desc: `از میان ${fa(
      STOREFRONT_TEMPLATES.length
    )} قالب آماده یکی را انتخاب می‌کنید، رنگ و لوگو را تنظیم می‌کنید و سایت شما با آدرس اختصاصی منتشر می‌شود؛ نه هاست می‌خواهد، نه برنامه‌نویس.`,
  },
  {
    icon: Package,
    title: "کاتالوگ تجهیزات با عکس و موجودی روز",
    desc: "قیمت، تصویر و موجودی هر تجهیز به‌صورت خودکار و زنده از همان داده‌های پنل در فروشگاه نمایش داده می‌شود؛ موجودی که تمام شد، همان لحظه روی سایت «ناموجود» می‌شود.",
  },
  {
    icon: Clock,
    title: "سفارش ۲۴ ساعته، بدون تماس تلفنی",
    desc: "مشتری هر ساعت از شبانه‌روز، بدون نصب هیچ برنامه‌ای سفارش می‌دهد؛ سفارش‌ها با اعلان درون‌برنامه‌ای وارد پنل شما می‌شوند و صبح منتظر تأیید شما هستند.",
  },
  {
    icon: CreditCard,
    title: "پرداخت کارت‌به‌کارت با رسید",
    desc: "شماره کارت فروشگاه روی صفحهٔ تسویه است؛ مشتری واریز می‌کند و تصویر رسید را بارگذاری می‌کند — تأیید نهایی یک‌کلیکی با شماست.",
  },
];

/* محصولات نمایشی موکاپ فروشگاه — تصویرسازی CSS خالص (بدون فایل تصویری)،
 * هم‌اندازهٔ شبکهٔ واقعی /shop: نام، قیمت روز، بج موجودی و دکمهٔ افزودن. */
const STORE_MOCK_PRODUCTS: Array<{
  icon: LucideIcon;
  name: string;
  price: string;
  stock: boolean;
}> = [
  { icon: Truck, name: "کامیون‌بدر ۶ چرخ", price: "۱٬۸۵۰٬۰۰۰", stock: true },
  { icon: Camera, name: "دوربین سینمایی + لنز", price: "۹۵۰٬۰۰۰", stock: true },
  { icon: Plug, name: "ژنراتور دیزلی ۲۵۰ کاوا", price: "۱٬۲۰۰٬۰۰۰", stock: false },
];

const STEPS = [
  {
    icon: FileSpreadsheet,
    title: "داده‌هایتان را وارد کنید",
    desc: "اکسل تجهیزات و مشتری‌ها را بکشید و رها کنید — درون‌ریزی هوشمند ستون‌ها را خودش تشخیص می‌دهد.",
  },
  {
    icon: CalendarRange,
    title: "رزرو و قرارداد ثبت کنید",
    desc: "در تقویم، دستگاه آزاد را انتخاب کنید؛ قرارداد با امضا و ودیعه در ۲ دقیقه صادر می‌شود.",
  },
  {
    icon: ScanLine,
    title: "با QR تحویل بدهید",
    desc: "اسکن برچسب دستگاه، چک‌لیست وضعیت و عکس — مستندسازی کامل بدون کاغذ.",
  },
  {
    icon: TrendingUp,
    title: "سود هر دستگاه را ببینید",
    desc: "درآمد، هزینه و بهره‌وری هر دستگاه به‌صورت زنده — تصمیم خرید بعدی با عدد، نه حدس.",
  },
];

/* نظرات مشتریان — همان متن‌ها و افراد لندینگ اصلی (از زبان مشتریان)
 * v53: این ۳ نظر به‌عنوان fallback استفاده می‌شوند اگر دیتابیس خالی بود. */
const TESTIMONIALS = [
  {
    quote:
      "قبلاً تداخل رزروها را با تماس تلفنی و اسم‌نویسی حل می‌کردیم و هر ماه یک سوءتفاهم داشتیم. حالا تقویم موجودی همه‌چیز را جلوی چشم همه است؛ تداخل رزرو عملاً صفر شده و دیرکرد ماهانه حدود ۴۰٪ افت کرده.",
    name: "رضا کاظمی",
    role: "مدیرعامل",
    org: "شرکت اجاره ماشین‌آلات ساختمانی — تهران",
    initials: "رک",
    avatarClass: "bg-teal-600 text-white",
    meta: "۴۸ دستگاه · ۳ شعبه",
  },
  {
    quote:
      "چک‌لیست عکس قبل و بعد از تحویل، اختلاف‌های همیشگی ما با تیم‌های تولید را تمام کرد. قرارداد دیجیتال با امضای همان‌جا روی موبایل بسته می‌شود و آرشیو پیداکردن هر قرارداد چند ثانیه طول می‌کشد، نه چند ساعت.",
    name: "سارا محمدی",
    role: "مدیر عملیات",
    org: "مجموعه اجاره تجهیزات فیلم‌برداری",
    initials: "سم",
    avatarClass: "bg-emerald-500 text-white",
    meta: "۳۲۰ قلم تجهیز تصویری",
  },
  {
    quote:
      "گزارش سودآوری هر دستگاه چشمم را باز کرد؛ فهمیدم دو کمپرسور فقط جا زده‌اند و ژنراتورها صف مشتری دارند. همان دو تا را فروختم و به‌جایش ژنراتور گرفتم — این تصمیم، هزینه اشتراک چند ساله را یک‌شب برگرداند.",
    name: "قاسم نعمتی",
    role: "مالک",
    org: "اجاره ژنراتور و کمپرسور — اصفهان",
    initials: "قن",
    avatarClass: "bg-slate-800 text-white",
    meta: "۱۹ ژنراتور و کمپرسور",
  },
];

/** v53 — نظرات از دیتابیس (تأییدشدهٔ ادمین) + کاروسل + فرم ثبت نظر */
async function TestimonialsData() {
  let reviews: Array<{
    id: string; name: string; role?: string | null; org?: string | null;
    content: string; rating: number; featured?: boolean;
  }> = [];
  try {
    const { db } = await import("@/lib/db");
    const rows = await db.siteReview.findMany({
      where: { status: "APPROVED" },
      orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
      take: 30,
      select: { id: true, name: true, role: true, org: true, content: true, rating: true, featured: true },
    });
    reviews = rows;
  } catch {
    // db در دسترس نیست — fallback به ۳ نظر اصلی
  }
  // fallback: اگر دیتابیس خالی بود، ۳ نظر اصلی لندینگ نمایش داده شود
  // FIX(SEO-1/aggregateRating): fallback فقط «نمایشی» است — نظرات هاردکدشدهٔ
  // لندینگ دادهٔ واقعی کاربران نیستند و هرگز نباید به‌عنوان Review/AggregateRating
  // در JSON-LD منتشر شوند (امتیاز ساختگی = ریسک جریمهٔ rich snippet گوگل).
  let isFallback = false;
  if (reviews.length === 0) {
    isFallback = true;
    reviews = TESTIMONIALS.map((t, i) => ({
      id: `fallback-${i}`,
      name: t.name,
      role: t.role,
      org: t.org,
      content: t.quote,
      rating: 5,
      featured: false,
    }));
  }

  const avg = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : "5.0";

  // FIX(SEO-1/aggregateRating): اسکیما فقط با «نظرات واقعی تأییدشدهٔ دیتابیس»
  // (≥۳ رأی — همان سیاست getRealRating در structured-data.tsx) منتشر می‌شود؛
  // @id/نام هم‌تراز با Product کانونی گراف (#product) تا گوگل دو موجودیت
  // Product جدا نبیند (entity dedup — نسخهٔ کانونی از GatedProductJsonLd
  // روی همین مسیر / منتشر می‌شود).
  const canEmitRating = !isFallback && reviews.length >= 3;

  return (
    <>
      <div className="mt-12">
        <ReviewsCarousel reviews={reviews} />
      </div>

      {/* AggregateRating JSON-LD — سئو: ستاره‌ها در نتایج گوگل */}
      {canEmitRating && (
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          "@id": `${SITE_URL}/#product`,
          name: SITE_NAME,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: avg,
            reviewCount: reviews.length,
            bestRating: 5,
            worstRating: 1,
          },
          review: reviews.slice(0, 8).map((r) => ({
            "@type": "Review",
            author: { "@type": "Person", name: r.name },
            reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
            reviewBody: r.content,
          })),
        }}
      />
      )}

      {/* فرم ثبت نظر — پیش‌فرض ۵ ستاره، قابل کم/زیاد شدن */}
      <div className="mt-14" id="review-form-wrap">
        <Reveal delay={60}>
          <ReviewForm />
        </Reveal>
      </div>
    </>
  );
}

const FAQS = [
  {
    q: "بهترین نرم‌افزار اجاره تجهیزات در ایران چیست؟",
    a: "اجاره‌بان؛ سیستم‌عامل تخصصی مدیریت اجاره تجهیزات با تقویم رزرو ضدتداخل، قرارداد دیجیتال و سود هر دستگاه — کاملاً فارسی و با پشتیبانی ۷ روز هفته.",
    link: { href: "/features", label: "مشاهدهٔ امکانات" },
  },
  {
    q: "آیا برای اجاره ماشین‌آلات سنگین هم مناسب است؟",
    a: "بله؛ مدیریت ساعت‌کاری، اپراتور، ودیعهٔ چک و قرارداد ماشین‌آلات سنگین دقیقاً برای همین تجهیزات طراحی شده است. سود هر دستگاه هم به‌صورت زنده محاسبه می‌شود.",
    link: { href: "/features", label: "قابلیت‌های ماشین‌آلات" },
  },
  {
    q: "اجاره‌بان دقیقاً چه کارهایی برایم انجام می‌دهد؟",
    a: "کل چرخهٔ اجاره را یک‌جا می‌بندد: رزرو بدون تداخل، قرارداد با امضای مشتری، ودیعه و خسارت، تحویل با QR و فاکتور. گزارش سود واقعی هر دستگاه هم زنده تولید می‌شود.",
    link: { href: "/features", label: "فهرست کامل قابلیت‌ها" },
  },
  {
    q: "چقدر طول می‌کشد تا راه بیندازم؟",
    a: "ثبت‌نام ۲ دقیقه است و با درون‌ریزی اکسل تجهیزات، بیشتر کسب‌وکارها همان روز اول قرارداد صادر می‌کنند. انتقال داده‌ها توسط تیم پشتیبانی رایگان انجام می‌شود.",
    link: { href: "/auth?start=trial", label: "شروع رایگان" },
  },
  {
    q: "داده‌های من امن است؟",
    a: "بله؛ رمزنگاری در انتقال و ذخیره، پشتیبان‌گیری خودکار روزانه و کنترل دسترسی نقش‌محور فعال است. داده‌ها متعلق به شماست و خروجی کامل اکسل/PDF همیشه در دسترس است.",
    link: { href: "/legal", label: "سیاست داده‌ها" },
  },
  {
    q: "اگر رضایت نداشتم چه؟",
    a: "۷ روز اول کاملاً رایگان است بدون نیاز به کارت بانکی؛ بعد از آن هم تا ۱۴ روز ضمانت بازگشت کامل وجه دارید. کافی است یک پیام بدهید — بدون قیدوشرط.",
    link: { href: "/pricing", label: "جزئیات تعرفه" },
  },
  {
    q: "با نرم‌افزار حسابداری فعلی‌ام سازگار است؟",
    a: "خروجی استاندارد اکسل/CSV می‌گیرید و در حسابداری خودتان وارد می‌کنید. در پلن‌های بالاتر اتصال مستقیم به حسابداری از جمله افق پلاس هم فعال می‌شود.",
    link: { href: "/pricing", label: "مقایسهٔ پلن‌ها" },
  },
  {
    q: "روی موبایل هم کار می‌کند؟",
    a: "کاملاً؛ اجاره‌بان وب‌اپلیکیشن واکنش‌گرا و PWA است و بدون نصب از مرورگر اجرا می‌شود. اسکن QR تحویل و امضای مشتری دقیقاً برای موبایل طراحی شده‌اند.",
    link: { href: "/features", label: "امکانات موبایل" },
  },
];

/* صنایع — کارت‌های تصویری (AVIF بهینه؛ همهٔ فایل‌ها در public/images موجودند) */
const INDUSTRIES: Array<{ img: string; title: string; desc: string }> = [
  { img: "/images/rental-excavator.avif", title: "ماشین‌آلات ساختمانی", desc: "بیل مکانیکی، لودر و جرثقیل" },
  { img: "/images/rental-event.avif", title: "تجهیزات رویداد", desc: "صدا، نور و غرفه‌سازی" },
  { img: "/images/rental-medical.avif", title: "تجهیزات پزشکی", desc: "تخت، اکسیژن‌ساز و مانیتورینگ" },
  { img: "/images/rental-camera-gear.avif", title: "دوربین و تولید محتوا", desc: "بدنه، لنز و استابیلایزر" },
  { img: "/images/rental-generator.avif", title: "ژنراتور و برق اضطراری", desc: "دیزل ژنراتور و UPS" },
  { img: "/images/rental-drone.avif", title: "پهپاد و تصویربرداری هوایی", desc: "نقشه‌برداری و فیلم هوایی" },
  { img: "/images/rental-construction.avif", title: "ابزار و داربست", desc: "قالب‌بندی و تجهیزات ساخت" },
  { img: "/images/rental-vr.avif", title: "واقعیت مجازی و AR", desc: "گیمینگ، نمایشگاه و آموزش" },
  { img: "/images/rental-led-screen.avif", title: "نمایشگر LED", desc: "کنفرانس، کنسرت و تبلیغات" },
  { img: "/images/rental-crane-truck.avif", title: "حمل‌ونقل و بالابر", desc: "کامیون‌بدر و لیفتراک" },
];

const FOOTER_COLS = [
  {
    title: "محصول",
    links: [
      { href: "/features", label: "امکانات" },
      { href: "/pricing", label: "تعرفه" },
      { href: "/roi-calculator", label: "محاسبهٔ ROI" },
      { href: "/compare", label: "مقایسه با رقبا" },
      { href: "/app", label: "ورود به پنل" },
    ],
  },
  {
    title: "منابع",
    links: [
      { href: "/services", label: "خدمات رشد" },
      { href: "/blog", label: "وبلاگ تخصصی اجاره" },
      { href: "/industries", label: "صنایع اجاره" },
      { href: "/cities", label: "شهرها و نمایندگان" },
      { href: "/case-studies", label: "مطالعات موردی" },
      { href: "/glossary", label: "واژه‌نامهٔ اجاره" },
      { href: "/podcasts", label: "پادکست" },
      { href: "/tutorials", label: "آموزش‌ها" },
    ],
  },
  {
    title: "شرکت",
    links: [
      { href: "/ofogh-plus", label: "درباره افق پلاس" },
      { href: "/partners", label: "همکاری در فروش" },
      { href: "/press", label: "روابط عمومی" },
      { href: "/api-docs", label: "مستندات API" },
    ],
  },
  {
    title: "قانونی",
    links: [
      { href: "/legal", label: "حریم خصوصی" },
      { href: "/legal", label: "شرایط استفاده" },
      { href: "/legal", label: "سیاست داده‌ها" },
    ],
  },
];

/* ============================================================
 * PERF(3-FIX/fix6) — بخش تعرفه: کامپوننت async + مرزهای Suspense
 * ============================================================
 * تنها await سرور این صفحه، تعرفه‌هاست (getEffectivePlans — کش ۶۰ثانیه‌ایِ
 * مشترک با layout). جدا شدن آن از بدنهٔ صفحه یعنی پوسته (هیرو + بالای تاشو)
 * بلافاصله استریم می‌شود و بخش تعرفه به‌محض آماده‌شدن داده در همان جایگاه
 * می‌نشیند. داده و جریان اطلاعات دقیقاً همان قبلی است.
 */
async function PricingTeaser() {
  // تعرفه‌های تیزر — از همان منبع واحد /pricing: ویرایش سوپرادمین و پله‌های
  // افزایش قیمت به‌صورت خودکار اعمال می‌شوند (هیچ قیمتی اینجا هاردکد نیست).
  const effectivePlans = await getEffectivePlans();
  const teaserPlans = (["basic", "pro", "enterprise"] as const)
    .map((id) => effectivePlans.find((p) => p.id === id))
    .filter((p): p is Plan => Boolean(p));
  return (
        <section
          id="pricing"
          aria-labelledby="pricing-title"
          className="lnd-section l8-below scroll-mt-24 py-20 sm:py-24"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="تعرفه شفاف"
              title="بدون هزینه راه‌اندازی، بدون قرارداد بلندمدت"
              description="هر زمان خواستید ارتقا بگیرید یا پلن را تغییر دهید؛ همهٔ پلن‌ها با ۷ روز رایگان شروع می‌شوند و پرداخت سالانه ۲ ماه تخفیف دارد."
            />

            {/* پیشنهاد ویژهٔ جاری سایت (همان پیام صفحهٔ تعرفه) + شمارش معکوس پایان هفتهٔ کاری */}
            <Reveal delay={120} className="mx-auto mt-8 flex max-w-2xl flex-wrap items-center justify-center gap-3">
              <div className="l8-offer-pill flex items-center gap-2.5 rounded-full px-4 py-2.5 text-[12px] font-extrabold">
                <span
                  className="l8-dot h-1.5 w-1.5 rounded-full"
                  style={{ background: "var(--glow, #10b981)" }}
                  aria-hidden="true"
                />
                پیشنهاد ۱۰ مشتری اول: ۳۰٪ تخفیف سال اول
              </div>
              <OfferCountdown />
            </Reveal>

            <div className="mt-12 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {teaserPlans.map((p, i) => {
                const monthlyFa =
                  p.priceToman > 0
                    ? (monthlyPriceOfYearly(p.priceToman) / 1_000_000).toLocaleString("fa-IR", {
                        maximumFractionDigits: 1,
                      })
                    : "توافقی";
                const yearlyFa =
                  p.priceToman > 0 ? `${p.priceToman.toLocaleString("fa-IR")} تومان` : "قرارداد توافقی";
                const features = p.features.slice(0, 5);
                const hot = p.popular === true;
                return (
                  <Reveal key={p.id} delay={i * 90} className="h-full">
                    <article
                      className={`relative flex h-full flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7 ${
                        hot
                          ? "border-teal-500 bg-card shadow-xl shadow-teal-600/10 ring-2 ring-teal-600/20"
                          : "border-border bg-card hover:border-teal-500/40 hover:shadow-lg hover:shadow-teal-900/5"
                      }`}
                    >
                      {hot && (
                        <span className="absolute -top-3 right-5 inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-extrabold text-white shadow-md shadow-emerald-500/30">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          محبوب‌ترین
                        </span>
                      )}
                      <h3 className="text-base font-bold text-foreground">{p.name}</h3>
                      <p className="mt-1 min-h-[2.5rem] text-xs leading-relaxed text-muted-foreground">
                        {p.description}
                      </p>
                      <p className="mt-5 flex items-baseline gap-1.5">
                        <span
                          className={`text-3xl font-extrabold tracking-tight ${
                            hot ? "text-teal-600 dark:text-teal-400" : "text-foreground"
                          }`}
                        >
                          {monthlyFa}
                        </span>
                        <span className="text-xs font-bold text-muted-foreground">میلیون تومان / ماه</span>
                      </p>
                      <p className="mt-1.5 text-xs font-medium text-muted-foreground">
                        پرداخت سالانه: {yearlyFa}
                      </p>
                      <ul className="mt-5 flex-1 space-y-2" aria-label="خلاصه پلن">
                        {features.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-xs text-foreground/75">
                            <Check
                              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                hot ? "text-teal-600 dark:text-teal-400" : "text-muted-foreground/60"
                              }`}
                              aria-hidden="true"
                            />
                            {f}
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={hot ? "/auth?start=trial" : "/pricing"}
                        className={`mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-xl text-[13.5px] font-extrabold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 ${
                          hot
                            ? "l8-btn-primary l8-shine"
                            : "border border-teal-500/40 bg-card text-teal-700 hover:-translate-y-0.5 hover:bg-teal-500/10 dark:text-teal-300"
                        }`}
                      >
                        {hot ? "شروع رایگان ۷ روزه" : `جزئیات پلن ${p.name}`}
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </article>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={200}>
              <div className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[12px] font-bold text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4.5 w-4.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                  ضمانت بازگشت ۱۴ روزه
                </span>
                <span className="flex items-center gap-1.5">
                  <Headset className="h-4.5 w-4.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                  پشتیبانی فارسی ۷ روز هفته
                </span>
                <span className="flex items-center gap-1.5">
                  <Calculator className="h-4.5 w-4.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                  راه‌اندازی و انتقال داده رایگان
                </span>
              </div>
            </Reveal>

            <Reveal delay={280}>
              <div className="mt-8 flex justify-center">
                <Link
                  href="/pricing"
                  className="inline-flex h-12 items-center gap-2 rounded-xl border border-teal-500/40 bg-card px-8 text-base font-bold text-teal-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-500/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 dark:text-teal-300"
                >
                  مشاهده تعرفه کامل
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
  );
}

/** جای‌نگهدار حداقلی هم‌شکل بخش تعرفه — فقط حین استریم سرور دیده می‌شود */
function PricingTeaserFallback() {
  return (
    <section aria-hidden="true" className="lnd-section l8-below scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto h-8 w-64 max-w-full rounded skeleton" />
        <div className="mx-auto mt-4 h-4 w-80 max-w-full rounded skeleton" />
        <div className="mx-auto mt-5 h-9 w-72 max-w-full rounded-full skeleton" />
        <div className="mx-auto mt-12 grid max-w-5xl items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex h-[24rem] flex-col rounded-2xl border border-border bg-card/60 p-6">
              <div className="h-5 w-28 rounded skeleton" />
              <div className="mt-2.5 h-3 w-36 rounded skeleton" />
              <div className="mt-6 h-9 w-40 rounded skeleton" />
              <div className="mt-8 flex-1 space-y-3">
                {Array.from({ length: 5 }).map((_, k) => (
                  <div key={k} className="h-3 w-full rounded skeleton" />
                ))}
              </div>
              <div className="mt-8 h-11 w-full rounded-xl skeleton" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** جای‌نگهدار حداقلی هم‌شکل بخش نظرات — فقط حین استریم سرور دیده می‌شود */
function TestimonialsFallback() {
  return (
    <section aria-hidden="true" className="lnd-section-alt l8-below scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto h-8 w-72 max-w-full rounded skeleton" />
        <div className="mx-auto mt-4 h-4 w-64 max-w-full rounded skeleton" />
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex h-72 flex-col rounded-2xl border border-border bg-card/60 p-6">
              <div className="h-4 w-24 rounded skeleton" />
              <div className="mt-5 h-3 w-full rounded skeleton" />
              <div className="mt-2.5 h-3 w-11/12 rounded skeleton" />
              <div className="mt-2.5 h-3 w-4/5 rounded skeleton" />
              <div className="mt-2.5 h-3 w-2/3 rounded skeleton" />
              <div className="mt-auto flex items-center gap-3 border-t border-border pt-4">
                <div className="h-10 w-10 rounded-full skeleton" />
                <div className="flex-1">
                  <div className="h-3.5 w-28 rounded skeleton" />
                  <div className="mt-1.5 h-3 w-36 rounded skeleton" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** جای‌نگهدار حداقلی هم‌شکل بخش سوالات متداول — فقط حین استریم سرور دیده می‌شود */
function FaqFallback() {
  return (
    <section aria-hidden="true" className="lnd-section l8-below scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto h-9 w-56 max-w-full rounded skeleton" />
        <div className="mx-auto mt-12 max-w-3xl space-y-3.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-[4.4rem] rounded-2xl border border-border bg-card/60" />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
 * فروشگاه آنلاین — لینک «نمونهٔ زنده» (سرور-ساید)
 * ============================================================
 * نخستین فروشگاه فعال دیتابیس به‌عنوان نمونه لینک می‌شود؛ اگر هیچ
 * فروشگاه فعالی وجود نداشت، لینک رندر نمی‌شود تا لینک مرده در لندینگ
 * منتشر نشود. مثل تعرفه و نظرات داخل Suspense استریم می‌شود تا پوستهٔ
 * صفحه (هیرو + بخش‌های ایستا) بدون انتظار روی این کوئری رندر شود. */
async function StorefrontDemoLink() {
  let active: { slug: string } | null = null;
  try {
    const { db } = await import("@/lib/db");
    active = await db.storefront.findFirst({
      where: { isActive: true },
      orderBy: { createdAt: "asc" },
      select: { slug: true },
    });
  } catch {
    // db در دسترس نیست — نمونهٔ زنده‌ای برای نمایش نیست
  }
  if (!active) return null;
  return (
    <Link
      href={`/shop/${active.slug}`}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 text-[13.5px] font-extrabold text-white shadow-md shadow-teal-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 dark:bg-teal-500 dark:hover:bg-teal-400"
    >
      <Store className="h-4 w-4" aria-hidden="true" />
      نمونهٔ فروشگاه زنده
      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
    </Link>
  );
}

/** v59: نمادهای اعتماد فوتر — مدیریت‌شده از پنل ادمین (تب «نمادهای اعتماد»).
 * ادمین کد HTML نماد (اینماد/ساماندهی/…) را ثبت می‌کند و همین‌جا رندر می‌شود.
 * اگر هنوز نمادی ثبت نشده باشد، هیچ چیز اضافه‌ای رندر نمی‌شود. */
async function FooterTrustBadges() {
  let badges: Array<{ id: string; title: string; html: string; enabled: boolean }> = [];
  try {
    badges = await getTrustBadges();
  } catch {
    // دیتابیس در دسترس نیست — بدون نماد رندر می‌شود (فوتر نمی‌افتد)
  }
  if (!badges.length) return null;
  return (
    <div className="mt-8 border-t border-[var(--lnd-footer-divider)] pt-6">
      <p className="mb-3 text-[11px] font-bold text-[var(--lnd-footer-muted)]">نمادها و نشان‌های اعتماد</p>
      <div className="flex flex-wrap items-center gap-3">
        {badges.map((b) => (
          <div
            key={b.id}
            title={b.title || undefined}
            className="lnd-footer-badge flex items-center justify-center rounded-xl bg-white/95 p-2 shadow-md ring-1 ring-black/5 transition-transform hover:-translate-y-0.5 dark:bg-white/90"
          >
            {/* نمادها HTML دلخواه ادمین‌اند (کد رسمی اینماد/ساماندهی) */}
            <div dangerouslySetInnerHTML={{ __html: b.html }} />
          </div>
        ))}
      </div>
    </div>
  );
}

/** v59: بنر مینیمال محصول هم‌گروه (افق پلاس) — مدیریت کامل از پنل ادمین
 * (تب «تبلیغ لندینگ»): فعال/غیرفعال + ویرایش متن‌ها و لینک. */
async function LandingPromoSection() {
  let promo: Awaited<ReturnType<typeof getLandingPromo>> | null = null;
  try {
    promo = await getLandingPromo();
  } catch {
    promo = null; // دیتابیس در دسترس نیست — بدون تبلیغ رندر می‌شود
  }
  if (!promo?.enabled || !promo.title) return null;
  return (
    <section aria-label={`معرفی ${promo.title}`} className="lnd-section-alt l8-below border-y border-border py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal delay={40}>
          <div className="group relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-l from-emerald-500/[.07] via-card to-teal-500/[.05] p-6 shadow-sm transition-shadow hover:shadow-lg hover:shadow-emerald-900/10 sm:p-9">
            {/* خط تزئینی مینیمال — فقط transform/opacity */}
            <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-400/10 blur-3xl transition-opacity group-hover:opacity-150" />
            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {promo.badge && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10.5px] font-extrabold text-emerald-700 dark:text-emerald-300">
                      <BadgeCheck className="h-3 w-3" aria-hidden="true" />
                      {promo.badge}
                    </span>
                  )}
                  <span className="text-[11px] font-bold text-muted-foreground">معرفی محصول هم‌گروه</span>
                </div>
                <h3 className="mt-2.5 text-lg font-black tracking-tight text-foreground sm:text-xl">{promo.title}</h3>
                <p className="mt-0.5 text-[13px] font-bold text-emerald-700 dark:text-emerald-300">{promo.subtitle}</p>
                <p className="mt-2.5 max-w-xl text-[12.5px] leading-7 text-muted-foreground">{promo.description}</p>
              </div>
              <a
                href={promo.ctaUrl || "#"}
                target={/^https?:\/\//.test(promo.ctaUrl || "") ? "_blank" : undefined}
                rel={/^https?:\/\//.test(promo.ctaUrl || "") ? "noopener noreferrer" : undefined}
                className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-6 text-[13px] font-extrabold text-emerald-700 transition-all hover:-translate-y-0.5 hover:bg-emerald-500/20 hover:shadow-lg hover:shadow-emerald-600/20 active:translate-y-0 dark:text-emerald-300"
              >
                {promo.ctaLabel}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================
 * صفحه — v8.2 (بازتولید ساختار لندینگ اصلی)
 * ============================================================ */

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
      {/* FIX(PERF/v8): content-visibility فقط برای بخش‌های زیر تاشو (کلاس .l8-below) —
          contain-intrinsic-size جایگاه هر بخش را پیش از رندر نگه می‌دارد تا پرش
          layout رخ ندهد؛ در print حالت visible برمی‌گردد تا اسکرین‌شات تمام‌صفحه/
          کرالرِ بدون اسکرول، بخش خالی نبیند. */}
      <style>{`
        .l8-below { content-visibility: auto; contain-intrinsic-size: auto 760px; }
        @media print { .l8-below { content-visibility: visible; } }
      `}</style>

      <LandingNavbar />

      <main className="flex-1">
        {/* ============================================================
         * ۱) هیرو — دوستونه (متن + کارت‌های شیشه‌ای تقویم) + موکاپ داشبورد:
         *     تاریک = اسلیت-۹۵۰ سینمایی، روشن = کاغذ عاجی حرفه‌ای (TASK-3)
         * ============================================================ */}
        <section
          id="hero"
          aria-labelledby="hero-title"
          className="l8-hero relative scroll-mt-24 overflow-hidden pb-16 pt-28 text-[var(--lnd-text)] sm:pb-20 sm:pt-36"
        >
          {/* PERF(3-FIX/fix3): لایهٔ گرید درفت‌دار — حرکت با translate3d روی
              کامپوزیتور (بدون رپینت فریمی)، نتیجهٔ بصری پیکسل‌به‌پیکسل یکسان. */}
          <div className="l8-hero-grid" aria-hidden="true">
            <div className="l8-hero-grid-move" />
          </div>
          <div className="l8-noise absolute inset-0 opacity-[0.035] mix-blend-overlay" aria-hidden="true" />
          <div className="l8-aur-1 -top-44 right-[5%] hidden h-[30rem] w-[30rem] blur-3xl md:block" aria-hidden="true" />
          <div className="l8-aur-2 -bottom-36 left-[3%] hidden h-[26rem] w-[26rem] blur-3xl md:block" aria-hidden="true" />
          <div
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent dark:via-white/25"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
              {/* متن هیرو (راست در RTL) */}
              <div className="max-w-2xl">
                <Reveal>
                  <span className="lnd-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold shadow-sm backdrop-blur-md">
                    <span className="l8-dot h-1.5 w-1.5 rounded-full bg-[var(--lnd-accent-2)]" aria-hidden="true" />
                    سیستم‌عامل تخصصی اجاره تجهیزات در ایران
                    <Sparkles className="h-3.5 w-3.5 text-[var(--lnd-accent)]" aria-hidden="true" />
                  </span>
                </Reveal>

                <Reveal delay={80}>
                  <h1
                    id="hero-title"
                    className="mt-6 text-4xl font-extrabold leading-[1.18] tracking-tight lnd-text sm:text-5xl lg:text-[3.4rem]"
                  >
                    <span className="sr-only" aria-hidden={false}>
                      اجاره‌بان بهترین نرم‌افزار اجاره تجهیزات در ایران است؛ سیستمی ابری برای مدیریت رزرو،
                      قرارداد، ودیعه و تعمیرات شرکت‌های اجاره‌ای.
                    </span>
                    نرم‌افزار اجاره تجهیزات که{" "}
                    <span className="l8-grad-text relative inline-block">
                      کل چرخهٔ کسب‌وکارت
                      <span
                        aria-hidden="true"
                        className="l8-underline-grad absolute -bottom-1.5 right-0 h-1.5 w-full rounded-full"
                      />
                    </span>{" "}
                    را می‌چرخاند
                  </h1>
                </Reveal>

                <Reveal delay={160}>
                  <p className="mt-7 max-w-xl text-[15px] leading-8 lnd-muted sm:text-lg sm:leading-9">
                    رزرو، قرارداد، تحویل، بازگشت، تسویه و سودآوری هر دستگاه — همه در یک داشبورد فارسی
                    که از همین امروز برای شما کار می‌کند.
                  </p>
                </Reveal>

                <Reveal delay={220}>
                  {/* v53: دکمه‌های هیرو موبایل — مدرن‌تر و مینیمال‌تر:
                      primary با گرادیان یشمی + درخشش + بج «۷ روز»،
                      secondary شیشه‌ای با پلی؛ ارتفاع لمسی ۵۲px، فعال‌بودن scale */}
                  <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                    <Link
                      href="/auth?start=trial"
                      className="l8-btn-primary l8-shine group relative inline-flex h-[52px] items-center justify-center gap-2.5 rounded-2xl px-7 text-[15px] font-extrabold text-white transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lnd-focus)] active:scale-[.98] sm:justify-start"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm" aria-hidden="true">
                        <Timer className="h-4 w-4" />
                      </span>
                      شروع رایگان
                      <span className="rounded-full bg-emerald-300/20 px-2 py-0.5 text-[11px] font-bold text-emerald-100 ring-1 ring-emerald-200/30">
                        ۷ روز
                      </span>
                      <ArrowLeft
                        className="h-4.5 w-4.5 transition-transform duration-300 group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                    <Link
                      href="/auth?start=demo"
                      className="lnd-btn-ghost group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-2xl px-7 text-[14.5px] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lnd-focus)] active:scale-[.98] sm:justify-start"
                    >
                      <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary dark:bg-teal-300/20 dark:text-teal-200" aria-hidden="true">
                        <Play className="h-3.5 w-3.5 fill-current" />
                      </span>
                      تماشای دمو
                      <span className="text-[11px] font-medium lnd-muted transition-colors group-hover:text-[var(--lnd-text)]">
                        بدون ثبت‌نام
                      </span>
                    </Link>
                  </div>
                </Reveal>

                {/* اعتماد — همان سه‌گانهٔ لندینگ اصلی */}
                <Reveal delay={300}>
                  <ul className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                    {[
                      { icon: ShieldCheck, label: "بدون نیاز به کارت بانکی" },
                      { icon: Timer, label: "راه‌اندازی ۱۰ دقیقه‌ای" },
                      { icon: Headset, label: "پشتیبانی فارسی" },
                    ].map((t) => (
                      <li key={t.label} className="flex items-center gap-1.5 text-xs font-semibold lnd-muted">
                        <t.icon className="h-4 w-4 text-[var(--lnd-accent)]" aria-hidden="true" />
                        {t.label}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                {/* اثبات اجتماعی: آواتارها + امتیاز + تعداد شرکت‌ها */}
                <Reveal delay={360}>
                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2.5">
                    <span className="flex -space-x-2 space-x-reverse" aria-hidden="true">
                      {["آ", "ص", "ه", "م", "+"].map((ch, i) => (
                        <span
                          key={i}
                          className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--lnd-avatar-ring)] text-[11px] font-black text-teal-50 ${
                            i === 4
                              ? "bg-[var(--lnd-glass)] text-[var(--lnd-text-2)] backdrop-blur"
                              : "bg-gradient-to-br from-emerald-500 to-teal-600"
                          }`}
                        >
                          {ch}
                        </span>
                      ))}
                    </span>
                    <span className="flex items-center gap-1" aria-label="امتیاز ۴٫۹ از ۵">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="l8-star h-4 w-4 fill-current" aria-hidden="true" />
                      ))}
                      <span className="ms-1 text-[12.5px] font-black lnd-text">۴٫۹</span>
                    </span>
                    <span className="whitespace-nowrap text-[12px] font-bold lnd-muted">
                      ۶۴۰+ شرکت اجاره‌ای
                    </span>
                  </div>
                </Reveal>
              </div>

              {/* کارت‌های شیشه‌ای تقویم موجودی — چپ در RTL (مثل لندینگ اصلی) */}
              <HeroGlassCards />
            </div>

            {/* موکاپ داشبورد اجاره — تمام‌عرض زیر گرید (CSS خالص، سرور-رندر) */}
            <HeroMockup />
          </div>
        </section>

        {/* POLLISH(C9): نوار گذار تیره→روشن — ورود نرم به بخش‌های روشن */}
        <div className="l8-fade-band" aria-hidden="true" />

        {/* ============================================================
         * ۲) نوار اعتماد — سازگاری‌ها و نشان‌ها به‌صورت متن (بدون تصویر سنگین)
         * ============================================================ */}
        <section aria-label="سازگاری و نشان‌های اعتماد" className="lnd-section-alt border-b border-border py-5">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2.5 px-4 sm:px-6 lg:px-8">
            <span className="text-[11px] font-black tracking-wide text-muted-foreground">سازگار با</span>
            {/* REMOVED(v59/Moadian): «سامانه مودیان» حذف شد — مالک: این بخش لازم نیست */}
            {["زرین‌پال", "درگاه بانک‌ها", "ووکامرس", "افق پلاس", "پرداخت کارت‌به‌کارت"].map((w) => (
              <span key={w} className="text-[13px] font-black text-foreground/75">
                {w}
              </span>
            ))}
            <span className="flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-3 py-1 text-[10.5px] font-bold text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              نماد اعتماد الکترونیکی
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-3 py-1 text-[10.5px] font-bold text-muted-foreground">
              <BadgeCheck className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
              ساماندهی رسانه‌های دیجیتال
            </span>
          </div>
        </section>

        {/* ============================================================
         * ۳) مارکی صنایع — نوار متحرک بی‌نهایت (لنگر کامل آن پایین‌تر: گرید صنایع)
         * ============================================================ */}
        <section aria-label="صنایع مورد پشتیبانی" className="lnd-section-alt py-6">
          <div className="relative overflow-hidden [mask-image:linear-gradient(to_left,transparent,black_8%,black_92%,transparent)]">
            {/* POLLISH(B13): gap-x-8 بین آیتم‌ها + اسپیسر صفر-عرض انتهایی →
                دورهٔ چرخه دقیقاً نصف عرض کل می‌شود و حلقه بی‌درز می‌ماند */}
            <div className="l8-marquee flex w-max flex-row-reverse items-center gap-x-8" dir="ltr">
              {[...MARQUEE, ...MARQUEE].map((ind, i) => (
                <span
                  key={i}
                  className="flex shrink-0 items-center gap-2.5 px-4 text-[13px] font-extrabold text-muted-foreground"
                  dir="rtl"
                >
                  <ind.icon className="h-5 w-5 text-teal-600/80" aria-hidden="true" />
                  {bidi(ind.label)}
                  <span className="text-border">•</span>
                </span>
              ))}
              <span className="w-0 shrink-0" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* ============================================================
         * ۴) نوار آمار — باند آمار: تاریک = slate-900 سینمایی، روشن = باند سفید
         * ============================================================ */}
        <section aria-label="آمار اجاره‌بان" className="l8-stats-band relative overflow-hidden py-12 lg:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[12%] h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 left-[8%] h-64 w-64 rounded-full bg-teal-500/10 blur-3xl"
          />
          <div className="relative mx-auto grid w-full max-w-7xl grid-cols-2 gap-y-10 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
            {STATS.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 80}
                className={`text-center ${i > 0 ? "lg:border-r lg:border-[var(--lnd-band-divider)]" : ""}`}
              >
                <s.icon className="mx-auto h-6 w-6 text-[var(--lnd-accent)]" aria-hidden="true" />
                <p className="l8-stat-num mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  <CountUp to={s.value} suffix={s.suffix} decimals={s.decimals} grouping={false} />
                </p>
                <p className="mt-2 text-xs font-medium lnd-muted sm:text-sm">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ============================================================
         * ۵) دردها → راه‌حل — همان کارت‌های شماره‌دار لندینگ اصلی
         * ============================================================ */}
        <section id="problems" aria-labelledby="problems-title" className="lnd-section l8-below scroll-mt-24 py-20 sm:py-24">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="وضعیت موجود"
              title={
                <>
                  هر روز بدون <span className="text-teal-600 dark:text-teal-400">اجاره‌بان</span>
                </>
              }
              description="مدیریت اجاره با اکسل و دفتر و تماس تلفنی، روزی چند هزینهٔ پنهان به شما می‌دهد؛ هزینه‌ای که در هیچ گزارشی دیده نمی‌شود."
            />

            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
              {PAINS.map((p, i) => (
                <Reveal key={p.title} delay={i * 70}>
                  <article className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-lg hover:shadow-teal-900/5">
                    {/* عدد شبح — مثل لندینگ اصلی */}
                    <span
                      aria-hidden="true"
                      className="absolute left-5 top-4 select-none text-5xl font-extrabold leading-none text-slate-200 transition-colors duration-300 group-hover:text-teal-300/60 dark:text-secondary/70 dark:group-hover:text-teal-500/10"
                    >
                      {p.num}
                    </span>

                    <div className="relative">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
                        <p.icon className="h-5.5 w-5.5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 text-lg font-bold text-foreground">{p.title}</h3>
                      <p className="mt-2.5 min-h-[3.5rem] text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {p.fix}
                      </span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
         * ۶) ماژول‌ها — گرید ۳ ستونهٔ یکسان با کارت شماره/چیپ (مثل اصل)
         * ============================================================ */}
        <section
          id="features"
          aria-labelledby="features-title"
          className="lnd-section-alt l8-below scroll-mt-24 py-20 sm:py-24"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="۱۳ ماژول یکپارچه"
              title="هر قابلیت، دقیقاً برای چرخهٔ اجاره ساخته شده"
              description="ثبت یک رزرو به‌صورت خودکار در تقویم موجودی، قرارداد، مالی و گزارش‌ها اعمال می‌شود؛ هیچ ورودی دوباره‌ای لازم نیست."
            />

            <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {MODULES.map((m, i) => (
                <Reveal key={m.title} delay={(i % 3) * 70}>
                  <article
                    className={`group flex h-full flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/5 ${
                      m.featured
                        ? "border-teal-500/40 bg-gradient-to-br from-teal-500/[.08] via-card to-card"
                        : "border-border bg-card hover:border-teal-500/40"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
                          m.featured
                            ? "bg-teal-600 text-white shadow-md shadow-teal-600/25"
                            : "bg-teal-500/10 text-teal-600 dark:text-teal-300"
                        }`}
                      >
                        <m.icon className="h-5.5 w-5.5" aria-hidden="true" />
                      </span>
                      <span
                        className="font-mono text-[10px] font-bold text-muted-foreground/50 dark:text-muted-foreground/60"
                        dir="ltr"
                      >
                        {fa(String(i + 1).padStart(2, "0"))}
                      </span>
                    </div>

                    <h3 className="mt-4 text-base font-bold text-foreground">{bidi(m.title)}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{bidi(m.desc)}</p>

                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="ویژگی‌های کلیدی">
                      {m.chips.map((c) => (
                        <li
                          key={c}
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            m.featured
                              ? "bg-teal-500/15 text-teal-700 dark:text-teal-300"
                              : "bg-secondary text-muted-foreground"
                          }`}
                        >
                          {bidi(c)}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
         * ۶-ب) فروشگاه آنلاین خودکار — سکشن ویژهٔ سایت اختصاصی اجاره‌ای
         * ============================================================
         * اشارهٔ لندینگ به ماژول فروشگاه آنلاین (R15-C): همان ماژولی که
         * برای کسب‌وکار اجاره‌ای، یک وب‌سایت عمومی می‌سازد (/shop/[slug]:
         * قالب + کاتالوگ + سفارش + پرداخت کارت‌به‌کارت). ساختار هم‌شکل
         * سایر بخش‌ها: SectionHeader + Reveal (CSS-only) + موکاپ مرورگرِ
         * سرور-رندر مثل هیرو — بدون JS/تصویر اضافه؛ فقط بخش جدید، طراحی
         * هیچ بخش دیگری تغییر نکرده است. */}
        <section
          id="online-store"
          aria-label="فروشگاه آنلاین خودکار"
          className="lnd-section l8-below scroll-mt-24 py-20 sm:py-24"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="فروشگاه آنلاین خودکار"
              title={
                <>
                  چند کلیک تا <span className="text-teal-600 dark:text-teal-400">سایت اختصاصی اجاره‌ای</span> شما
                </>
              }
              description={`با انتخاب یکی از ${fa(
                STOREFRONT_TEMPLATES.length
              )} قالب آماده، اجاره‌بان برای کسب‌وکار شما یک وب‌سایت عمومی می‌سازد؛ تجهیزات با عکس و موجودی روز در آن نمایش داده می‌شوند و سفارش‌ها مستقیم وارد پنل می‌شوند.`}
            />

            <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
              {/* ویژگی‌ها — ستون راست در RTL */}
              <div>
                <Reveal delay={60}>
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-[11.5px] font-extrabold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    مشمول پلن‌های اجاره‌بان — بدون هزینهٔ ماژول جداگانه
                  </span>
                </Reveal>

                <ul className="mt-7 space-y-5">
                  {STORE_FEATURES.map((f, i) => (
                    <Reveal key={f.title} delay={140 + i * 80} as="li">
                      <div className="flex items-start gap-3.5">
                        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-300">
                          <f.icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="text-[14.5px] font-extrabold text-foreground">{bidi(f.title)}</h3>
                          <p className="mt-1.5 text-[13px] leading-7 text-muted-foreground">{bidi(f.desc)}</p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </ul>

                <Reveal delay={520}>
                  <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <Suspense
                      fallback={
                        <span
                          className="inline-flex h-11 w-44 items-center justify-center rounded-xl bg-secondary/70 skeleton"
                          aria-hidden="true"
                        />
                      }
                    >
                      <StorefrontDemoLink />
                    </Suspense>
                    <Link
                      href="/pricing"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-teal-500/40 bg-card px-6 text-[13.5px] font-extrabold text-teal-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-500/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 dark:text-teal-300"
                    >
                      تعرفهٔ پلن‌ها
                      <ChevronLeft className="h-4.5 w-4.5" aria-hidden="true" />
                    </Link>
                  </div>
                  <p className="mt-4 text-[11.5px] font-semibold leading-6 text-muted-foreground">
                    بدون هاست، بدون دامنهٔ اجباری و بدون یک خط کد — آدرس اختصاصی فروشگاه، همان لحظهٔ فعال‌سازی آماده است.
                  </p>
                </Reveal>
              </div>

              {/* موکاپ فروشگاه عمومی — ستون چپ در RTL (CSS خالص، سرور-رندر) */}
              <Reveal delay={140} className="relative">
                <div className="relative mx-auto w-full max-w-xl">
                  {/* چیپ‌های شناور — فقط دسکتاپ (الگوی موکاپ هیرو) */}
                  <div
                    className="absolute -top-5 -right-3 z-20 hidden rounded-2xl border border-teal-500/20 bg-white px-4 py-2.5 shadow-lg shadow-teal-900/10 sm:block dark:bg-card"
                    aria-hidden="true"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                        <CheckCircle2 className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[11.5px] font-black text-foreground">سفارش جدید ثبت شد</p>
                        <p className="mt-0.5 text-[10.5px] font-semibold text-muted-foreground">
                          ساعت ۲:۱۴ بامداد — منتظر تأیید شما
                        </p>
                      </div>
                    </div>
                  </div>
                  <div
                    className="absolute -bottom-5 -left-3 z-20 hidden rounded-2xl border border-teal-500/20 bg-white px-4 py-2.5 shadow-lg shadow-teal-900/10 sm:block dark:bg-card"
                    aria-hidden="true"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500/15 text-teal-600 dark:text-teal-300">
                        <CreditCard className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[11.5px] font-black text-foreground">رسید واریز دریافت شد</p>
                        <p className="mt-0.5 text-[10.5px] font-semibold text-muted-foreground">تأیید یک‌کلیکی در پنل</p>
                      </div>
                    </div>
                  </div>

                  {/* قاب مرورگر — فروشگاه عمومی کسب‌وکار */}
                  <div
                    className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-teal-900/10"
                    aria-hidden="true"
                  >
                    {/* نوار مرورگر */}
                    <div className="flex items-center gap-2 border-b border-border bg-secondary/50 px-4 py-2.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                      <span className="mx-auto flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1 text-[10.5px] font-semibold text-muted-foreground">
                        <ShieldCheck className="h-3 w-3 text-teal-600 dark:text-teal-400" />
                        <bdi dir="ltr">rentalos.ir/shop/your-rental</bdi>
                      </span>
                    </div>

                    {/* سربرگ فروشگاه */}
                    <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-600 text-white">
                          <Store className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-[12.5px] font-black text-foreground">اجاره تجهیزات شما</span>
                      </div>
                      <div className="hidden items-center gap-3.5 text-[10.5px] font-bold text-muted-foreground sm:flex">
                        <span className="text-teal-700 dark:text-teal-300">تجهیزات</span>
                        <span>دربارهٔ ما</span>
                        <span>تماس</span>
                      </div>
                    </div>

                    {/* نوار قهرمان فروشگاه */}
                    <div className="flex items-center justify-between gap-3 bg-gradient-to-l from-teal-500/10 via-emerald-500/5 to-transparent px-4 py-3.5 sm:px-5">
                      <div>
                        <p className="text-[12.5px] font-black leading-5 text-foreground">تجهیزات را همین‌جا سفارش دهید</p>
                        <p className="mt-1 text-[10.5px] font-semibold text-muted-foreground">
                          پذیرش سفارش ۲۴ ساعته — بدون تماس تلفنی
                        </p>
                      </div>
                      <span className="hidden shrink-0 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-extrabold text-emerald-700 sm:inline-flex dark:text-emerald-300">
                        تحویل سریع
                      </span>
                    </div>

                    {/* کاتالوگ محصولات — موجودی روز */}
                    <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 sm:p-5">
                      {STORE_MOCK_PRODUCTS.map((p) => (
                        <div key={p.name} className="rounded-xl border border-border bg-background/60 p-2.5">
                          <div className="flex aspect-[4/3] items-center justify-center rounded-lg bg-gradient-to-br from-teal-500/15 to-emerald-500/10">
                            <p.icon className="h-7 w-7 text-teal-600/70 dark:text-teal-300/70" />
                          </div>
                          <p className="mt-2 truncate text-[11px] font-black text-foreground">{p.name}</p>
                          <p className="mt-1 text-[10.5px] font-bold tabular-nums text-muted-foreground">
                            {p.price} تومان / روز
                          </p>
                          <div className="mt-2 flex items-center justify-between gap-1.5">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[9.5px] font-extrabold ${
                                p.stock
                                  ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                  : "bg-secondary text-muted-foreground"
                              }`}
                            >
                              {p.stock ? "موجود" : "ناموجود"}
                            </span>
                            <span
                              className={`flex h-6 w-6 items-center justify-center rounded-lg ${
                                p.stock ? "bg-teal-600 text-white" : "bg-secondary text-muted-foreground/50"
                              }`}
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============================================================
         * ۷) چطور کار می‌کند — ۴ گام روی تایم‌لاین
         * ============================================================ */}
        <section id="how" aria-labelledby="how-title" className="lnd-section l8-below scroll-mt-24 py-20 sm:py-24">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              align="center"
              eyebrow="از صفر تا اولین قرارداد، در یک بعدازظهر"
              title="در ۴ قدم شروع کنید"
            />

            <div className="relative mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
              <div
                className="absolute inset-x-20 top-9 hidden border-t-2 border-dashed border-teal-500/30 lg:block"
                aria-hidden="true"
              />
              {STEPS.map((s, i) => (
                <Reveal key={s.title} delay={i * 110} className="relative">
                  <div className="flex flex-col items-center text-center">
                    <span className="l8-tile relative z-10 flex h-[72px] w-[72px] items-center justify-center rounded-full">
                      <s.icon className="h-7 w-7" aria-hidden="true" />
                      <span className="l8-badge-num absolute -bottom-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-black shadow">
                        {["۱", "۲", "۳", "۴"][i]}
                      </span>
                    </span>
                    <h3 className="mt-5 text-[15.5px] font-black text-foreground">{bidi(s.title)}</h3>
                    <p className="mt-2 max-w-[26ch] text-[13px] leading-7 text-muted-foreground">{bidi(s.desc)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
         * ۸) صنایع — گرید تصویری (AVIF بهینه، lazy، aspect ثابت بدون CLS)
         * ============================================================ */}
        <section
          id="industries"
          aria-labelledby="industries-title"
          className="lnd-section-alt l8-below scroll-mt-24 py-20 sm:py-24"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              align="center"
              eyebrow="هر ناوگانی، هر شهری"
              title="برای صنعت شما ساخته شده است"
              description="از ژنراتور و ماشین‌آلات سنگین تا دوربین سینمایی و تجهیزات پزشکی — اگر اجاره می‌دهید، جای شما اینجاست."
            />

            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {INDUSTRIES.map((ind, i) => (
                <Reveal key={ind.title} delay={(i % 5) * 60}>
                  <article className="group h-full overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-[0_16px_36px_-14px_rgba(2,20,18,.25)]">
                    <div className="aspect-video overflow-hidden bg-secondary">
                      <img
                        src={ind.img}
                        alt={`${ind.title} — ${ind.desc}`}
                        width={640}
                        height={360}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="text-[13px] font-black leading-6 text-foreground">{ind.title}</h3>
                      <p className="mt-1 text-[11.5px] font-semibold text-muted-foreground">{bidi(ind.desc)}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
         * ۹) اکسل در برابر اجاره‌بان — مقایسهٔ تعاملی با فرمول شفاف
         * ============================================================ */}
        <section id="excel" aria-labelledby="excel-title" className="lnd-section l8-below scroll-mt-24 py-20 sm:py-24">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="محاسبهٔ زنده با اعداد خودتان"
              title={
                <>
                  اکسل در برابر <bdi dir="ltr">اجاره‌بان</bdi>
                </>
              }
              description="اسلایدر را روی اندازهٔ ناوگان خودتان بگذارید تا ساعت‌های هدررفتهٔ ماهانه در دو سناریو حساب شود — فرمول و همهٔ فرض‌ها شفاف زیر جدول آمده است، بدون هیچ عدد تبلیغاتی."
            />

            <Reveal delay={120} className="mt-12">
              <ExcelVs />
            </Reveal>
          </div>
        </section>

        {/* ============================================================
         * ۱۰) تعرفه — از منبع واحد سرور-ساید + شمارش معکوس پیشنهاد
         * ============================================================ */}
        {/* PERF(3-FIX/fix6): بخش تعرفه — تنها بخش دارای دادهٔ سرور؛ به‌صورت
            کامپوننت async داخل Suspense رندر می‌شود تا پوستهٔ صفحه (هیرو و
            بالای تاشو) بدون انتظار روی getEffectivePlans استریم شود. */}
        <Suspense fallback={<PricingTeaserFallback />}>
          <PricingTeaser />
        </Suspense>

        {/* ============================================================
         * ۱۱) نظرات مشتریان — کاروسل مدرن ۲۸ نظر + فرم ثبت نظر (v53)
         * ============================================================ */}
        {/* نظرات از دیتابیس (تأییدشدهٔ ادمین) server-side خوانده می‌شوند →
            سئو (AggregateRating JSON-LD) + محتوای واقعی برای خزنده. */}
        <Suspense fallback={<TestimonialsFallback />}>
        <section
          id="testimonials"
          aria-labelledby="testimonials-title"
          className="lnd-section-alt l8-below scroll-mt-24 py-20 sm:py-24"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              align="center"
              eyebrow="از زبان مشتریان"
              title={
                <>
                  شرکت‌هایی که ناوگان‌شان را <bdi dir="ltr">اجاره‌بان</bdi> سپردند
                </>
              }
            />

            <TestimonialsData />
          </div>
        </section>
        </Suspense>

        {/* ============================================================
         * ۱۱.۵) بنر مینیمال محصول هم‌گروه (افق پلاس) — v59، مدیریت از پنل ادمین
         * ============================================================ */}
        <LandingPromoSection />

        {/* ============================================================
         * ۱۲) سوالات متداول — جعبهٔ یکپارچهٔ لندینگ اصلی (details/summary بومی)
         * ============================================================ */}
        {/* PERF(3-FIX/fix6): مرز Suspense برای بخش سنگین زیر تاشو — محتوای
            سرور-رندر دست‌نخورده است؛ fallback فقط جای‌نگهدار هم‌شکل است. */}
        <Suspense fallback={<FaqFallback />}>
        <section id="faq" aria-labelledby="faq-title" className="lnd-section l8-below scroll-mt-24 py-20 sm:py-24">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              align="center"
              eyebrow="پرسش‌های پرتکرار"
              title="هر چه قبل از شروع باید بدانید"
              description="پاسخ سؤال‌تان را پیدا نکردید؟ تیم پشتیبانی فارسی ما ۲۴/۷ پاسخگوی شماست."
            />

            <Reveal delay={80} className="mx-auto mt-10 max-w-3xl">
              <div className="l8-faq overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                {FAQS.map((f, i) => (
                  <details key={f.q} className={`group ${i > 0 ? "border-t border-border" : ""}`}>
                    <summary className="flex items-center justify-between gap-4 px-5 py-4 text-right text-sm font-bold text-foreground transition-colors hover:text-teal-700 dark:hover:text-teal-300">
                      {bidi(f.q)}
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-secondary text-muted-foreground transition-colors group-open:bg-teal-500/15 group-open:text-teal-600 dark:group-open:text-teal-300">
                        <Plus className="l8-plus h-4 w-4" aria-hidden="true" />
                      </span>
                    </summary>
                    <p className="l8-faq-a px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                      {bidi(f.a)}{" "}
                      <Link
                        href={f.link.href}
                        className="inline-flex items-center gap-1 whitespace-nowrap align-baseline text-[12.5px] font-black text-teal-700 underline decoration-teal-500/40 underline-offset-4 transition-colors hover:text-teal-600 hover:decoration-teal-500 dark:text-teal-300"
                      >
                        {f.link.label}
                        <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    </p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
        </Suspense>

        {/* ============================================================
         * ۱۳) CTA نهایی — پنل گرادیانی: تاریک = teal-950→slate-950؛
         *     روشن = پنل سفید-یشمی با هالهٔ تیل/کهربا (TASK-3)
         * ============================================================ */}
        <section
          id="cta"
          aria-labelledby="cta-title"
          className="lnd-section-alt l8-below scroll-mt-24 px-4 py-20 pb-24 sm:px-6 sm:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <div className="l8-cta-panel relative overflow-hidden rounded-[2rem] px-6 py-14 text-center shadow-2xl ring-1 ring-[var(--lnd-divider)] sm:px-12 lg:py-16">
                {/* هاله‌های پس‌زمینه — زمردی/فیروزه مثل اصل (بدون کهربا) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 right-[12%] h-64 w-64 rounded-full bg-teal-400/25 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-28 left-[10%] h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl"
                />

                <div className="relative">
                  <span className="lnd-chip inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold backdrop-blur-sm">
                    <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                    راه‌اندازی ۱۰ دقیقه‌ای
                  </span>

                  <h2
                    id="cta-title"
                    className="mx-auto mt-6 max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-[var(--lnd-cta-text)] sm:text-4xl"
                  >
                    ناوگان شما همین امروز، باهوش‌تر مدیریت می‌شود
                  </h2>
                  <p className="mx-auto mt-4 max-w-xl text-[15px] leading-8 text-[var(--lnd-cta-muted)] sm:text-lg">
                    ۷ روز رایگان، بدون کارت بانکی. اگر راضی نبودید، ۱۴ روز ضمانت بازگشت وجه داریم. تیم
                    ما هم داده‌هایتان را رایگان منتقل می‌کند.
                  </p>

                  <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <Link
                      href="/auth?start=trial"
                      className="lnd-btn-invert inline-flex h-[54px] items-center gap-2.5 rounded-xl px-9 text-[15.5px] font-black transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lnd-focus)]"
                    >
                      <Zap className="h-5 w-5" aria-hidden="true" />
                      ساخت حساب رایگان
                    </Link>
                    <Link
                      href="/pricing"
                      className="lnd-btn-ghost inline-flex h-[54px] items-center gap-2 rounded-xl px-8 text-[14.5px] font-extrabold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lnd-focus)]"
                    >
                      مشاهدهٔ تعرفه‌ها
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>

                  <p className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-[var(--lnd-cta-muted)]">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 text-[var(--lnd-accent)]" aria-hidden="true" />
                      بدون نیاز به کارت بانکی
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 text-[var(--lnd-accent)]" aria-hidden="true" />
                      راه‌اندازی و انتقال دادهٔ رایگان
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 text-[var(--lnd-accent)]" aria-hidden="true" />
                      ثبت‌نام ۲ دقیقه‌ای
                    </span>
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* POLLISH: گذار روشن→تیره پیش از فوتر — قرینهٔ نوار گذار هیرو */}
      <div className="l8-fade-band-footer" aria-hidden="true" />

      {/* ============================================================
       * فوتر — ساختار چندستونهٔ لندینگ اصلی (برند + ستون‌های لینک +
       * خبرنامه/تماس + نوار پایانی)، روی سطح تیرهٔ slate با لهجهٔ زمردی
       * ============================================================ */}
      <footer className="l8-footer" role="contentinfo">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_0.85fr_0.85fr]">
            <div>
              <div className="flex items-center gap-2.5">
                {/* نشان هندسی ۲×۲ — هماهنگ با نشان نوبار */}
                <svg
                  viewBox="0 0 32 32"
                  className="h-10 w-10 shrink-0 select-none rounded-xl drop-shadow-[0_2px_8px_rgba(2,32,28,.35)]"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="l8-foot-mark-bg" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#0f766e" />
                      <stop offset="1" stopColor="#134e4a" />
                    </linearGradient>
                    <linearGradient id="l8-foot-mark-cell" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#99f6e4" />
                      <stop offset="1" stopColor="#6ee7b7" />
                    </linearGradient>
                  </defs>
                  <rect x="1" y="1" width="30" height="30" rx="9" fill="url(#l8-foot-mark-bg)" />
                  <rect x="1.5" y="1.5" width="29" height="29" rx="8.5" fill="none" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1" />
                  <rect x="17" y="8" width="7" height="7" rx="2.4" fill="url(#l8-foot-mark-cell)" />
                  <rect x="8" y="8" width="7" height="7" rx="2.4" fill="none" stroke="#ffffff" strokeOpacity="0.9" strokeWidth="1.7" />
                  <rect x="8" y="17" width="7" height="7" rx="2.4" fill="none" stroke="#ffffff" strokeOpacity="0.9" strokeWidth="1.7" />
                  <rect x="17" y="17" width="7" height="7" rx="2.4" fill="none" stroke="#ffffff" strokeOpacity="0.9" strokeWidth="1.7" />
                </svg>
                <div>
                  <p className="text-[15px] font-extrabold lnd-text">
                    <bdi dir="ltr">اجاره‌بان</bdi>
                  </p>
                  <p className="text-[11px] text-[var(--lnd-footer-muted)]">سیستم‌عامل مدیریت اجاره تجهیزات</p>
                </div>
              </div>
              <p className="mt-5 max-w-xs text-[12.5px] leading-7 text-[var(--lnd-footer-muted)]">
                ساخته‌شده برای اجاره‌دهندگان ایرانی — از اجاره‌خانهٔ ۱۰ دستگاهی تا ناوگان‌های چندشعبه.
                {/* FIX(7-FIX/entity-page): لینک زمینه‌ای به صفحهٔ موجودیت افق پلاس */}
                <Link href="/ofogh-plus" prefetch={false} className="mt-2 block text-[11px] text-[var(--lnd-footer-muted)] underline-offset-4 transition-colors hover:text-[var(--lnd-accent)] hover:underline">
                  محصول شرکت افق پلاس — سازندهٔ نرم‌افزار حسابداری افق پلاس
                </Link>
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-2">
                {[
                  { icon: ShieldCheck, label: "نماد اعتماد" },
                  { icon: Users, label: "۶۴۰+ اجاره‌دهنده" },
                  { icon: Headset, label: "پشتیبانی فارسی" },
                ].map((b) => (
                  <span
                    key={b.label}
                    className="flex items-center gap-1.5 rounded-full border border-[var(--lnd-footer-chip-border)] bg-[var(--lnd-footer-chip-bg)] px-3 py-1.5 text-[11px] font-bold text-[var(--lnd-footer-chip-text)]"
                  >
                    <b.icon className="h-3.5 w-3.5 text-[var(--lnd-accent)]" aria-hidden="true" />
                    {b.label}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-2">
                <a
                  href="https://t.me/rentalos"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="کانال تلگرام اجاره‌بان"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--lnd-footer-chip-border)] bg-[var(--lnd-footer-chip-bg)] text-[var(--lnd-footer-chip-text)] transition-colors hover:border-[var(--lnd-border-strong)] hover:text-[var(--lnd-accent)]"
                >
                  <Send className="h-4.5 w-4.5" aria-hidden="true" />
                </a>
                <a
                  href="https://wa.me/987132622493"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="گفت‌وگو در واتس‌اپ"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--lnd-footer-chip-border)] bg-[var(--lnd-footer-chip-bg)] text-[var(--lnd-footer-chip-text)] transition-colors hover:border-[var(--lnd-border-strong)] hover:text-[var(--lnd-accent)]"
                >
                  <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                </a>
                <a
                  href="tel:+987132622493"
                  aria-label="تماس تلفنی"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--lnd-footer-chip-border)] bg-[var(--lnd-footer-chip-bg)] text-[var(--lnd-footer-chip-text)] transition-colors hover:border-[var(--lnd-border-strong)] hover:text-[var(--lnd-accent)]"
                >
                  <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                </a>
                {/* FIX(v8): جای‌نگهدار شبکه‌های اجتماعی — تا ساخت صفحهٔ رسمی، لینک خنثی */}
                <a
                  href="#"
                  aria-label="اینستاگرام اجاره‌بان"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--lnd-footer-chip-border)] bg-[var(--lnd-footer-chip-bg)] text-[var(--lnd-footer-chip-text)] transition-colors hover:border-[var(--lnd-border-strong)] hover:text-[var(--lnd-accent)]"
                >
                  <Instagram className="h-4.5 w-4.5" aria-hidden="true" />
                </a>
                <a
                  href="#"
                  aria-label="لینکدین اجاره‌بان"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--lnd-footer-chip-border)] bg-[var(--lnd-footer-chip-bg)] text-[var(--lnd-footer-chip-text)] transition-colors hover:border-[var(--lnd-border-strong)] hover:text-[var(--lnd-accent)]"
                >
                  <Linkedin className="h-4.5 w-4.5" aria-hidden="true" />
                </a>
              </div>

              {/* FIX(v8): خبرنامهٔ ایمیلی + راه‌های پشتیبانی */}
              <div className="mt-6 max-w-sm rounded-2xl border border-[var(--lnd-footer-chip-border)] bg-[var(--lnd-footer-chip-bg)] p-5">
                <p className="text-[13px] font-extrabold lnd-text">خبرنامهٔ مدیریت اجاره</p>
                <p className="mt-1 text-[11.5px] leading-6 text-[var(--lnd-footer-muted)]">
                  ماهی یک ایمیل کوتاه: ترفندهای قیمت‌گذاری، بهره‌وری ناوگان و به‌روزرسانی‌های محصول.
                </p>
                <NewsletterForm tone="dark" />
              </div>
              <p className="mt-4 text-[11.5px] font-semibold text-[var(--lnd-footer-muted)]">
                پشتیبانی:{" "}
                <a
                  href="mailto:support@rentalos.ir"
                  dir="ltr"
                  className="font-bold text-[var(--lnd-footer-link)] transition-colors hover:text-[var(--lnd-accent)]"
                >
                  support@rentalos.ir
                </a>
                {" · "}
                <a
                  href={`tel:${CONTACT.phoneRaw}`}
                  dir="ltr"
                  className="font-bold text-[var(--lnd-footer-link)] transition-colors hover:text-[var(--lnd-accent)]"
                >
                  {CONTACT.phoneDisplay}
                </a>
              </p>
            </div>

            {FOOTER_COLS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="text-[13px] font-extrabold lnd-text">{col.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={`${l.href}::${l.label}`}>
                      <Link
                        href={l.href}
                        className="text-[12.5px] text-[var(--lnd-footer-link)] transition-colors hover:text-[var(--lnd-accent)]"
                      >
                        {bidi(l.label)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* v59: نمادهای اعتماد — مدیریت از پنل ادمین (زیر ستون‌ها، بالای نوار پایانی) */}
          <FooterTrustBadges />

          {/* نوار پایانی — مثل فوتر اصل: کپی‌رایت + تماس/موقعیت */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--lnd-footer-divider)] pt-7 sm:flex-row">
            <p className="text-[11.5px] text-[var(--lnd-footer-muted)]">
              © {new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric" }).format(new Date())}{" "}
              <bdi dir="ltr">اجاره‌بان</bdi> — تمام حقوق محفوظ است.{" "}
              <a
                href="https://webzlux.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[var(--lnd-footer-link)] underline-offset-4 transition-colors hover:text-[var(--lnd-accent)] hover:underline"
              >
                قدرت گرفته از وبزلوکس
              </a>
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11.5px] text-[var(--lnd-footer-muted)]">
              <p>
                ایران، شیراز — تلفن:{" "}
                <a
                  href={`tel:${CONTACT.phoneRaw}`}
                  className="font-bold text-[var(--lnd-footer-link)] transition-colors hover:text-[var(--lnd-accent)]"
                >
                  {CONTACT.phoneDisplay}
                </a>
              </p>
              <span className="flex items-center gap-1.5">
                <span className="l8-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
                همهٔ سیستم‌ها آنلاین
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* ===== جذب لید: نوار اقدام موبایل + تماس شناور + خروج-intent (v8) =====
          SPEED(v54): همان سه ویجت — حالا lazy (چانک جدا + مونت پس از idle) */}
      <LazyMobileStickyCta />
      <LazyFloatingContact />
      <LazyExitIntentOffer />

      {/* ===== JSON-LD ساختاریافته (حفظ کامل از v7) ===== */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          // S1-SEO: گره‌های Organization و WebSite از گراف حذف شدند — نسخهٔ کانونی
          // با @id پایدار (#org / #site) در StructuredData ریشه
          // (components/seo/structured-data.tsx) منتشر می‌شود و انتشار دوباره در
          // این‌جا موجودیت تکراری می‌ساخت. اطلاعات برند مادر (افق پلاس + نام‌های
          // فارسی جایگزین) حالا داخل همان موجودیت واحد #org است
          // (lib/seo.ts → generateOrganizationSchema: parentOrganization/alternateName).
          "@graph": [
            // FIX(SEO-1): SoftwareApplication تکراری + aggregateRating هاردکد حذف شد —
            // نسخهٔ کانونی با @id در StructuredData ریشه (lib/seo.ts) منتشر می‌شود؛
            // امتیاز جعلی ریسک جریمهٔ ریچ‌اسنیپت داشت.
            {
              "@type": "HowTo",
              name: "راه‌اندازی اجاره‌بان در ۴ قدم",
              inLanguage: "fa-IR",
              step: STEPS.map((s, i) => ({
                "@type": "HowToStep",
                position: i + 1,
                name: s.title,
                text: s.desc,
              })),
            },
            {
              "@type": "FAQPage",
              mainEntity: FAQS.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }}
      />
    </div>
  );
}
