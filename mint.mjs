import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();
const admin = await db.superAdmin.findFirst({ where: { isActive: true } });
// dev fallback secret mirrors lib/platform-auth.ts dev behavior
const secret = process.env.JWT_SECRET || "dev-insecure-platform-secret-change-me";
const enc = new TextEncoder();
const b64u = (b) => b.replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
async function hs256(data, key) {
  const k = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", k, enc.encode(data));
  return b64u(String.fromCharCode(...new Uint8Array(sig)));
}
async function makeToken(payload) {
  const h = b64u(btoa(JSON.stringify({ alg: "HS256", typ: "JWT" })));
  const p = b64u(btoa(JSON.stringify(payload)));
  const data = `${h}.${p}`;
  return `${data}.${await hs256(data, enc.encode(secret))}`;
}
const token = await makeToken({ id: admin.id, type: "superadmin", iat: Math.floor(Date.now()/1000), exp: Math.floor(Date.now()/1000)+3600 });
console.log(token);
await db.$disconnect();
