// ═════════ مولد تم‌های Rental OS v7 — ۱۰ پالت برتر ۲۰۲۵ ═════════
function hsl(h: number, s: number, l: number): string { return `hsl(${h} ${Math.round(s)}% ${Math.round(l)}%)`; }
function hsla(h: number, s: number, l: number, a: number): string { return `hsla(${h}, ${Math.round(s)}%, ${Math.round(l)}%, ${a})`; }

interface Spec { id: string; h: number; s: number; warm: number; neutralH: number; neutralS: number; darkBgL?: number; }

const SPECS: Spec[] = [
  { id: "teal",       h: 174, s: 84, warm: 38,  neutralH: 174, neutralS: 14 },
  { id: "forest",     h: 155, s: 45, warm: 43,  neutralH: 150, neutralS: 10 },
  { id: "plum",       h: 322, s: 40, warm: 28,  neutralH: 320, neutralS: 10 },
  { id: "terracotta", h: 18,  s: 58, warm: 95,  neutralH: 24,  neutralS: 16 },
  { id: "graphite",   h: 220, s: 8,  warm: 75,  neutralH: 220, neutralS: 6  },
  { id: "rosewood",   h: 345, s: 42, warm: 300, neutralH: 345, neutralS: 12 },
  { id: "cypress",    h: 75,  s: 28, warm: 45,  neutralH: 80,  neutralS: 10 },
  { id: "copper",     h: 32,  s: 62, warm: 12,  neutralH: 36,  neutralS: 18 },
  { id: "nordic",     h: 200, s: 22, warm: 165, neutralH: 205, neutralS: 10 },
  { id: "obsidian",   h: 268, s: 16, warm: 22,  neutralH: 260, neutralS: 8, darkBgL: 6 },
];

function lightBlock(spec: Spec): string {
  const { h, s, warm, neutralH, neutralS } = spec;
  const n = (l: number) => hsl(neutralH, neutralS, l);
  const fg = hsl(neutralH, Math.min(30, neutralS + 14), 12);
  const primary = hsl(h, s, 36);
  const primaryDeep = hsl(h, s + 4, 27);
  const charts = [primary, hsl(warm, Math.min(90, s + 18), 42), hsl(h + 14, Math.max(14, s - 12), 52), hsl(warm - 12, Math.max(14, s - 20), 62), hsl(h, s + 6, 24)];
  return `[data-theme="${spec.id}"] { /* ${spec.id} — روشن */
  --background: ${n(97.5)};
  --foreground: ${fg};
  --card: ${n(99.5)};
  --card-foreground: ${fg};
  --popover: ${n(99.5)};
  --popover-foreground: ${fg};
  --primary: ${primary};
  --primary-foreground: #FFFFFF;
  --primary-deep: ${primaryDeep};
  --secondary: ${n(93)};
  --secondary-foreground: ${hsl(neutralH, Math.min(30, neutralS + 10), 24)};
  --muted: ${n(94.5)};
  --muted-foreground: ${hsl(neutralH, neutralS + 4, 42)};
  --accent: ${hsl(warm, Math.min(70, s), 93)};
  --accent-foreground: ${hsl(warm, Math.min(88, s + 14), 32)};
  --teal: ${primary};
  --teal-foreground: #FFFFFF;
  --border: ${n(88.5)};
  --input: ${n(88.5)};
  --ring: ${primary};
  --chart-1: ${charts[0]};
  --chart-2: ${charts[1]};
  --chart-3: ${charts[2]};
  --chart-4: ${charts[3]};
  --chart-5: ${charts[4]};
  --sidebar: ${n(95.5)};
  --sidebar-foreground: ${hsl(neutralH, Math.min(30, neutralS + 14), 15)};
  --sidebar-primary: ${primary};
  --sidebar-primary-foreground: #FFFFFF;
  --sidebar-accent: ${n(90.5)};
  --sidebar-accent-foreground: ${primaryDeep};
  --sidebar-border: ${n(89)};
  --sidebar-ring: ${primary};
  --swatch-1: ${charts[2]};
  --swatch-2: ${charts[1]};
  --swatch-3: ${charts[4]};
  --glow: ${hsl(warm, Math.min(85, s + 10), 56)};
  --grad-primary: linear-gradient(135deg, ${primary} 0%, ${charts[2]} 100%);
  --grad-sidebar: linear-gradient(180deg, ${n(97)} 0%, ${n(93.5)} 100%);
  --glow-ring: 0 0 0 1px ${hsla(h, s, 36, 0.19)}, 0 4px 18px -4px ${hsla(warm, Math.min(80, s), 50, 0.25)};
  --grad-rgb: 0 0 0;
}`;
}

