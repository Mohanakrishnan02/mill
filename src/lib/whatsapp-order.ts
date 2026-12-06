import { formatINR } from "@/lib/format";
import { MILL } from "@/lib/mill-config";
import { IMAGES } from "@/lib/images";
import type { CartItem, ShippingAddress } from "@/types";

export type OrderNotifyPayload = {
  orderId: string;
  total: number;
  phone: string;
  paymentId?: string;
  isDemo?: boolean;
  address?: ShippingAddress;
  items?: CartItem[];
  /** Same as order ID for local; Ekart AWB when available */
  trackingId?: string;
  trackingUrl?: string;
};

/** Unicode escapes — reliable in WhatsApp pre-filled text */
const WA = {
  rice: "\u{1F33E}",
  check: "\u2705",
  party: "\u{1F389}",
  phone: "\u{1F4DE}",
  pin: "\u{1F4CD}",
  pray: "\u{1F64F}",
  alert: "\u{1F6A8}",
  bolt: "\u26A1",
  bell: "\u{1F514}",
  box: "\u{1F4E6}",
  truck: "\u{1F69A}",
  money: "\u{1F4B0}",
  cart: "\u{1F6D2}",
  link: "\u{1F517}",
} as const;

const MAX_ENCODED_TEXT_LEN = 1400;

export function getTrackOrderUrl(orderId: string): string {
  const base = MILL.siteUrl.replace(/\/$/, "");
  return `${base}/track-order?orderId=${encodeURIComponent(orderId)}`;
}

export function toAbsoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  const base = MILL.siteUrl.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function getOrderImageUrls(payload: OrderNotifyPayload): {
  logoUrl: string;
  productUrl: string;
} {
  const logoUrl = toAbsoluteUrl(IMAGES.logoSeal);
  const productUrl = toAbsoluteUrl(payload.items?.[0]?.image || IMAGES.logoSeal);
  return { logoUrl, productUrl };
}

function shortDeliveryAddress(address: ShippingAddress): string {
  return [
    address.fullName,
    address.addressLine1,
    address.addressLine2,
    address.city,
    address.pincode,
  ]
    .filter(Boolean)
    .join(", ");
}

function formatItemLine(item: CartItem, withPrice = false): string {
  const tamil = item.tamil ? ` (${item.tamil})` : "";
  const line = `${item.name}${tamil} \u2014 ${item.variantLabel} \u00D7 ${item.quantity}`;
  if (withPrice) {
    return `\u2022 ${line} \u2014 ${formatINR(item.price * item.quantity)}`;
  }
  return `\u2022 ${line}`;
}

function formatItemsList(items: CartItem[], withPrice = false): string[] {
  return items.map((item) => formatItemLine(item, withPrice));
}

function buildWhatsAppSendUrl(phone: string, text: string): string {
  const digits = phone.replace(/\D/g, "");
  let body = text.normalize("NFC");

  while (body.length > 0 && encodeURIComponent(body).length > MAX_ENCODED_TEXT_LEN) {
    body = body.slice(0, Math.floor(body.length * 0.85)).trimEnd() + "\n...";
  }

  return `https://api.whatsapp.com/send?phone=${digits}&text=${encodeURIComponent(body)}`;
}

function resolveTrackingId(payload: OrderNotifyPayload): string {
  return payload.trackingId || payload.orderId;
}

export function buildCustomerConfirmationMessage(payload: OrderNotifyPayload): string {
  const trackingId = resolveTrackingId(payload);
  const trackUrl = payload.trackingUrl || getTrackOrderUrl(payload.orderId);

  const lines = [
    `${WA.rice} *${MILL.fullName}*`,
    `_${MILL.tagline}_`,
    "",
    `${WA.check} *ORDER CONFIRMED* ${WA.party}`,
    "",
    "Dear Customer,",
    "Thank you for ordering from our Vellalur rice mill!",
    "",
    `*ORDER & TRACKING*`,
    `${WA.box} Order ID : *#${payload.orderId}*`,
    `${WA.truck} Tracking ID : *${trackingId}*`,
    `${WA.link} Track here : ${trackUrl}`,
    `${WA.money} Amount : *${formatINR(payload.total)}*`,
    payload.paymentId ? `Payment ref : ${payload.paymentId}` : null,
    payload.isDemo
      ? `Status : Confirmed — mill will verify UPI / payment`
      : `Status : ${WA.check} Paid online`,
  ].filter(Boolean) as string[];

  if (payload.items?.length) {
    lines.push("", `*YOUR RICE ORDER*`);
    lines.push(...formatItemsList(payload.items));
  }

  lines.push(
    "",
    `*DELIVERY*`,
    `${WA.truck} Fresh stone-milled rice from our Vellalur mill.`,
    "Save your Tracking ID to check status anytime.",
    "",
    `*CONTACT US*`,
    `${WA.phone} ${MILL.phone}`,
    `${WA.pin} ${MILL.address}, ${MILL.city} \u2013 ${MILL.pincode}`,
    "",
    `\u2014 ${MILL.fullName}, Vellalur ${WA.pray}`
  );

  return lines.join("\n");
}

