// ============================================================
// lib/domains.ts — پیکربندی مرکزی دامنه‌های برند (اجاره‌بان)
// ============================================================
// اجاره‌بان — استراتژی دامنه:
//   • دامنهٔ canonical (اصلی/سئو): rentalos.ir — همهٔ URLهای canonical
//     (sitemap، robots، JSON-LD، RSS، llms.txt) با این دامنه ساخته می‌شوند.
//   • دامنه‌های ثانویه: ofoghplus.ir و hoosh.nobatime.ir — میراث برند
//     قبلی (نرم‌افزار حسابداری)؛ در انتقال به اجاره‌بان سرو می‌شوند.
//
// این ماژول client-safe است (بدون وابستگی سرور) تا در کامپوننت‌های
// کلاینت هم قابل import باشد.

/** دامنهٔ اصلی برند «اجاره‌بان» — منبع canonical برای URLهای سئو */
export const PRIMARY_DOMAIN = "rentalos.ir";

/** دامنه‌های ثانویه — میراث برند قبلی (هوش/افق پلاس) */
export const SECONDARY_DOMAINS: readonly string[] = ["ofoghplus.ir", "hoosh.nobatime.ir"];

/** همهٔ دامنه‌های متعلق به این برند (canonical اول) */
export const ALL_BRAND_DOMAINS: readonly string[] = [
  PRIMARY_DOMAIN,
  ...SECONDARY_DOMAINS,
];

/** نرمال‌سازی هاست — حذف پورت/پروتکل برای مقایسه */
function normalizeHost(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^[a-zA-Z]+:\/\//, "")
    .replace(/:\d+$/, "")
    .replace(/\/+$/, "");
}

/**
 * آیا این هاست یکی از دامنه‌های برند است؟
 * (پشتیبانی دودامنه: ofoghplus.ir و hoosh.nobatime.ir)
 */
export function isBrandDomain(host: string): boolean {
  if (!host) return false;
  const normalized = normalizeHost(host);
  return ALL_BRAND_DOMAINS.some((d) => d === normalized);
}

/** دامنهٔ canonical برند — همیشه دامنهٔ اصلی (rentalos.ir) */
export function getCanonicalDomain(): string {
  return PRIMARY_DOMAIN;
}
