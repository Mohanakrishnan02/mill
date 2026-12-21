"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { CreditCard, CheckCircle2, Loader2, Smartphone } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { PriceSummary } from "@/components/PriceSummary";
import { loadRazorpayScript } from "@/lib/razorpay-client";
import { formatINR } from "@/lib/format";
import { MILL, DELIVERY } from "@/lib/mill-config";
import { buildUpiPayUrl, buildUpiQrImageUrl, buildUpiAppUrl } from "@/lib/payment";
import { distanceFromMill } from "@/lib/shipping";
import { reverseGeocodePincode } from "@/lib/geocode";
import { GoogleAddressInput } from "@/components/GoogleAddressInput";
import { saveOrderForWhatsApp } from "@/lib/whatsapp-order";
import { generateOrderId } from "@/lib/order-id";
import { ShippingAddress } from "@/types";
import { OtpEntryModal, OtpSuccessModal } from "@/components/OtpModals";
import { sendFirebasePhoneOtp, verifyFirebasePhoneOtp } from "@/lib/firebase-phone-otp";
import type { RazorpaySuccessResponse } from "@/types/razorpay";
import type { PaymentMode } from "@/lib/firestore-orders";

type OtpChannel = "sms" | "firebase" | null;

type NominatimResult = { display_name: string; lat: string; lon: string };
type PayMode = "razorpay" | "upi" | "free";

const emptyAddress: ShippingAddress = {
  fullName: "",
  phone: "",
  email: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "Tamil Nadu",
  pincode: "",
};