function darkBlock(spec: Spec): string {
  const { h, s, warm, neutralH, neutralS } = spec;
  const n = (l: number) => hsl(neutralH, neutralS + 4, l);
  const bgL = spec.darkBgL ?? 7;
  const primary = hsl(h, Math.min(70, s - 6), 62);
  const primaryDeep = hsl(h, Math.min(76, s), 74);
  const charts = [primary, hsl(warm, Math.min(80, s), 58), hsl(h + 14, Math.max(12, s - 16), 48), hsl(warm - 12, Math.max(10, s - 24), 38), hsl(h, Math.min(70, s), 70)];
  return `.dark[data-theme="${spec.id}"] { /* ${spec.id} — تاریک */
  --background: ${n(bgL)};
  --foreground: ${n(93)};
  --card: ${n(bgL + 2.5)};
  --card-foreground: ${n(93)};
  --popover: ${n(bgL + 3)};
  --popover-foreground: ${n(93)};
  --primary: ${primary};
  --primary-foreground: ${n(bgL + 2)};
  --primary-deep: ${primaryDeep};
  --secondary: ${n(bgL + 7)};
  --secondary-foreground: ${n(86)};
  --muted: ${n(bgL + 5)};
  --muted-foreground: ${n(60)};
  --accent: ${hsl(warm, Math.min(38, Math.round(s / 2)), bgL + 9)};
  --accent-foreground: ${hsl(warm, Math.min(70, s), 72)};
  --teal: ${primary};
  --teal-foreground: ${n(bgL + 2)};
  --border: ${n(bgL + 11)};
  --input: ${n(bgL + 11)};
  --ring: ${primary};
  --chart-1: ${charts[0]};
  --chart-2: ${charts[1]};
  --chart-3: ${charts[2]};
  --chart-4: ${charts[3]};
  --chart-5: ${charts[4]};
  --sidebar: ${n(bgL + 1.5)};
  --sidebar-foreground: ${n(90)};
  --sidebar-primary: ${primary};
  --sidebar-primary-foreground: ${n(bgL + 2)};
  --sidebar-accent: ${n(bgL + 7)};
  --sidebar-accent-foreground: ${primaryDeep};
  --sidebar-border: ${n(bgL + 10)};
  --sidebar-ring: ${primary};
  --swatch-1: ${charts[2]};
  --swatch-2: ${charts[1]};
  --swatch-3: ${charts[4]};
  --glow: ${hsl(warm, Math.min(75, s), 52)};
  --grad-primary: linear-gradient(135deg, ${primary} 0%, ${charts[2]} 100%);
  --grad-sidebar: linear-gradient(180deg, ${n(bgL + 2)} 0%, ${n(bgL)} 100%);
  --glow-ring: 0 0 0 1px ${hsla(h, Math.min(70, s - 6), 62, 0.22)}, 0 4px 18px -4px ${hsla(warm, Math.min(70, s), 45, 0.28)};
  --grad-rgb: 255 255 255;
}`;
}

const out: string[] = [];
for (const spec of SPECS) { out.push(lightBlock(spec), "", darkBlock(spec), ""); }
await Bun.write(".zscripts/themes-out.css", out.join("\n"));
console.log("OK chars:", out.join("\n").length);
