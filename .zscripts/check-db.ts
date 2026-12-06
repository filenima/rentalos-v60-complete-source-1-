import { db } from "../lib/db";
async function main() {
  try {
    const rows: any = await (db as any).$queryRawUnsafe("SELECT name FROM sqlite_master WHERE type='table'");
    console.log("sidebar tables:", rows.filter((r: any) => /sidebar/i.test(r.name)).map((r: any) => r.name));
    const scopes: any = await (db as any).sidebarConfig.findMany();
    console.log("sidebarConfig rows:", JSON.stringify(scopes).slice(0, 700));
    const settings: any = await (db as any).systemSettings.findMany({ where: { key: "module_manager_config" } });
    console.log("module_manager_config:", settings.map((s: any) => s.value?.slice(0, 700)).join("|"));
  } catch (e: any) { console.error("ERR", e.message); }
  process.exit(0);
}
main();
