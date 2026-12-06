const css = await Bun.file("app/globals.css").text();
const START = '/* ============ پالت پایه = تم پیش‌فرض «مُخمل موکا» (mocha — رنگ سال ۲۰۲۵ پنتون)';
const END = '/* ============================================================\n   «برترین تم‌های سال» v17';
const i = css.indexOf(START);
const j = css.indexOf(END);
if (i < 0 || j < 0 || j <= i) { console.error("NOT FOUND", i, j); process.exit(1); }

const base = `/* ============ پالت پایه = تم پیش‌فرض «فیروزه‌ای برند» (teal — هویت Rental OS)
   فیروزه‌ای عمیق hsl(174 84% 32%) ≈ #0D9488 + کهربایی گرم = اعتماد، شفافیت و رشد.
   پس‌زمینهٔ خنثیِ ته‌رنگ‌دار (نه سفید خالص) خستگی چشم را در کار طولانی کاهش می‌دهد.
   ۱۰ تم سال با [data-theme="..."] بازنویسی می‌شوند (پایین‌تر) ============ */

:root {
  --radius: 0.75rem; /* 12px گوشه‌های گرد — استاندارد مدرن (۱۰–۱۲px) */
  --background: hsl(174 16% 97.5%);
  --foreground: hsl(175 30% 11%);
  --card: hsl(174 20% 99.2%);
  --card-foreground: hsl(175 30% 11%);
  --popover: hsl(174 20% 99.2%);
  --popover-foreground: hsl(175 30% 11%);
  --primary: #0D9488;
  --primary-foreground: #FFFFFF;
  --primary-deep: #0F766E;
  --secondary: hsl(174 14% 93%);
  --secondary-foreground: hsl(175 24% 22%);
  --muted: hsl(174 12% 94.5%);
  --muted-foreground: hsl(175 10% 41%);
  --accent: hsl(38 80% 93%);
  --accent-foreground: hsl(38 88% 30%);
  --teal: #0D9488;
  --teal-foreground: #FFFFFF;
  --border: hsl(174 13% 89%);
  --input: hsl(174 13% 89%);
  --ring: #0D9488;
  --chart-1: #0D9488;
  --chart-2: #D97706;
  --chart-3: #14B8A6;
  --chart-4: #F59E0B;
  --chart-5: #0F766E;
  --sidebar: hsl(174 14% 95.5%);
  --sidebar-foreground: hsl(175 26% 14%);
  --sidebar-primary: #0D9488;
  --sidebar-primary-foreground: #FFFFFF;
  --sidebar-accent: hsl(174 12% 90.5%);
  --sidebar-accent-foreground: #0F766E;
  --sidebar-border: hsl(174 12% 89.5%);
  --sidebar-ring: #0D9488;
  --swatch-1: #14B8A6;
  --swatch-2: #D97706;
  --swatch-3: #0F766E;
  --glow: #F59E0B;
  --grad-primary: linear-gradient(135deg, #0D9488 0%, #14B8A6 100%);
  --grad-sidebar: linear-gradient(180deg, hsl(174 14% 97%) 0%, hsl(174 14% 93.5%) 100%);
  --glow-ring: 0 0 0 1px hsla(174, 84%, 32%, 0.18), 0 4px 18px -4px hsla(38, 90%, 50%, 0.25);
  --grad-rgb: 13 148 136;
  --destructive: #DC2626;
  --destructive-foreground: #ffffff;
  --success: #059669;
  --success-foreground: #ffffff;
  --warning: #D97706;
  --warning-foreground: #ffffff;
  --info: #0284C7;
  --info-foreground: #ffffff;
  --text-muted: #6B7280;
}

.dark {
  --background: hsl(175 14% 7%);
  --foreground: hsl(170 14% 93%);
  --card: hsl(175 14% 9.5%);
  --card-foreground: hsl(170 14% 93%);
  --popover: hsl(175 14% 10%);
  --popover-foreground: hsl(170 14% 93%);
  --primary: #2DD4BF;
  --primary-foreground: hsl(175 30% 8%);
  --primary-deep: #5EEAD4;
  --secondary: hsl(175 12% 14%);
  --secondary-foreground: hsl(170 12% 86%);
  --muted: hsl(175 12% 12%);
  --muted-foreground: hsl(175 10% 60%);
  --accent: hsl(38 35% 14%);
  --accent-foreground: #FBBF24;
  --teal: #2DD4BF;
  --teal-foreground: hsl(175 30% 8%);
  --border: hsl(175 11% 18%);
  --input: hsl(175 11% 18%);
  --ring: #2DD4BF;
  --chart-1: #2DD4BF;
  --chart-2: #FBBF24;
  --chart-3: #14B8A6;
  --chart-4: #F59E0B;
  --chart-5: #5EEAD4;
  --sidebar: hsl(175 14% 8.5%);
  --sidebar-foreground: hsl(170 12% 90%);
  --sidebar-primary: #2DD4BF;
  --sidebar-primary-foreground: hsl(175 30% 8%);
  --sidebar-accent: hsl(175 12% 14%);
  --sidebar-accent-foreground: #5EEAD4;
  --sidebar-border: hsl(175 11% 17%);
  --sidebar-ring: #2DD4BF;
  --swatch-1: #14B8A6;
  --swatch-2: #FBBF24;
  --swatch-3: #5EEAD4;
  --glow: #F59E0B;
  --grad-primary: linear-gradient(135deg, #2DD4BF 0%, #14B8A6 100%);
  --grad-sidebar: linear-gradient(180deg, hsl(175 14% 9%) 0%, hsl(175 14% 7%) 100%);
  --glow-ring: 0 0 0 1px hsla(172, 66%, 62%, 0.22), 0 4px 18px -4px hsla(38, 90%, 45%, 0.28);
  --grad-rgb: 45 212 191;
  --destructive: #f87171;
  --success: #34d399;
  --success-foreground: #06281c;
  --warning: #fbbf24;
  --warning-foreground: #261903;
  --info: #22d3ee;
  --info-foreground: #062a33;
  --text-muted: #71717a;
}

`;
await Bun.write("app/globals.css", css.slice(0, i) + base + css.slice(j));
console.log("ROOT REPLACED");
