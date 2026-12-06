const THEMES_SRC = `export const THEMES: AppTheme[] = [
  {
    id: "teal",
    nameFa: "فیروزه‌ای برند",
    tagline: "هویت Rental OS — فیروزه‌ای عمیق و کهربای گرم (تم پیش‌فرض)",
    psychology:
      "فیروزه‌ای (Teal) ترکیب آرامش سبز و اعتماد آبی است؛ در روان‌شناسی رنگ نماد شفافیت، تعادل و اطمینان است. کهربای گرم به‌عنوان اکسنت، انرژی و جسارت اضافه می‌کند — پالت برندهایی که به مشتری حس «همه‌چیز زیر کنترل است» می‌دهند. در فرهنگ ایرانی فیروزه هم‌چنین نماد خوش‌یمن و کمال است.",
    category: "trending",
    iconSet: {
      "dashboard": "Gauge",
      "invoices": "FileText",
      "quick-invoice": "FilePlus2",
      "inventory": "Boxes",
      "wallet": "Wallet",
      "crm": "Users",
      "ai": "Brain",
      "pos": "ScanLine",
      "reports-builder": "ChartColumn",
      "referral": "Share2",
    },
  },
  {
    id: "forest",
    nameFa: "جنگل عمیق",
    tagline: "سبز جنگلی + طلای نرم — ثبات، رشد و آرامش طبیعت",
    psychology:
      "سبز جنگلی عمیق حس رشد، امنیت و پایداری می‌دهد؛ همان حسی که بانک‌های مدرن و برندهای پایدار به دنبال‌اند. طلای نرم به‌عنوان اکسنت، موفقیت و ارزش‌آفرینی را القا می‌کند. برای کارهای طولانی، چشم را کمتر از هر رنگ سردی خسته می‌کند.",
    category: "trending",
    iconSet: {
      "dashboard": "Gauge",
      "invoices": "ScrollText",
      "quick-invoice": "Zap",
      "inventory": "PackageSearch",
      "wallet": "PiggyBank",
      "crm": "UsersRound",
      "ai": "Bot",
      "pos": "Store",
      "reports-builder": "FileBarChart",
      "referral": "Gift",
    },
  },
  {
    id: "plum",
    nameFa: "آلوی سلطنتی",
    tagline: "بنفش آلویی + رز — خلاقیت، شکوه و ت marg ان_imgs",
    psychology:
      "بنفش آلویی از دیرباز رنگ اشراف و دانش بوده است؛ در دوزیست‌هاش مدرن، خلاقیت و نوآوری را القا می‌کند. اکسنت رز گرم، لطافت انسانی به پالت می‌دهد. انتخاب برندهایی که می‌خواهند «متفاوت و خاص» دیده شوند.",
    category: "trending",
    iconSet: {
      "dashboard": "LayoutGrid",
      "invoices": "ReceiptText",
      "quick-invoice": "FilePlus2",
      "inventory": "Package",
      "wallet": "Banknote",
      "crm": "Handshake",
      "ai": "Sparkles",
      "pos": "ShoppingCart",
      "reports-builder": "BarChart3",
      "referral": "UserPlus",
    },
  },
  {
    id: "terracotta",
    nameFa: "رس گرم",
    tagline: "خاک رس پخته + سبز زیتونی — اصالت، گرمای زمین و اعتماد",
    psychology:
      "تراکوتا رنگ خاک پخته و سفال است؛ روان‌شناسی رنگ آن را با اصالت، سادگی صادقانه و گرمای انسانی پیوند می‌زند. سبز زیتونی اکسنت، تعادل و صلح می‌آورد. برای برندهایی که می‌خواهند «دوستِ قابل‌اعتمادِ زمینی» باشند، نه شرکت سرد و دور.",
    category: "trending",
    iconSet: {
      "dashboard": "Gauge",
      "invoices": "ScrollText",
      "quick-invoice": "Zap",
      "inventory": "Boxes",
      "wallet": "PiggyBank",
      "crm": "UsersRound",
      "ai": "Brain",
      "pos": "Store",
      "reports-builder": "FileBarChart",
      "referral": "Share2",
    },
  },
  {
    id: "graphite",
    nameFa: "گرافیتی مینیمال",
    tagline: "زغالی خنثی + لایم الکتریکی — تمرکز، دقت و حرفه‌ای‌گری",
    psychology:
      "خاکستری زغالی، زبان مشترک ابزارهای حرفه‌ای مدرن (Linear، Vercel) است: هیچ حاشیه‌ای ندارد تا تمرکز روی داده باشد. اکسنت لایم الکتریکی مثل نور اتاق تاریک عکاسی، دقیقاً همان‌جایی که مهم است می‌درخشد. انتخاب ذهن‌های تحلیل‌گر.",
    category: "trending",
    iconSet: {
      "dashboard": "LayoutGrid",
      "invoices": "FileText",
      "quick-invoice": "Zap",
      "inventory": "PackageSearch",
      "wallet": "Wallet",
      "crm": "Users",
      "ai": "Bot",
      "pos": "ScanLine",
      "reports-builder": "ChartColumn",
      "referral": "UserPlus",
    },
  },
  {
    id: "rosewood",
    nameFa: "چوب گلبهی",
    tagline: "رز کهنه + موو — لطافت، همدلی و صمیمیت",
    psychology:
      "رز کهربایی (Dusty Rose) حس نوستالژی گرم و مراقبت می‌دهد؛ بدون شیرینیِ صورتی، اما با صمیمیت کامل. اکسنت موو، عمق و بلوغ می‌آورد. برای برندهایی که رابطهٔ انسانی با مشتری‌شان اولویت است.",
    category: "trending",
    iconSet: {
      "dashboard": "LayoutGrid",
      "invoices": "ReceiptText",
      "quick-invoice": "FilePlus2",
      "inventory": "Package",
      "wallet": "PiggyBank",
      "crm": "Handshake",
      "ai": "Sparkles",
      "pos": "ShoppingCart",
      "reports-builder": "BarChart3",
      "referral": "Gift",
    },
  },
  {
    id: "cypress",
    nameFa: "سرو زیتونی",
    tagline: "زیتونی آرام + شنی گرم — پایداری و سکوت مدیترانه",
    psychology:
      "سبز زیتونی، رنگ درخت سرو و باغ‌های مدیترانه، آرامش عمیق و سبکِ زندگی آهسته می‌آورد. ته‌رنگ شنی گرم، خاک و اصالت. پالتی که استرس محیط کاری را واقعاً کم می‌کند — انتخاب تیم‌هایی که ساعت‌ها پشت صفحه‌اند.",
    category: "trending",
    iconSet: {
      "dashboard": "Gauge",
      "invoices": "ScrollText",
      "quick-invoice": "Zap",
      "inventory": "Boxes",
      "wallet": "Banknote",
      "crm": "UsersRound",
      "ai": "Brain",
      "pos": "Store",
      "reports-builder": "FileBarChart",
      "referral": "Share2",
    },
  },
  {
    id: "copper",
    nameFa: "مس غروب",
    tagline: "مسی درخشان + کِرِم — انرژی، گرمای خورشید و سخاوت",
    psychology:
      "مس، رنگ فلز گرم و دست‌ساز صنعتگران، پختگی و ارزش واقعی را القا می‌کند؛ برخلاف طلای زرق‌وبرق‌دار، فروتن‌تر و صادقانه‌تر است. اکسنت کرمی، نرمی و سخاوت می‌دهد. پالت برندهای ساخته‌شده با دقت و عمر بلند.",
    category: "trending",
    iconSet: {
      "dashboard": "LayoutGrid",
      "invoices": "ReceiptText",
      "quick-invoice": "FilePlus2",
      "inventory": "Package",
      "wallet": "Banknote",
      "crm": "Users",
      "ai": "Sparkles",
      "pos": "ScanLine",
      "reports-builder": "ChartColumn",
      "referral": "Gift",
    },
  },
  {
    id: "nordic",
    nameFa: "نوردیک مه‌آلود",
    tagline: "اسلیت خنثی + نعنایی یخی — خلوت، دقت و طراحی اسکاندیناویایی",
    psychology:
      "پالت نوردهیک، میراث طراحی دانمارکی است: کم‌گوی، دقیق و بی‌حاشیه. آبی-خاکستری مه‌آلود، آرامش آسمان ابری را می‌آورد و اکسنت نعنایی یخی، تازگی و شفافیت. برای ذهن‌هایی که سادگی = آرامش می‌دانند.",
    category: "trending",
    iconSet: {
      "dashboard": "LayoutGrid",
      "invoices": "FileText",
      "quick-invoice": "Zap",
      "inventory": "PackageSearch",
      "wallet": "Wallet",
      "crm": "UsersRound",
      "ai": "Bot",
      "pos": "ScanLine",
      "reports-builder": "BarChart3",
      "referral": "UserPlus",
    },
  },
  {
    id: "obsidian",
    nameFa: "سنگ آتش‌افروز",
    tagline: "شب ژرف + نارنجی آتشین — قدرت، تمرکز و حرکت (برگرفته از Linear)",
    psychology:
      "اپسیدین (شیشهٔ آتشفشانی سیاه) نماد قدرت خام و تمرکز مطلق است. پس‌زمینهٔ شب‌رنگ عمیق، محتوا را مثل نور صحنه نمایش برجسته می‌کند و اکسنت نارنجی آتشین، حس فوریت و پیشرفت می‌دهد. پالت محبوب ابزارهای DevOps و تیم‌های سرعت‌بالا.",
    category: "trending",
    iconSet: {
      "dashboard": "Gauge",
      "invoices": "FileText",
      "quick-invoice": "Zap",
      "inventory": "Boxes",
      "wallet": "Wallet",
      "crm": "Users",
      "ai": "Bot",
      "pos": "ScanLine",
      "reports-builder": "ChartColumn",
      "referral": "UserPlus",
    },
  },
];

/** شناسهٔ تم پیش‌فرض — «فیروزه‌ای برند» هویت Rental OS (teal #0D9488) */
export const DEFAULT_THEME_ID = "teal";

/** مهاجرت تم‌های حذف‌شدهٔ v16 → نزدیک‌ترین تم v17 (تا کاربرانِ قدیمی روی پالت بی‌آنکه بخواهند عوض نشوند) */
export const LEGACY_THEME_MIGRATION: Record<string, string> = {
  mocha: "copper",
  peach: "rosewood",
  lavender: "plum",
  magenta: "plum",
  aurora: "forest",
  coral: "terracotta",
  emerald: "forest",
  sandstone: "cypress",
  midnight: "obsidian",
};`;

const src = await Bun.file("lib/theme-registry.ts").text();
const START = "export const THEMES: AppTheme[] = [";
const END = '/** شناسهٔ تم پیش‌فرض — «مُخمل موکا» رنگ سال ۲۰۲۵ پنتون (خواستهٔ مالک) */\nexport const DEFAULT_THEME_ID = "mocha";';
const i = src.indexOf(START);
const j = src.indexOf(END);
if (i < 0 || j < 0 || j <= i) { console.error("MARKERS NOT FOUND", i, j); process.exit(1); }
await Bun.write("lib/theme-registry.ts", src.slice(0, i) + THEMES_SRC + src.slice(j + END.length));
console.log("REGISTRY REPLACED");