export default function CheckoutPage() {
  const router = useRouter();
  const { items, summary, clearCart, isHydrated, setDeliveryDistanceKm, deliveryDistanceKm } = useCart();
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState<ShippingAddress>(emptyAddress);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpChannel, setOtpChannel] = useState<OtpChannel>(null);
  const [otpSending, setOtpSending] = useState(false);
  const [otpVerifying, setOtpVerifying] = useState(false);
  const [otpHint, setOtpHint] = useState("");
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [showVerifiedModal, setShowVerifiedModal] = useState(false);
  const [addrSuggestions, setAddrSuggestions] = useState<NominatimResult[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const addrTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [payMode, setPayMode] = useState<PayMode>("free");
  const [upiAvailable, setUpiAvailable] = useState(false);
  const [razorpayAvailable, setRazorpayAvailable] = useState(false);
  const [millUpiId, setMillUpiId] = useState("");
  const [millUpiName, setMillUpiName] = useState("Kannan Rice Mill");
  const [upiPayUrl, setUpiPayUrl] = useState<string | null>(null);
  const [pendingOrderId, setPendingOrderId] = useState("");
  const [payerUpiId, setPayerUpiId] = useState("");

  useEffect(() => {
    fetch("/api/payment/status")
      .then((r) => r.json())
      .then((data) => {
        setRazorpayAvailable(Boolean(data.razorpay));
        setUpiAvailable(Boolean(data.upi));
        if (data.upiId) setMillUpiId(String(data.upiId));
        if (data.upiName) setMillUpiName(String(data.upiName));
        setPayMode((data.mode as PayMode) || "free");
      })
      .catch(() => {
        setPayMode("free");
      });
  }, []);

  const updateField = (field: keyof ShippingAddress, value: string) => {
    setAddress((prev) => ({ ...prev, [field]: value }));
    if (field === "phone") {
      setOtpVerified(false);
      setOtpSent(false);
      setOtpChannel(null);
      setOtpHint("");
    }
  };

  const applyDistance = useCallback(
    (lat: number, lng: number) => {
      const d = distanceFromMill(lat, lng);
      setDeliveryDistanceKm(d);
    },
    [setDeliveryDistanceKm]
  );

  useEffect(() => {
    return () => setDeliveryDistanceKm(null);
  }, [setDeliveryDistanceKm]);

  const searchAddress = (q: string) => {
    if (addrTimer.current) clearTimeout(addrTimer.current);
    if (q.length < 4) {
      setAddrSuggestions([]);
      return;
    }
    addrTimer.current = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q + ", Tamil Nadu, India")}&format=json&limit=6`
        );
        const data: NominatimResult[] = await res.json();
        setAddrSuggestions(data);
        setShowSuggestions(true);
      } catch {
        setAddrSuggestions([]);
      }
    }, 450);
  };

  const pickSuggestion = async (s: NominatimResult) => {
    updateField("addressLine1", s.display_name.split(",").slice(0, 3).join(", ").trim());
    const lat = parseFloat(s.lat);
    const lng = parseFloat(s.lon);
    applyDistance(lat, lng);

    const geo = await reverseGeocodePincode(lat, lng);
    if (geo.pincode) updateField("pincode", geo.pincode);
    if (geo.city) updateField("city", geo.city);
    if (geo.state) updateField("state", geo.state);

    setShowSuggestions(false);
  };

  const handleGooglePlace = async (place: {
    addressLine1: string;
    city: string;
    state: string;
    pincode: string;
    lat: number;
    lng: number;
  }) => {
    updateField("addressLine1", place.addressLine1);
    if (place.city) updateField("city", place.city);
    if (place.state) updateField("state", place.state);
    if (place.pincode) updateField("pincode", place.pincode);
    applyDistance(place.lat, place.lng);
    setShowSuggestions(false);
  };

  const googleMapsKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const upiIdValid = /^[a-zA-Z0-9._-]{2,100}@[a-zA-Z]{2,}$/i.test(payerUpiId.trim());

  const sendOtp = async () => {
    if (!/^\d{10}$/.test(address.phone)) {
      alert("Enter valid 10-digit mobile number.");
      return;
    }
    setOtpSending(true);
    setError("");
    setOtpHint("");
    try {
      // 1) Free WhatsApp OTP via Green API (mill WA linked) or optional SMS
      const res = await fetch("/api/otp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: address.phone }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setOtpChannel("sms");
        setOtpSent(true);
        setOtpHint(
          data.channel === "whatsapp"
            ? "Free OTP sent on WhatsApp · valid 5 minutes"
            : `OTP sent by SMS · valid 5 minutes`
        );
        setShowOtpModal(true);
        return;
      }

      // 2) Firebase Phone Auth fallback (needs Blaze for live SMS; test numbers on Spark)
      if (data.firebaseFallback || data.code === "USE_FIREBASE_PHONE" || !res.ok) {
        const fb = await sendFirebasePhoneOtp(address.phone);
        if (fb.ok) {
          setOtpChannel("firebase");
          setOtpSent(true);
          setOtpHint("Free OTP sent by SMS (Firebase) · check your phone");
          setShowOtpModal(true);
          return;
        }
        setError(
          fb.error ||
            data.error ||
            "Could not send OTP. Link mill WhatsApp in Green API (QR) or enable Firebase Phone Auth."
        );
        return;
      }

      setError(
        data.error ||
          "Could not send OTP. Link mill WhatsApp in Green API (QR) or enable Firebase Phone Auth."
      );
    } catch {
      setError("Failed to send OTP. Check your connection and try again.");
    } finally {
      setOtpSending(false);
    }
  };

  const handleOtpSubmit = async (otp: string): Promise<boolean> => {
    setOtpVerifying(true);
    try {
      if (otpChannel === "firebase") {
        const result = await verifyFirebasePhoneOtp(otp);
        if (!result.ok) return false;
        setOtpVerified(true);
        setShowOtpModal(false);
        setShowVerifiedModal(true);
        return true;
      }

      const res = await fetch("/api/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: address.phone, otp }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) return false;
      setOtpVerified(true);
      setShowOtpModal(false);
      setShowVerifiedModal(true);
      return true;
    } catch {
      return false;
    } finally {
      setOtpVerifying(false);
    }
  };

  const validateStep1 = () => {
    if (!address.fullName.trim()) {
      alert("Enter your name.");
      return false;
    }
    if (!/^\d{10}$/.test(address.phone)) {
      alert("Enter valid 10-digit mobile.");
      return false;
    }
    if (!otpVerified) {
      alert("Please verify your mobile with OTP.");
      return false;
    }
    if (!address.addressLine1.trim()) {
      alert("Enter delivery address.");
      return false;
    }
    if (!address.city.trim()) {
      alert("Enter city.");
      return false;
    }
    if (!/^\d{6}$/.test(address.pincode)) {
      alert("Enter valid 6-digit pincode.");
      return false;
    }
    if (summary.isOutstation && summary.totalKg < DELIVERY.minKgBeyondMaxKm) {
      alert(`Beyond ${DELIVERY.maxKm} km requires minimum ${DELIVERY.minKgBeyondMaxKm} kg. You have ${summary.totalKg} kg.`);
      return false;
    }
    return true;
  };

  const canContinueStep1 =
    address.fullName.trim().length > 0 &&
    /^\d{10}$/.test(address.phone) &&
    otpVerified &&
    address.addressLine1.trim().length > 0 &&
    address.city.trim().length > 0 &&
    /^\d{6}$/.test(address.pincode) &&
    !(summary.isOutstation && summary.totalKg < DELIVERY.minKgBeyondMaxKm);

  const mapPaymentMode = (): PaymentMode => {
    if (payMode === "upi") return "upi";
    if (payMode === "razorpay") return "razorpay";
    return "cash_on_confirm";
  };

  const persistOrderToFirestore = async (
    orderId: string,
    paymentId?: string
  ): Promise<{ orderId: string; saved: boolean }> => {
    try {
      const res = await fetch("/api/orders/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId,
          address,
          items,
          subtotal: summary.subtotal,
          discount: summary.discount,
          deliveryFee: summary.delivery,
          total: summary.total,
          totalKg: summary.totalKg,
          distanceKm: deliveryDistanceKm,
          paymentMode: mapPaymentMode(),
          paymentId,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Order save failed");
      return { orderId: data.orderId || orderId, saved: Boolean(data.saved) };
    } catch (err) {
      console.error(err);
      return { orderId, saved: false };
    }
  };

  const finalizeOrder = async (
    orderId: string,
    paymentId?: string,
    isDemoOrder = false,
  ): Promise<{
    trackingUrl?: string;
    awb?: string;
    deliveryMessage?: string;
    customerConfirmSent?: boolean;
    customerConfirmViaApi?: boolean;
    millAlertSent?: boolean;
    millAlertViaApi?: boolean;
  }> => {
    try {
      const res = await fetch("/api/orders/fulfill", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId,
          address,
          items,
          totalKg: summary.totalKg,
          total: summary.total,
          paymentId,
          deliveryDistanceKm,
          isDemo: isDemoOrder,
        }),
      });
      const data = await res.json();
      return {
        trackingUrl: data.trackingUrl,
        awb: data.awb || orderId,
        deliveryMessage: data.message,
        customerConfirmSent: data.customerConfirmSent,
        customerConfirmViaApi: data.customerConfirmViaApi,
        millAlertSent: data.millAlertSent,
        millAlertViaApi: data.millAlertViaApi,
      };
    } catch {
      return { deliveryMessage: "Order placed — delivery will be arranged shortly.", awb: orderId };
    }
  };

  const completeOrder = async (
    orderId: string,
    paymentId?: string,
    isDemoOrder = false
  ) => {
    const persisted = await persistOrderToFirestore(orderId, paymentId);
    if (!persisted.saved) {
      console.warn("Firestore order save skipped or failed — continuing fulfillment");
    }
    const fulfillment = await finalizeOrder(persisted.orderId, paymentId, isDemoOrder);
    const trackingId = fulfillment.awb || persisted.orderId;
    saveOrderForWhatsApp({
      orderId: persisted.orderId,
      total: summary.total,
      phone: address.phone,
      paymentId,
      isDemo: isDemoOrder,
      address,
      items,
      trackingId,
      trackingUrl: fulfillment.trackingUrl,
    });
    clearCart();
    setDeliveryDistanceKm(null);
    const params = new URLSearchParams({
      total: String(summary.total),
      orderId: persisted.orderId,
      phone: address.phone,
    });
    if (paymentId) params.set("paymentId", paymentId);
    if (isDemoOrder) params.set("demo", "1");
    if (trackingId) params.set("awb", trackingId);
    if (fulfillment.trackingUrl) params.set("tracking", fulfillment.trackingUrl);
    if (fulfillment.customerConfirmViaApi) params.set("customerViaApi", "1");
    if (fulfillment.millAlertViaApi) params.set("millViaApi", "1");
    router.push(`/order-success?${params.toString()}`);
  };

  const handleFreeConfirm = async () => {
    if (items.length === 0) return;
    setLoading(true);
    setError("");
    try {
      const orderId = pendingOrderId || generateOrderId();
      const paymentRef =
        payMode === "upi" && upiIdValid ? `UPI-${payerUpiId.trim()}` : `FREE-${orderId}`;
      await completeOrder(orderId, paymentRef, true);
    } catch {
      setError("Could not place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const startUpiPayment = () => {
    const orderId = generateOrderId();
    const url = buildUpiPayUrl({
      amount: summary.total,
      orderId,
      note: `Rice order ${orderId}`,
    });
    if (!url) {
      setError("UPI ID not configured. Use free checkout or add NEXT_PUBLIC_UPI_ID.");
      return;
    }
    setPendingOrderId(orderId);
    setUpiPayUrl(url);
    // Open UPI app on mobile
    window.location.href = url;
  };

  const openSpecificUpiApp = (app: "gpay" | "phonepe" | "paytm" | "bhim") => {
    if (!upiPayUrl) {
      startUpiPayment();
      return;
    }
    window.location.href = buildUpiAppUrl(upiPayUrl, app);
  };

  const requestViaEnteredUpi = () => {
    if (!upiIdValid) {
      setError("Enter a valid UPI ID (example: name@okicici)");
      return;
    }
    // Generic website collect requests to arbitrary UPI IDs are deprecated by NPCI.
    // We store the entered UPI ID as payer reference and open UPI intent with billed amount.
    startUpiPayment();
  };

  const handlePay = async () => {
    if (items.length === 0) return;
    setError("");

    if (payMode === "free") {
      await handleFreeConfirm();
      return;
    }

    if (payMode === "upi") {
      startUpiPayment();
      return;
    }

    setLoading(true);
    try {
      const loaded = await loadRazorpayScript();
      if (!loaded) {
        setError("Failed to load payment gateway. Try Free Checkout below.");
        return;
      }

      const res = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: summary.total * 100 }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not initiate payment");
        return;
      }

      if (data.mode === "free") {
        await completeOrder(generateOrderId(), undefined, true);
        return;
      }

      const orderId = generateOrderId();

      const options = {
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: MILL.fullName,
        description: `Rice Order — Vellalur`,
        order_id: data.orderId,
        prefill: {
          name: address.fullName,
          email: address.email || "",
          contact: address.phone,
          method: "upi",
        },
        notes: {
          orderId,
          address: [address.addressLine1, address.addressLine2, address.city, address.pincode].filter(Boolean).join(", "),
        },
        theme: { color: "#D4A017" },
        // Put UPI first so GPay / PhonePe appear at the top of Checkout
        config: {
          display: {
            blocks: {
              upi_block: {
                name: "Pay using UPI (GPay / PhonePe / Paytm)",
                instruments: [
                  {
                    method: "upi",
                    flows: ["collect", "intent", "qr"],
                  },
                ],
              },
            },
            sequence: ["block.upi_block"],
            preferences: {
              show_default_blocks: true,
            },
          },
        },
        handler: async (response: RazorpaySuccessResponse) => {
          const verifyRes = await fetch("/api/payment/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
          });
          const verifyData = await verifyRes.json();
          if (verifyRes.ok && verifyData.success) {
            await completeOrder(orderId, response.razorpay_payment_id, false);
          } else {
            setError("Payment verification failed. Call " + MILL.phone + " if amount was deducted.");
          }
        },
        modal: { ondismiss: () => setLoading(false) },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", (r: unknown) => {
        const err = r as { error?: { description?: string } };
        setError("Payment failed: " + (err.error?.description || "Unknown error"));
      });
      rzp.open();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoConfirm = async () => {
    await handleFreeConfirm();
  };

  if (!isHydrated) {
    return <div className="flex min-h-[50vh] items-center justify-center text-stone-500">Loading...</div>;
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <p className="text-lg text-stone-600">Your cart is empty</p>
        <Link href="/products" className="mt-4 inline-block rounded bg-[#D4A017] px-6 py-2.5 text-sm font-bold text-[#14261C]">
          Shop Rice Varieties
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-bold text-[#3D3428]" style={{ fontFamily: "var(--font-yeseva)" }}>
        Checkout
      </h1>
      <p className="mt-1 text-sm text-stone-500">Online payment only — No COD</p>

      {/* Step indicator */}
      <div className="mt-6 flex items-center gap-2 text-xs font-semibold">
        {[1, 2, 3].map((n) => (
          <div key={n} className="flex items-center gap-2">
            <span className={`flex h-6 w-6 items-center justify-center rounded-full ${step >= n ? "bg-[#2F6B3A] text-white" : "bg-stone-200 text-stone-500"}`}>
              {step > n ? "✓" : n}
            </span>
            <span className={step >= n ? "text-[#2F6B3A]" : "text-stone-400"}>
              {n === 1 ? "Address" : n === 2 ? "Payment" : "Confirm"}
            </span>
            {n < 3 && <div className={`h-0.5 w-8 ${step > n ? "bg-[#2F6B3A]" : "bg-stone-200"}`} />}
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {step === 1 && (
            <section className="rounded-lg border border-stone-200 bg-white p-5">
              <h2 className="font-bold text-stone-900">Delivery Address & Verification</h2>
              <p className="mt-2 rounded border border-[#2F6B3A]/20 bg-[#E8F5EE] px-3 py-2 text-xs text-[#1E4D2B]">
                🚚 Local ≤ {DELIVERY.maxKm} km from Vellalur · India outstation via logistics · WhatsApp us
                to send gift packs to family in Dubai, Singapore & worldwide.
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <input
                  placeholder="First Name *"
                  value={address.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  className="rounded border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#2F6B3A] sm:col-span-2"
                />
                <div className="sm:col-span-2">
                  <div className="flex gap-2">
                    <input
                      placeholder="Mobile (10 digits) *"
                      value={address.phone}
                      readOnly={otpVerified}
                      onChange={(e) => updateField("phone", e.target.value.replace(/\D/g, "").slice(0, 10))}
                      className="flex-1 rounded border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#2F6B3A]"
                    />
                    <button
                      type="button"
                      onClick={() => void sendOtp()}
                      disabled={address.phone.length !== 10 || otpVerified || otpSending}
                      className="inline-flex min-w-[7.5rem] items-center justify-center gap-1.5 rounded bg-[#2F6B3A] px-4 py-2 text-xs font-bold text-white disabled:bg-stone-300"
                    >
                      {otpSending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                      {otpSending ? "Sending…" : otpSent ? "Resend OTP" : "Send OTP"}
                    </button>
                  </div>
                  {error && step === 1 && (
                    <p className="mt-2 rounded bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>
                  )}
                  {otpVerified && (
                    <p className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#2F6B3A]/20 bg-[#E8F5EE] px-3 py-1 text-xs font-semibold text-[#2F6B3A]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Verified · +91 {address.phone}
                    </p>
                  )}
                </div>
                <input
                  placeholder="Email (optional)"
                  type="email"
                  value={address.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  className="rounded border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#2F6B3A] sm:col-span-2"
                />
                <div className="relative sm:col-span-2">
                  {googleMapsKey ? (
                    <>
                      <GoogleAddressInput
                        placeholder="Search address on Google Maps *"
                        value={address.addressLine1}
                        onChange={(v) => updateField("addressLine1", v)}
                        onPlaceSelect={handleGooglePlace}
                        className="w-full rounded border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#2F6B3A]"
                      />
                      <p className="mt-1 text-[10px] text-stone-400">
                        Select from Google Maps — pincode fills automatically
                      </p>
                    </>
                  ) : (
                    <>
                      <input
                        placeholder="Delivery address * (type for suggestions)"
                        value={address.addressLine1}
                        onChange={(e) => {
                          updateField("addressLine1", e.target.value);
                          searchAddress(e.target.value);
                        }}
                        onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                        className="w-full rounded border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#2F6B3A]"
                      />
                      {showSuggestions && addrSuggestions.length > 0 && (
                        <div className="absolute left-0 right-0 top-full z-10 mt-1 max-h-40 overflow-y-auto rounded border border-stone-200 bg-white shadow-lg">
                          {addrSuggestions.map((s, i) => (
                            <button
                              key={i}
                              type="button"
                              className="block w-full border-b border-stone-100 px-3 py-2 text-left text-xs hover:bg-[#F5E9C0] last:border-0"
                              onMouseDown={() => pickSuggestion(s)}
                            >
                              {s.display_name.split(",").slice(0, 4).join(", ")}
                            </button>
                          ))}
                        </div>
                      )}
                      <p className="mt-1 text-[10px] text-stone-400">
                        Pick a suggestion — pincode auto-fills from location
                      </p>
                    </>
                  )}
                </div>
                <input
                  placeholder="Landmark (optional)"
                  value={address.addressLine2}
                  onChange={(e) => updateField("addressLine2", e.target.value)}
                  className="rounded border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#2F6B3A] sm:col-span-2"
                />
                <input
                  placeholder="City *"
                  value={address.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  className="rounded border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#2F6B3A]"
                />
                <input
                  placeholder="Pincode *"
                  value={address.pincode}
                  onChange={(e) => updateField("pincode", e.target.value.replace(/\D/g, "").slice(0, 6))}
                  className="rounded border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#2F6B3A]"
                />
              </div>
              {deliveryDistanceKm !== null && (
                <div className="mt-4 rounded border border-stone-200 bg-[#FAF6EB] p-3 text-xs">
                  <div className="flex justify-between"><span>📍 Distance from mill</span><span>{deliveryDistanceKm.toFixed(1)} km</span></div>
                  <div className="mt-1 flex justify-between"><span>🚚 Delivery</span><span>{summary.delivery === 0 ? (summary.isOutstation ? "Contact us" : "FREE") : formatINR(summary.delivery)}</span></div>
                </div>
              )}
              {summary.isOutstation && (
                <p className="mt-3 rounded border border-[#D4A017]/40 bg-[#F5E9C0] px-2 py-1.5 text-xs text-[#1E4D2B]">
                  🌍 Beyond {DELIVERY.maxKm} km: we arrange courier / overseas send. Minimum{" "}
                  {DELIVERY.minKgBeyondMaxKm} kg recommended for long-distance. You have{" "}
                  {summary.totalKg} kg — WhatsApp us for packing help.
                </p>
              )}
              <div className="mt-4 flex gap-2">
                <Link href="/cart" className="flex-1 rounded border border-stone-200 py-2.5 text-center text-sm font-bold text-stone-600">
                  ← Back to Cart
                </Link>
                <button
                  type="button"
                  disabled={!canContinueStep1}
                  onClick={() => validateStep1() && setStep(2)}
                  className="flex-[2] rounded bg-[#2F6B3A] py-2.5 text-sm font-bold text-white disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-500"
                >
                  Continue →
                </button>
              </div>
              {!canContinueStep1 && (
                <p className="mt-2 text-center text-[11px] text-stone-500">
                  Fill name, verify mobile OTP, address, city &amp; pincode to continue
                </p>
              )}
            </section>
          )}

          {step === 2 && (
            <section className="rounded-lg border border-stone-200 bg-white p-5">
              <h2 className="font-bold text-stone-900">Payment Method</h2>
              <p className="mt-2 rounded border border-[#D4A017]/30 bg-[#F5E9C0] px-3 py-2 text-xs text-[#1E4D2B]">
                <strong>No Cash on Delivery.</strong> Choose a free online option below.
              </p>

              <div className="mt-4 space-y-3">
                {upiAvailable && (
                  <button
                    type="button"
                    onClick={() => setPayMode("upi")}
                    className={`flex w-full cursor-pointer items-start gap-3 rounded-lg border p-4 text-left ${
                      payMode === "upi"
                        ? "border-[#2F6B3A] bg-[#E8F5EE]"
                        : "border-stone-200 hover:border-[#2F6B3A]/40"
                    }`}
                  >
                    <input type="radio" checked={payMode === "upi"} readOnly className="mt-1" />
                    <div>
                      <div className="flex items-center gap-2 font-semibold">
                        <Smartphone className="h-4 w-4 text-[#2F6B3A]" />
                        Free UPI (GPay / PhonePe / Paytm) — Recommended
                      </div>
                      <p className="mt-1 text-xs text-stone-500">
                        Pay to <strong>{millUpiId || "mill UPI"}</strong>
                        {millUpiName ? ` (${millUpiName})` : ""} — scan QR or open UPI app, then tap I&apos;ve paid.
                      </p>
                    </div>
                  </button>
                )}

                {!razorpayAvailable && (
                  <button
                    type="button"
                    onClick={() => setPayMode("free")}
                    className={`flex w-full cursor-pointer items-start gap-3 rounded-lg border p-4 text-left ${
                      payMode === "free"
                        ? "border-[#2F6B3A] bg-[#E8F5EE]"
                        : "border-stone-200 hover:border-[#2F6B3A]/40"
                    }`}
                  >
                    <input type="radio" checked={payMode === "free"} readOnly className="mt-1" />
                    <div>
                      <div className="font-semibold text-stone-900">Free Checkout</div>
                      <p className="mt-1 text-xs text-stone-500">
                        Place order now — mill confirms payment on WhatsApp / call.
                      </p>
                    </div>
                  </button>
                )}

                {razorpayAvailable ? (
                  <button
                    type="button"
                    onClick={() => setPayMode("razorpay")}
                    className={`flex w-full cursor-pointer items-start gap-3 rounded-lg border p-4 text-left ${
                      payMode === "razorpay"
                        ? "border-[#2F6B3A] bg-[#E8F5EE]"
                        : "border-stone-200 hover:border-[#2F6B3A]/40"
                    }`}
                  >
                    <input type="radio" checked={payMode === "razorpay"} readOnly className="mt-1" />
                    <div>
                      <div className="flex items-center gap-2 font-semibold">
                        <CreditCard className="h-4 w-4" />
                        Cards / Net Banking (Razorpay Test)
                      </div>
                      <p className="mt-1 text-xs text-stone-500">
                        For testing cards now. Razorpay UPI not available until account activation.
                      </p>
                    </div>
                  </button>
                ) : (
                  <p className="rounded border border-dashed border-stone-300 bg-stone-50 px-3 py-2 text-[11px] text-stone-500">
                    Tip: Free Razorpay test account at{" "}
                    <a
                      href="https://dashboard.razorpay.com/signup"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#2F6B3A] underline"
                    >
                      dashboard.razorpay.com
                    </a>{" "}
                    — add <code className="rounded bg-white px-1">RAZORPAY_KEY_ID</code> +{" "}
                    <code className="rounded bg-white px-1">RAZORPAY_KEY_SECRET</code> on Vercel later.
                  </p>
                )}
              </div>

              <div className="mt-4 flex gap-2">
                <button onClick={() => setStep(1)} className="flex-1 rounded border border-stone-200 py-2.5 text-sm font-bold">
                  ← Back
                </button>
                <button onClick={() => setStep(3)} className="flex-[2] rounded bg-[#2F6B3A] py-2.5 text-sm font-bold text-white">
                  Review & Confirm →
                </button>
              </div>
            </section>
          )}

          {step === 3 && (
            <section className="rounded-lg border border-stone-200 bg-white p-5">
              <h2 className="font-bold text-stone-900">Review Order</h2>
              <ul className="mt-4 divide-y divide-stone-100 text-sm">
                {items.map((item) => (
                  <li key={`${item.productId}-${item.variantId}`} className="flex justify-between py-2">
                    <span>{item.name} ×{item.quantity} ({item.variantLabel})</span>
                    <span className="font-semibold">{formatINR(item.price * item.quantity)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 space-y-1 rounded bg-[#FAF6EB] p-3 text-xs">
                <p><strong>Deliver to:</strong> {[address.addressLine1, address.city, address.pincode].filter(Boolean).join(", ")}</p>
                <p><strong>Mobile:</strong> +91 {address.phone} ✅</p>
                <p>
                  <strong>Payment:</strong>{" "}
                  {payMode === "razorpay"
                    ? "Razorpay (UPI / Cards)"
                    : payMode === "upi"
                      ? "Free UPI"
                      : "Free checkout (confirm with mill)"}
                </p>
              </div>

              {upiPayUrl && payMode === "upi" && (
                <div className="mt-4 rounded-lg border border-[#2F6B3A]/25 bg-[#E8F5EE] p-4 text-center">
                  <p className="text-sm font-bold text-[#1E4D2B]">Scan / open UPI to pay {formatINR(summary.total)}</p>
                  <p className="mt-1 text-xs text-stone-600">Order {pendingOrderId}</p>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={buildUpiQrImageUrl(upiPayUrl)}
                    alt="UPI QR"
                    className="mx-auto mt-3 h-44 w-44 rounded-lg border border-white bg-white p-2 shadow-sm"
                  />
                  <a
                    href={upiPayUrl}
                    className="mt-3 inline-flex rounded bg-[#2F6B3A] px-4 py-2 text-xs font-bold text-white"
                  >
                    Open UPI App
                  </a>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                    <button type="button" onClick={() => openSpecificUpiApp("gpay")} className="rounded border border-stone-200 bg-white px-2 py-2 font-semibold">
                      GPay
                    </button>
                    <button type="button" onClick={() => openSpecificUpiApp("phonepe")} className="rounded border border-stone-200 bg-white px-2 py-2 font-semibold">
                      PhonePe
                    </button>
                    <button type="button" onClick={() => openSpecificUpiApp("paytm")} className="rounded border border-stone-200 bg-white px-2 py-2 font-semibold">
                      Paytm
                    </button>
                    <button type="button" onClick={() => openSpecificUpiApp("bhim")} className="rounded border border-stone-200 bg-white px-2 py-2 font-semibold">
                      BHIM
                    </button>
                  </div>
                  <div className="mt-3 rounded border border-stone-200 bg-white p-3 text-left">
                    <p className="text-[11px] font-semibold text-stone-700">Website flow: Enter customer UPI ID</p>
                    <input
                      value={payerUpiId}
                      onChange={(e) => setPayerUpiId(e.target.value.trim())}
                      placeholder="example@okicici"
                      className="mt-2 w-full rounded border border-stone-300 px-2 py-2 text-xs outline-none focus:border-[#2F6B3A]"
                    />
                    <button
                      type="button"
                      onClick={requestViaEnteredUpi}
                      className="mt-2 w-full rounded bg-[#2F6B3A] py-2 text-xs font-bold text-white disabled:bg-stone-300"
                      disabled={!upiIdValid}
                    >
                      Submit & send payment request
                    </button>
                    <p className="mt-1 text-[10px] text-stone-500">Entered UPI ID is saved as payer reference for this order.</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleFreeConfirm}
                    disabled={loading}
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded border-2 border-[#2F6B3A] bg-white py-2.5 text-sm font-bold text-[#2F6B3A] disabled:opacity-60"
                  >
                    {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                    I&apos;ve paid — Confirm Order
                  </button>
                </div>
              )}

              {error && <p className="mt-3 rounded bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
              <div className="mt-4 flex gap-2">
                <button onClick={() => setStep(2)} className="flex-1 rounded border border-stone-200 py-2.5 text-sm font-bold">
                  ← Back
                </button>
                {!(upiPayUrl && payMode === "upi") && (
                  <button
                    onClick={handlePay}
                    disabled={loading}
                    className="flex-[2] flex items-center justify-center gap-2 rounded bg-[#2F6B3A] py-2.5 text-sm font-bold text-white disabled:opacity-60"
                  >
                    {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                    {payMode === "free"
                      ? `Place Order ${formatINR(summary.total)} →`
                      : payMode === "upi"
                        ? `Pay ${formatINR(summary.total)} via UPI →`
                        : `Pay ${formatINR(summary.total)} Now →`}
                  </button>
                )}
              </div>
              {payMode !== "free" && (
                <button
                  type="button"
                  onClick={handleDemoConfirm}
                  className="mt-3 w-full rounded border border-dashed border-stone-300 py-2 text-xs text-stone-500 hover:bg-stone-50"
                >
                  Or use Free Checkout (confirm without card / UPI app)
                </button>
              )}
            </section>
          )}
        </div>

        <PriceSummary summary={summary} itemCount={items.reduce((s, i) => s + i.quantity, 0)} />
      </div>

      {/* Invisible reCAPTCHA host for Firebase Phone Auth fallback */}
      <div id="krm-recaptcha" className="hidden" aria-hidden />

      <OtpEntryModal
        open={showOtpModal}
        phone={address.phone}
        sending={otpSending}
        verifying={otpVerifying}
        hint={otpHint}
        onClose={() => setShowOtpModal(false)}
        onSubmit={handleOtpSubmit}
      />
      <OtpSuccessModal
        open={showVerifiedModal}
        phone={address.phone}
        onClose={() => setShowVerifiedModal(false)}
      />
    </div>
  );
}
