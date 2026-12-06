"use client";

import { MinimalLoader } from "@/components/ux/minimal-loader";

/**
 * AuthSkeleton — هم‌زبان با «تک‌لودر» اجاره‌بان (v60)
 * ============================================================================
 * حذف اسکلتون فرم‌شکل قبلی (نوارهای خاکستری متعدد) — طبق خواستهٔ مالک فقط
 * یک لودر مینیمال همه‌جا: همین نشان + نوار پیشرفت. سبک، دو-تم و بی‌صدا؛
 * لحظه‌ای بعد فرم ورود جای آن را می‌گیرد.
 */
export function AuthSkeleton() {
  return (
    <MinimalLoader
      variant="card"
      size="md"
      sublabel="در حال آماده‌سازی فرم ورود…"
      ariaLabel="در حال بارگذاری فرم ورود"
    />
  );
}

export default AuthSkeleton;
