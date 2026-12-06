import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/user-auth";
import { getStorefrontByTenant } from "@/lib/storefront-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* ============================================================
 * /api/storefront/manage/reservations — رزروهای فروشگاه مالک
 * ============================================================
 * GET   ?status=PENDING|APPROVED|REJECTED — لیست ۱۰۰ رزروی اخیر
 * PATCH { id, action: "approve" | "reject" } — تأیید/رد رزرو
 * ============================================================ */

export async function GET(req: NextRequest) {
  try {
    const auth = await requireUser(req);
    if ("error" in auth) return auth.error;
    const { tenantId } = auth.user;

    const storefront = await getStorefrontByTenant(tenantId);
    if (!storefront) {
      return NextResponse.json({ success: true, reservations: [], message: "فروشگاه هنوز ساخته نشده است" });
    }

    const status = new URL(req.url).searchParams.get("status") ?? "";
    const where: { storefrontId: string; status?: string } = { storefrontId: storefront.id };
    if (["PENDING", "APPROVED", "REJECTED"].includes(status)) where.status = status;

    const reservations = await db.storefrontReservation.findMany({
      where,
      orderBy: [{ status: "asc" }, { createdAt: "desc" }],
      take: 100,
      select: {
        id: true,
        code: true,
        productName: true,
        customerName: true,
        customerPhone: true,
        startDate: true,
        endDate: true,
        days: true,
        qty: true,
        note: true,
        status: true,
        createdAt: true,
      },
    });

    const counts = await db.storefrontReservation.groupBy({
      by: ["status"],
      where: { storefrontId: storefront.id },
      _count: { _all: true },
    });

    return NextResponse.json({
      success: true,
      reservations,
      counts: counts.reduce<Record<string, number>>((acc, c) => {
        acc[c.status] = c._count._all;
        return acc;
      }, {}),
    });
  } catch (error) {
    console.error("Storefront reservations GET error:", error);
    return NextResponse.json({ success: false, error: "خطا در دریافت رزروها" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const auth = await requireUser(req);
    if ("error" in auth) return auth.error;
    const { tenantId } = auth.user;

    const storefront = await getStorefrontByTenant(tenantId);
    if (!storefront) {
      return NextResponse.json({ success: false, error: "فروشگاه یافت نشد" }, { status: 404 });
    }

    const body = (await req.json().catch(() => null)) as { id?: string; action?: string } | null;
    if (!body?.id || (body.action !== "approve" && body.action !== "reject")) {
      return NextResponse.json(
        { success: false, error: "پارامترها نامعتبر است (id + action=approve|reject)" },
        { status: 400 }
      );
    }

    const updated = await db.storefrontReservation.updateMany({
      where: { id: body.id, storefrontId: storefront.id },
      data: { status: body.action === "approve" ? "APPROVED" : "REJECTED" },
    });
    if (updated.count === 0) {
      return NextResponse.json({ success: false, error: "رزرو یافت نشد" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Storefront reservations PATCH error:", error);
    return NextResponse.json({ success: false, error: "خطا در تغییر وضعیت رزرو" }, { status: 500 });
  }
}
