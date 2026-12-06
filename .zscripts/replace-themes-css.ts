const css = await Bun.file("app/globals.css").text();
const themes = await Bun.file(".zscripts/themes-out.css").text();

const START = '/* ============ «برترین تم‌های سال» v16';
const END = '@layer base {\n  * {\n    @apply border-border outline-ring/50;';

const i = css.indexOf(START);
const j = css.indexOf(END);
if (i < 0 || j < 0 || j <= i) { console.error("BOUNDARIES NOT FOUND", i, j); process.exit(1); }

const header = `/* ============================================================
   «برترین تم‌های سال» v17 — ۱۰ پالت ۲۰۲۵ (روان‌شناسی رنگ × روشن/تاریک)
   teal(برند/پیش‌فرض) · forest · plum · terracotta · graphite ·
   rosewood · cypress · copper · nordic · obsidian
   هر پالت: ۴۱ متغیر CSS؛ مشتق‌سازی سیستماتیک HSL با کنتراست WCAG.
   ============================================================ */

`;
const replacement = header + themes.trimEnd() + "\n\n";
const out = css.slice(0, i) + replacement + css.slice(j);
await Bun.write("app/globals.css", out);
console.log("REPLACED. old len:", css.length, "new len:", out.length);
