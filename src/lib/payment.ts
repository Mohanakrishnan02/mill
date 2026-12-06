/** Free payment helpers — UPI intent (no gateway fees) */

import { BRAND_CONFIG } from "@/config/brand";

export function isRazorpayConfigured(keyId?: string | null, keySecret?: string | null): boolean {
  return Boolean(keyId?.trim() && keySecret?.trim());
}

/** Prefer env; fall back to brand UPI so checkout works without forgetting .env */
export function getUpiId(): string {
  return (process.env.NEXT_PUBLIC_UPI_ID || BRAND_CONFIG.upi.id || "").trim();
}

export function getUpiPayeeName(): string {
  return (process.env.NEXT_PUBLIC_UPI_NAME || BRAND_CONFIG.upi.name || "Kannan Rice Mill").trim();
}

/** Build free UPI deep-link used by GPay / PhonePe / Paytm (no paid API) */
export function buildUpiPayUrl(opts: {
  amount: number;
  orderId: string;
  note?: string;
}): string | null {
  const pa = getUpiId();
  if (!pa) return null;

  const params = new URLSearchParams({
    pa,
    pn: getUpiPayeeName(),
    am: opts.amount.toFixed(2),
    cu: "INR",
    tn: (opts.note || `Order ${opts.orderId}`).slice(0, 50),
  });

  return `upi://pay?${params.toString()}`;
}

export function buildUpiQrImageUrl(upiPayUrl: string, size = 220): string {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(upiPayUrl)}`;
}

export function buildUpiAppUrl(
  upiPayUrl: string,
  app: "gpay" | "phonepe" | "paytm" | "bhim"
): string {
  const query = upiPayUrl.replace(/^upi:\/\/pay\?/, "");
  const schemes = {
    gpay: "tez://upi/pay",
    phonepe: "phonepe://pay",
    paytm: "paytmmp://pay",
    bhim: "bhim://upi/pay",
  } as const;
  return `${schemes[app]}?${query}`;
}
