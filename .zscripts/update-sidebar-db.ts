import { db } from "../lib/db";
import { NAV_ITEMS } from "../lib/nav-config";

async function main() {
  const itemsJson = JSON.stringify(
    NAV_ITEMS.map((n) => ({ id: n.id, label: n.label, group: n.group, visible: true }))
  );
  const existing = await (db as any).sidebarConfig.findUnique({ where: { scope: "user-panel" } });
  if (existing) {
    await (db as any).sidebarConfig.update({ where: { scope: "user-panel" }, data: { itemsJson } });
    console.log("UPDATED existing SidebarConfig (user-panel)");
  } else {
    await (db as any).sidebarConfig.create({ data: { scope: "user-panel", itemsJson } });
    console.log("CREATED SidebarConfig (user-panel)");
  }
  const row = await (db as any).sidebarConfig.findUnique({ where: { scope: "user-panel" } });
  const items = JSON.parse(row.itemsJson);
  console.log("items:", items.length, "groups:", [...new Set(items.map((i: any) => i.group))].join(" | "));
  process.exit(0);
}
main();
