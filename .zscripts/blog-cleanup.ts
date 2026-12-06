import { db } from "../lib/db";

// ═══ پاک‌سازی صف انتشار بلاگ — Rental OS v7 (خواستهٔ SEO-2) ═══
// ۱) حذف مقالهٔ تست
// ۲) آرشیو همهٔ درافت‌ها/زمان‌بندی‌شده‌های غیراجاره‌ای (حسابداری عمومی/مالیات/مودیان/حقوق/مقایسه‌های برند قدیمی)
// ۳) نگه‌داشتن پست‌های مرتبط با اجاره (RENTAL یا دارای کلیدواژهٔ اجاره)

const RENTAL_KEYWORDS = ["اجاره", "رزرو", "تجهیزات اجاره", "rental", "ناوگان"];
const KEEP_CATEGORIES = new Set(["RENTAL", "INDUSTRY", "CASE_STUDY"]);

function isRentalRelated(post: { title: string; excerpt?: string | null; focusKeyword?: string | null; category: string }): boolean {
  if (KEEP_CATEGORIES.has(post.category)) return true;
  const haystack = `${post.title} ${post.excerpt ?? ""} ${post.focusKeyword ?? ""}`;
  return RENTAL_KEYWORDS.some((k) => haystack.includes(k));
}

async function main() {
  // ۱) حذف مقالهٔ تست
  const testDel = await (db as any).blogPost.deleteMany({ where: { slug: "w1d-flow-test-article" } });
  console.log("1) test article deleted:", testDel.count);

  // ۲) بررسی درافت‌ها
  const queued = await (db as any).blogPost.findMany({
    where: { status: { in: ["DRAFT", "SCHEDULED"] } },
    select: { id: true, slug: true, title: true, category: true, status: true, focusKeyword: true, excerpt: true },
  });
  console.log("2) queued total:", queued.length);

  const toArchive: string[] = [];
  const toKeep: string[] = [];
  for (const p of queued) {
    if (isRentalRelated(p)) toKeep.push(p.slug);
    else toArchive.push(p.slug);
  }
  console.log("   keep (rental-related):", toKeep.length, toKeep.slice(0, 30));
  console.log("   archive (off-topic):", toArchive.length);

  const arch = await (db as any).blogPost.updateMany({
    where: { id: { in: queued.filter((p: any) => toArchive.includes(p.slug)).map((p: any) => p.id) } },
    data: { status: "ARCHIVED", scheduledPublishAt: null },
  });
  console.log("3) archived:", arch.count);

  // ۳) آمار نهایی
  const g: any = await (db as any).blogPost.groupBy({ by: ["status"], _count: true });
  console.log("4) final status counts:", JSON.stringify(g));
  process.exit(0);
}
main();
