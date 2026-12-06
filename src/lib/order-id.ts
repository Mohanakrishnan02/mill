import { BRAND_CONFIG } from "@/config/brand";

/** KRM-YYMM-##### — year, month, then randomized integer */
export function generateOrderId(randomInt?: number): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const n =
    randomInt ??
    Math.floor(10000 + Math.random() * 90000);
  return `${BRAND_CONFIG.orderPrefix}-${yy}${mm}-${n}`;
}

export function isValidOrderId(id: string): boolean {
  return new RegExp(`^${BRAND_CONFIG.orderPrefix}-\\d{4}-\\d+$`, "i").test(id.trim());
}
