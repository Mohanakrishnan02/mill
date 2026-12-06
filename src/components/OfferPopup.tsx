"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { DELIVERY } from "@/lib/mill-config";
import { useLanguage } from "@/context/LanguageContext";

const SHOW_DELAY_MS = 2200;
const STORAGE_KEY = "krm_offer_seen_v2";

/** One clean welcome — not a carousel of marketing noise */
export function OfferPopup() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { isTa } = useLanguage();

  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (!isHome) {
      setVisible(false);
      return;
    }
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
    } catch {
      /* ignore */
    }
    const t = setTimeout(() => setVisible(true), SHOW_DELAY_MS);
    return () => clearTimeout(t);
  }, [isHome, pathname]);

  const dismiss = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
    setClosing(true);
    setTimeout(() => {
      setVisible(false);
      setClosing(false);
    }, 280);
  };

  if (!isHome || !visible) return null;

  return (
    <div
      className={`offer-overlay fixed inset-0 z-[9990] flex items-end justify-center p-4 sm:items-center ${
        closing ? "offer-overlay-out" : "offer-overlay-in"
      }`}
      onClick={dismiss}
      role="dialog"
      aria-modal="true"
      aria-label={isTa ? "வரவேற்பு" : "Welcome"}
    >
      <div
        className={`offer-modal relative w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-2xl ${
          closing ? "offer-modal-out" : "offer-modal-in"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={dismiss}
          className="absolute right-3 top-3 z-10 rounded-full bg-black/10 p-1.5 hover:bg-black/15"
          aria-label="Close"
        >
          <X className="h-4 w-4 text-[#14261C]" />
        </button>

        <div className="bg-[#2F6B3A] px-5 pb-5 pt-6 text-white">
          <p
            className="text-xs font-bold uppercase tracking-wider text-[#E8C547]"
            style={isTa ? { fontFamily: "var(--font-tamil)", textTransform: "none" } : undefined}
          >
            {isTa ? "கண்ணன் ரைஸ் மில்" : "Kannan Rice Mill"}
          </p>
          <h2
            className="mt-2 text-xl font-bold leading-snug"
            style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
          >
            {isTa
              ? `வெள்ளலூரிலிருந்து ${DELIVERY.freeKm} கி.மீ. வரை இலவச டெலிவரி`
              : `Free delivery within ${DELIVERY.freeKm} km of Vellalur`}
          </h2>
          <p
            className="mt-2 text-sm text-white/75"
            style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            {isTa
              ? `${DELIVERY.discountPercent}% ஆன்லைன் தள்ளுபடி · வெளியூர்/வெளிநாட்டு அனுப்புதல் உதவி`
              : `${DELIVERY.discountPercent}% online discount · Help sending rice across India & abroad`}
          </p>
        </div>

        <div className="space-y-2 px-4 py-4">
          <Link
            href="/#brands"
            onClick={dismiss}
            className="block w-full rounded-xl bg-[#D4A017] py-3 text-center text-sm font-extrabold text-[#14261C]"
            style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            {isTa ? "அரிசி பார்க்க" : "Shop rice"}
          </Link>
          <button
            onClick={dismiss}
            className="w-full py-2 text-xs text-stone-400 hover:text-stone-600"
            style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            {isTa ? "பிறகு பார்க்கலாம்" : "Maybe later"}
          </button>
        </div>
      </div>
    </div>
  );
}
