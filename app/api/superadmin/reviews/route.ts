import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyToken } from "@/lib/platform-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* ============================================================
 * /api/superadmin/reviews — مدیریت نظرات سایت (v53)
 * ============================================================
 *  GET    → همهٔ نظرات (PENDING/APPROVED/REJECTED) + آمار
 *  PATCH  → تأیید/رد/ویرایش نظرات: { id, action: approve|reject|delete|feature|unfeature|edit, ... }
 *
 * فقط سوپرادمین (الگوی /api/leads).
 * ============================================================ */

async function requireSuperAdmin(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) return null;
  const payload = verifyToken(authHeader.substring(7));
  if (payload?.type !== "superadmin") return null;
  const adminId = (payload.id as string) || (payload.sub as string) || "";
  const admin = await db.superAdmin.findFirst({
    where: { id: adminId, isActive: true },
    select: { id: true, username: true },
  });
  return admin;
}

export async function GET(req: NextRequest) {
  try {
    const admin = await requireSuperAdmin(req);
    if (!admin) {
      return NextResponse.json({ success: false, error: "دسترسی مجاز نیست" }, { status: 403 });
    }
    const reviews = await db.siteReview.findMany({
      orderBy: [{ status: "asc" }, { createdAt: "desc" }],
      take: 300,
    });
    const counts = await db.siteReview.groupBy({ by: ["status"], _count: true });
    const avgApproved = await db.siteReview.aggregate({
      where: { status: "APPROVED" },
      _avg: { rating: true },
      _count: true,
    });
    return NextResponse.json({
      success: true,
      reviews,
      stats: {
        counts: Object.fromEntries(counts.map((c) => [c.status, c._count])),
        avgRating: Number((avgApproved._avg.rating ?? 5).toFixed(2)),
        approvedCount: avgApproved._count,
      },
    });
  } catch (e) {
    console.error("superadmin reviews GET error:", e);
    return NextResponse.json({ success: false, error: "خطا در دریافت نظرات" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const admin = await requireSuperAdmin(req);
    if (!admin) {
      return NextResponse.json({ success: false, error: "دسترسی مجاز نیست" }, { status: 403 });
    }
    const body = (await req.json().catch(() => ({}))) as {
      id?: unknown;
      action?: unknown;
      content?: unknown;
      rating?: unknown;
      name?: unknown;
    };
    const id = String(body.id ?? "");
    const action = String(body.action ?? "");
    if (!id) {
      return NextResponse.json({ success: false, error: "شناسهٔ نظر لازم است" }, { status: 400 });
    }

    switch (action) {
      case "approve":
        await db.siteReview.update({ where: { id }, data: { status: "APPROVED" } });
        break;
      case "reject":
        await db.siteReview.update({ where: { id }, data: { status: "REJECTED" } });
        break;
      case "feature":
        await db.siteReview.update({ where: { id }, data: { featured: true, status: "APPROVED" } });
        break;
      case "unfeature":
        await db.siteReview.update({ where: { id }, data: { featured: false } });
        break;
      case "delete":
        await db.siteReview.delete({ where: { id } });
        break;
      case "edit": {
        const data: Record<string, string | number> = {};
        if (typeof body.name === "string" && body.name.trim()) data.name = body.name.trim().slice(0, 60);
        if (typeof body.content === "string" && body.content.trim()) data.content = body.content.trim().slice(0, 600);
        if (body.rating !== undefined) data.rating = Math.min(5, Math.max(1, Number(body.rating) || 5));
        if (Object.keys(data).length === 0) {
          return NextResponse.json({ success: false, error: "چیزی برای ویرایش نیست" }, { status: 400 });
        }
        await db.siteReview.update({ where: { id }, data });
        break;
      }
      default:
        return NextResponse.json({ success: false, error: "اکشن نامعتبر" }, { status: 400 });
    }

    return NextResponse.json({ success: true, message: "انجام شد" });
  } catch (e) {
    // HUNT-1/P3-fix: id ناموجود → 404 صریح (قبلاً 500 عمومی برمی‌گشت)
    const prismaErr = e as { code?: string };
    if (prismaErr?.code === "P2025") {
      return NextResponse.json({ success: false, error: "نظر یافت نشد (شاید حذف شده است)" }, { status: 404 });
    }
    console.error("superadmin reviews PATCH error:", e);
    return NextResponse.json({ success: false, error: "خطا در انجام عملیات" }, { status: 500 });
  }
}