export function buildMillAlertMessage(payload: OrderNotifyPayload): string {
  const trackingId = resolveTrackingId(payload);
  const trackUrl = payload.trackingUrl || getTrackOrderUrl(payload.orderId);

  const lines = [
    `${WA.alert} *NEW ORDER RECEIVED* ${WA.bell}`,
    `${WA.rice} *${MILL.fullName}*`,
    "",
    `${WA.bolt} Confirm payment and arrange delivery.`,
    "",
    `*ORDER & TRACKING*`,
    `${WA.box} Order ID : *#${payload.orderId}*`,
    `${WA.truck} Tracking ID : *${trackingId}*`,
    `${WA.link} Track : ${trackUrl}`,
    `${WA.phone} Customer : *+91 ${payload.phone}*`,
    `${WA.money} Total : *${formatINR(payload.total)}*`,
    payload.paymentId ? `Payment ref : ${payload.paymentId}` : null,
    payload.isDemo ? `Mode : UPI / free confirm (verify payment)` : `Payment : ${WA.check} Paid online`,
  ].filter(Boolean) as string[];

  if (payload.address) {
    lines.push("", `*DELIVER TO*`, shortDeliveryAddress(payload.address));
  }

  if (payload.items?.length) {
    lines.push("", `*ORDER ITEMS*`);
    lines.push(...formatItemsList(payload.items, true));
  }

  lines.push(
    "",
    `${WA.bell} Contact customer and confirm delivery.`,
    "",
    `\u2014 Mill Team, Vellalur`
  );

  return lines.join("\n");
}

/** @deprecated use getMillAlertWhatsAppUrl */
export function buildOrderWhatsAppMessage(payload: OrderNotifyPayload): string {
  return buildMillAlertMessage(payload);
}

export function getCustomerWhatsAppUrl(payload: OrderNotifyPayload): string {
  const phone = payload.phone.replace(/\D/g, "").slice(-10);
  const text = buildCustomerConfirmationMessage(payload);
  return buildWhatsAppSendUrl(`91${phone}`, text);
}

export function getMillAlertWhatsAppUrl(payload: OrderNotifyPayload): string {
  const text = buildMillAlertMessage(payload);
  return buildWhatsAppSendUrl(MILL.millAlertWhatsapp, text);
}

export function getOrderWhatsAppUrl(payload: OrderNotifyPayload): string {
  return getMillAlertWhatsAppUrl(payload);
}

export const LAST_ORDER_KEY = "krm_last_order";
export const WA_CUSTOMER_SENT_KEY = "krm_wa_customer_sent";
export const WA_MILL_SENT_KEY = "krm_wa_mill_sent";
/** @deprecated */
export const WA_SENT_KEY = WA_MILL_SENT_KEY;

export function saveOrderForWhatsApp(payload: OrderNotifyPayload) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(payload));
  sessionStorage.removeItem(WA_CUSTOMER_SENT_KEY);
  sessionStorage.removeItem(WA_MILL_SENT_KEY);
}

export function loadOrderForWhatsApp(): OrderNotifyPayload | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(LAST_ORDER_KEY);
    return raw ? (JSON.parse(raw) as OrderNotifyPayload) : null;
  } catch {
    return null;
  }
}

export function openCustomerWhatsApp(payload: OrderNotifyPayload) {
  window.open(getCustomerWhatsAppUrl(payload), "_blank", "noopener,noreferrer");
}

export function openMillAlertWhatsApp(payload: OrderNotifyPayload) {
  window.open(getMillAlertWhatsAppUrl(payload), "_blank", "noopener,noreferrer");
}
