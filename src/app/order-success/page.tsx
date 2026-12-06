"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { CheckCircle, MessageCircle, Bell, Package } from "lucide-react";
import { formatINR } from "@/lib/format";
import { MILL } from "@/lib/mill-config";
import { IMAGES } from "@/lib/images";
import { generateOrderId } from "@/lib/order-id";
import {
  getCustomerWhatsAppUrl,
  getMillAlertWhatsAppUrl,
  getTrackOrderUrl,
  loadOrderForWhatsApp,
  buildCustomerConfirmationMessage,
  buildMillAlertMessage,
  type OrderNotifyPayload,
} from "@/lib/whatsapp-order";

function WhatsAppTextPreview({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`text-left text-xs leading-relaxed text-stone-700 ${className}`}>
      {text.split("\n").map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-2" />;
        const parts = line.split(/(\*[^*]+\*|_[^_]+_)/g);
        return (
          <p key={i} className="whitespace-pre-wrap">
            {parts.map((part, j) => {
              if (part.startsWith("*") && part.endsWith("*")) {
                return <strong key={j}>{part.slice(1, -1)}</strong>;
              }
              if (part.startsWith("_") && part.endsWith("_")) {
                return <em key={j} className="text-stone-500">{part.slice(1, -1)}</em>;
              }
              return <span key={j}>{part}</span>;
            })}
          </p>
        );
      })}
    </div>
  );
}

