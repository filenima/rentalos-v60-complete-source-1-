import { db } from "../lib/db";
async function main() {
  const scopes: any = await (db as any).sidebarConfig.findMany();
  for (const s of scopes) {
    console.log("SCOPE:", s.scope);
    const items = JSON.parse(s.itemsJson);
    const groups: Record<string, string[]> = {};
    for (const it of items) {
      if (it.visible === false) continue;
      (groups[it.group] ??= []).push(it.label + (it.id !== it.label ? ` (${it.id})` : ""));
    }
    console.log(JSON.stringify(groups, null, 1).slice(0, 3000));
  }
  process.exit(0);
}
main();
