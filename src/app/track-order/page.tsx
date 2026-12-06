"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Package, Truck, ExternalLink, CheckCircle2, Circle, Loader2 } from "lucide-react";
import { EKART } from "@/lib/delivery-config";
import { MILL, DELIVERY } from "@/lib/mill-config";
import type { FirestoreOrder, OrderStatus } from "@/lib/firestore-orders";

const MILESTONES: { key: OrderStatus; label: string }[] = [
  { key: "pending_confirmation", label: "Placed" },
  { key: "placed", label: "Confirmed" },
  { key: "preparing", label: "Packing" },
  { key: "out_for_delivery", label: "Out for delivery" },
  { key: "delivered", label: "Delivered" },
];

function statusIndex(status: OrderStatus | string): number {
  const i = MILESTONES.findIndex((m) => m.key === status);
  return i >= 0 ? i : 0;
}

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState<FirestoreOrder | null>(null);

  const openEkartTrack = (trackingId: string) => {
    const id = trackingId.trim();
    if (!id) return;
    window.open(`${EKART.trackingBaseUrl}${encodeURIComponent(id)}`, "_blank", "noopener,noreferrer");
  };

  const lookupOrder = async (idOverride?: string) => {
    const orderId = (idOverride ?? query).trim();
    if (!orderId) {
      setError("Enter your KRM order ID / Tracking ID");
      return;
    }
    setLoading(true);
    setError("");
    setOrder(null);
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(orderId)}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Order not found");
        return;
      }
      setOrder(data.order as FirestoreOrder);
    } catch {
      setError("Could not load order. Try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fromUrl = searchParams.get("orderId") || searchParams.get("trackingId");
    if (fromUrl) {
      setQuery(fromUrl.toUpperCase());
      void lookupOrder(fromUrl);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const activeIdx = order ? statusIndex(order.status) : -1;

  return (
    <div className="mx-auto max-w-lg px-4 py-12 sm:px-6">
      <div className="text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#2F6B3A]/10">
          <Truck className="h-7 w-7 text-[#2F6B3A]" />
        </div>
        <h1
          className="mt-4 text-2xl font-bold text-[#3D3428]"
          style={{ fontFamily: "var(--font-yeseva)" }}
        >
          Track Your Order
        </h1>
        <p className="mt-2 text-sm text-stone-500">
          Enter your <strong>KRM</strong> order ID for live status from {MILL.village}. Outstation
          shipments also track on Ekart.
        </p>
      </div>

      <div className="mt-8 rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
        <label className="text-sm font-semibold text-stone-700">Order ID / AWB</label>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value.toUpperCase())}
          onKeyDown={(e) => e.key === "Enter" && lookupOrder()}
          placeholder="KRM-2603-10245"
          className="mt-2 w-full rounded-lg border border-stone-200 px-4 py-3 text-sm font-mono outline-none focus:border-[#2F6B3A]"
        />
        <button
          type="button"
          onClick={() => void lookupOrder()}
          disabled={loading}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#2F6B3A] py-3 text-sm font-bold text-white hover:bg-[#1E4D2B] disabled:opacity-60"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Package className="h-4 w-4" />}
          Track order
        </button>

        {error && (
          <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
            {error}
          </p>
        )}

        {order && (
          <div className="mt-6 space-y-4">
            <div className="rounded-lg border border-[#2F6B3A]/20 bg-[#FAF6EB] p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-[#2F6B3A]">
                Order {order.id}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#1E4D2B]">{order.customerName}</p>
              <p className="text-xs text-stone-500">
                {order.items?.length || 0} item(s) · ₹{order.total}
                {order.awbNumber ? ` · AWB ${order.awbNumber}` : ""}
              </p>
            </div>

            <ol className="space-y-3">
              {MILESTONES.map((m, i) => {
                const done = i <= activeIdx;
                return (
                  <li key={m.key} className="flex items-center gap-3">
                    {done ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2F6B3A]" />
                    ) : (
                      <Circle className="h-5 w-5 shrink-0 text-stone-300" />
                    )}
                    <span
                      className={`text-sm ${done ? "font-semibold text-[#1E4D2B]" : "text-stone-400"}`}
                    >
                      {m.label}
                    </span>
                  </li>
                );
              })}
            </ol>

            {order.awbNumber && order.awbNumber !== order.id && (
              <button
                type="button"
                onClick={() => openEkartTrack(order.awbNumber!)}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#2F6B3A] py-2.5 text-xs font-bold text-[#2F6B3A] hover:bg-[#E8F5EE]"
              >
                <ExternalLink className="h-4 w-4" />
                Track on Ekart — {order.awbNumber}
              </button>
            )}
          </div>
        )}

        <div className="mt-6 rounded-lg border border-dashed border-[#D4A017]/50 bg-[#F5E9C0] p-4">
          <p className="text-xs font-bold text-[#1E4D2B]">Tip</p>
          <p className="mt-1 text-xs text-[#3D3428]">
            Your confirmation WhatsApp includes the order ID (e.g.{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono">KRM-2603-#####</code>).
          </p>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-stone-400">
        Local orders ≤ {DELIVERY.maxKm} km are delivered directly from {MILL.name}, Vellalur.
        Tracking updates appear here after confirmation.
      </p>

      <div className="mt-6 text-center">
        <Link href="/" className="text-sm font-semibold text-[#2F6B3A] hover:underline">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-stone-500">Loading tracking…</div>}>
      <TrackOrderContent />
    </Suspense>
  );
}