function OrderSuccessContent() {
  const params = useSearchParams();
  const total = Number(params.get("total") || 0);
  const paymentId = params.get("paymentId");
  const orderId = params.get("orderId") || generateOrderId();
  const phone = params.get("phone") || "";
  const awb = params.get("awb") || orderId;
  const tracking = params.get("tracking") || getTrackOrderUrl(orderId);
  const isDemo = params.get("demo") === "1";
  const customerViaApiFromFulfill = params.get("customerViaApi") === "1";
  const millViaApiFromFulfill = params.get("millViaApi") === "1";

  const [customerSent, setCustomerSent] = useState(false);
  const [millSent, setMillSent] = useState(false);
  const [millAutoViaApi, setMillAutoViaApi] = useState(false);
  const [customerAutoViaApi, setCustomerAutoViaApi] = useState(false);
  const [showCustomerCard, setShowCustomerCard] = useState(false);
  const [showMillCard, setShowMillCard] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendAttempt, setSendAttempt] = useState(0);
  const [waOpened, setWaOpened] = useState(false);

  const stored = loadOrderForWhatsApp();
  const notifyPayload: OrderNotifyPayload = useMemo(
    () => ({
      ...(stored ?? {
        orderId,
        total,
        phone,
        paymentId: paymentId ?? undefined,
        isDemo,
      }),
      orderId,
      total: stored?.total ?? total,
      phone: stored?.phone || phone,
      paymentId: paymentId ?? stored?.paymentId,
      isDemo,
      trackingId: awb,
      trackingUrl: tracking,
    }),
    [stored, orderId, total, phone, paymentId, isDemo, awb, tracking]
  );

  const customerWaUrl = getCustomerWhatsAppUrl(notifyPayload);
  const millWaUrl = getMillAlertWhatsAppUrl(notifyPayload);
  const customerPreview = buildCustomerConfirmationMessage(notifyPayload);
  const millPreview = buildMillAlertMessage(notifyPayload);
  const productImageSrc = notifyPayload.items?.[0]?.image || IMAGES.logoSeal;
  const trackPageUrl = getTrackOrderUrl(orderId);

  useEffect(() => {
    const customerSentKey = `krm_wa_customer_${orderId}`;
    const millSentKey = `krm_wa_mill_${orderId}`;
    const openedKey = `krm_wa_opened_${orderId}`;

    const t1 = setTimeout(() => setShowCustomerCard(true), 400);
    const t3 = setTimeout(() => setShowMillCard(true), 1200);

    const openWhatsAppFallback = () => {
      if (sessionStorage.getItem(openedKey) === "1") return;
      if (!phone) return;
      sessionStorage.setItem(openedKey, "1");
      setWaOpened(true);
      // Opens WhatsApp with pre-filled confirmation + Tracking ID — user taps Send
      window.open(customerWaUrl, "_blank", "noopener,noreferrer");
      setTimeout(() => {
        window.open(millWaUrl, "_blank", "noopener,noreferrer");
      }, 900);
      setCustomerSent(true);
      setMillSent(true);
    };

    const sendBothWhatsAppMessages = async (attempt = 1) => {
      if (!phone) return;

      const customerAlready =
        sessionStorage.getItem(customerSentKey) === "api" || customerViaApiFromFulfill;
      const millAlready = sessionStorage.getItem(millSentKey) === "api" || millViaApiFromFulfill;

      if (customerAlready) {
        setCustomerSent(true);
        setCustomerAutoViaApi(true);
      }
      if (millAlready) {
        setMillSent(true);
        setMillAutoViaApi(true);
      }
      if (customerAlready && millAlready) return;

      setSending(true);
      setSendAttempt(attempt);

      try {
        const res = await fetch("/api/orders/notify-both", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...notifyPayload,
            skipCustomer: customerAlready,
            skipMill: millAlready,
          }),
        });
        const data = await res.json();

        const customerOk = customerAlready || Boolean(data.customer?.sent && data.customer?.viaApi);
        const millOk = millAlready || Boolean(data.mill?.sent && data.mill?.viaApi);

        if (data.customer?.sent && data.customer?.viaApi) {
          setCustomerSent(true);
          setCustomerAutoViaApi(true);
          sessionStorage.setItem(customerSentKey, "api");
        }

        if (data.mill?.sent && data.mill?.viaApi) {
          setMillSent(true);
          setMillAutoViaApi(true);
          sessionStorage.setItem(millSentKey, "api");
        }

        if (customerOk && millOk) {
          setSending(false);
          return;
        }

        if (attempt < 2) {
          setTimeout(() => sendBothWhatsAppMessages(attempt + 1), 2000);
          return;
        }

        // No WhatsApp API configured — open WhatsApp chat with tracking message
        setSending(false);
        openWhatsAppFallback();
      } catch {
        if (attempt < 2) {
          setTimeout(() => sendBothWhatsAppMessages(attempt + 1), 2000);
        } else {
          setSending(false);
          openWhatsAppFallback();
        }
      }
    };

    const t2 = setTimeout(() => sendBothWhatsAppMessages(1), 500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [
    customerWaUrl,
    millWaUrl,
    phone,
    customerViaApiFromFulfill,
    millViaApiFromFulfill,
    orderId,
    notifyPayload,
  ]);

  return (
    <div className="mx-auto max-w-lg px-4 py-12 sm:py-16">
      <div className="text-center">
        <div className="order-success-pop mx-auto flex h-16 w-16 items-center justify-center rounded-full border-4 border-[#2F6B3A] bg-[#E8F5EE]">
          <CheckCircle className="h-9 w-9 text-[#2F6B3A]" />
        </div>
        <h1 className="mt-6 text-2xl font-bold text-[#2F6B3A]" style={{ fontFamily: "var(--font-yeseva)" }}>
          Order confirmed
        </h1>
        <p className="mt-2 text-sm text-stone-600">
          Thank you — WhatsApp confirmation includes your Tracking ID.
        </p>
        <p className="mt-3 inline-block rounded bg-[#E8F5EE] px-4 py-2 text-lg font-extrabold tracking-wide text-[#2F6B3A]">
          Order #{orderId}
        </p>
        <p className="mt-2 text-sm font-semibold text-stone-700">
          Tracking ID: <span className="font-mono text-[#2F6B3A]">{awb}</span>
        </p>
      </div>

      <div className="mt-6 rounded-xl border border-[#2F6B3A]/25 bg-[#E8F5EE] p-4 text-left text-sm">
        <p className="flex items-center gap-2 font-bold text-[#2F6B3A]">
          <Package className="h-4 w-4" /> Track your order
        </p>
        <p className="mt-1 text-stone-600">
          Use Tracking ID <strong>{awb}</strong> anytime.
        </p>
        <Link
          href={trackPageUrl}
          className="mt-3 inline-flex rounded-full bg-[#2F6B3A] px-4 py-2 text-xs font-bold text-white"
        >
          Open tracking page →
        </Link>
      </div>

      {showCustomerCard && phone && (
        <div className="wa-notify-slide mt-6 overflow-hidden rounded-2xl border border-[#25d366]/30 bg-gradient-to-br from-[#f0fff4] to-white shadow-lg">
          <div className="flex items-center gap-2 border-b border-[#25d366]/20 bg-[#25d366]/10 px-4 py-2">
            <MessageCircle className="h-4 w-4 text-[#25d366]" />
            <p className="text-xs font-bold text-[#128C7E]">
              {sending && !customerAutoViaApi
                ? "Preparing WhatsApp confirmation…"
                : customerAutoViaApi
                  ? "Confirmation auto-sent to your WhatsApp"
                  : waOpened
                    ? "WhatsApp opened — tap Send"
                    : "Customer WhatsApp confirmation"}
            </p>
            {customerSent && (
              <span className="ml-auto rounded-full bg-[#25d366] px-2 py-0.5 text-[10px] font-bold text-white">
                Ready ✓
              </span>
            )}
          </div>
          <div className="flex gap-4 p-4">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl ring-2 ring-[#25d366]/40">
              <Image src={productImageSrc} alt="" fill className="object-cover" sizes="64px" />
            </div>
            <div className="min-w-0 flex-1 text-left">
              <p className="text-xs font-bold text-stone-800">{MILL.fullName}</p>
              <p className="mt-1 text-sm font-semibold text-[#2F6B3A]">Order + Tracking ID ready</p>
              <p className="mt-1 text-xs text-stone-500">
                WhatsApp → <strong>+91 {phone}</strong>
              </p>
              <p className="mt-1 font-mono text-xs text-stone-700">#{orderId}</p>
            </div>
          </div>
          <div className="mx-4 mb-4 rounded-lg bg-[#dcf8c6] px-3 py-2.5">
            <WhatsAppTextPreview text={customerPreview} />
          </div>
        </div>
      )}

      {showMillCard && (
        <div
          className="wa-notify-slide mt-4 overflow-hidden rounded-2xl border border-[#D4A017]/30 bg-gradient-to-br from-[#FAF6EB] to-white shadow-lg"
          style={{ animationDelay: "0.15s" }}
        >
          <div className="flex items-center gap-2 border-b border-[#D4A017]/20 bg-[#D4A017]/10 px-4 py-2">
            <Bell className="h-4 w-4 text-[#D4A017]" />
            <p className="text-xs font-bold text-[#D4A017]">
              {millAutoViaApi ? "Auto-sent to mill desk" : "Mill desk alert"}
            </p>
            {millSent && (
              <span className="ml-auto rounded-full bg-[#D4A017] px-2 py-0.5 text-[10px] font-bold text-white">
                Alert ✓
              </span>
            )}
          </div>
          <div className="mx-4 my-4 rounded-lg bg-[#F5E9C0] px-3 py-2.5">
            <WhatsAppTextPreview text={millPreview} />
          </div>
        </div>
      )}

      <div className="mt-6 rounded-lg border border-stone-200 bg-white p-5 text-left text-sm">
        <div className="flex justify-between">
          <span className="text-stone-500">Amount</span>
          <span className="font-bold">{formatINR(total)}</span>
        </div>
        <div className="mt-2 flex justify-between">
          <span className="text-stone-500">Payment</span>
          <span className="font-bold text-[#2F6B3A]">
            {isDemo ? "UPI / pending mill verify" : "Paid online ✓"}
          </span>
        </div>
        {paymentId && (
          <div className="mt-2 flex justify-between gap-2">
            <span className="shrink-0 text-stone-500">Payment ref</span>
            <span className="break-all font-mono text-[10px]">{paymentId}</span>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3">
        {sending && (
          <p className="rounded-lg border border-stone-200 bg-white py-2.5 text-center text-xs text-stone-600">
            Sending WhatsApp… (attempt {sendAttempt}/2)
          </p>
        )}
        {waOpened && !customerAutoViaApi && (
          <p className="rounded-lg border border-[#25d366]/30 bg-[#f0fff4] py-2.5 text-center text-xs font-semibold text-[#128C7E]">
            WhatsApp opened with Tracking ID — tap <strong>Send</strong> to confirm.
          </p>
        )}
        {!sending && phone && (
          <a
            href={customerWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded border border-[#25d366] bg-white py-2.5 text-sm font-semibold text-[#128C7E]"
          >
            Resend confirmation to +91 {phone}
          </a>
        )}
        {!sending && (
          <a
            href={millWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded border border-[#D4A017] bg-white py-2.5 text-sm font-semibold text-[#D4A017]"
          >
            Resend mill alert to {MILL.millAlertDisplay}
          </a>
        )}
        <Link
          href={trackPageUrl}
          className="rounded bg-[#2F6B3A] py-3 text-center text-sm font-bold text-white"
        >
          Track order {orderId}
        </Link>
        <Link href="/products" className="rounded bg-[#D4A017] py-3 text-center text-sm font-bold text-[#14261C]">
          Continue shopping
        </Link>
        <Link href="/" className="rounded border border-stone-200 py-2.5 text-center text-sm font-semibold text-stone-700">
          Back to home
        </Link>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-stone-500">Loading...</div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}
