"use client";

import Link from "next/link";
import { Truck } from "lucide-react";
import { MILL, DELIVERY } from "@/lib/mill-config";
import { MillLogo } from "./MillLogo";
import { useLanguage } from "@/context/LanguageContext";
import { UI } from "@/lib/ui-copy";

export function Footer() {
  const { t, isTa } = useLanguage();

  return (
    <footer className="mt-auto bg-[#14261C] text-stone-400">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-3 sm:px-6">
        <div>
          <MillLogo variant="stacked" className="rounded-xl bg-[#FAF6EB] p-2 shadow-sm" />
          <p
            className="mt-3 text-sm leading-relaxed"
            style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            {isTa
              ? "வெள்ளலூர் கண்ணன் ரைஸ் மில் — கல் அரைப்பு அரிசி, வீட்டிற்கும் உறவினர்களுக்கும்."
              : "Kannan Rice Mill, Vellalur — stone-milled rice for home and family sends."}
          </p>
        </div>

        <div>
          <p className="font-semibold text-white" style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}>
            {t(UI.footer.quick)}
          </p>
          <ul className="mt-3 space-y-2 text-sm" style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}>
            <li>
              <Link href="/" className="hover:text-[#E8C547]">
                {t(UI.nav.home)}
              </Link>
            </li>
            <li>
              <Link href="/#brands" className="hover:text-[#E8C547]">
                {t(UI.nav.shop)}
              </Link>
            </li>
            <li>
              <Link href="/#story" className="hover:text-[#E8C547]">
                {t(UI.nav.story)}
              </Link>
            </li>
            <li>
              <Link href="/#contact" className="hover:text-[#E8C547]">
                {t(UI.nav.contact)}
              </Link>
            </li>
            <li>
              <Link
                href="/track-order"
                className="inline-flex items-center gap-1.5 font-semibold text-[#E8C547] hover:underline"
              >
                <Truck className="h-3.5 w-3.5" />
                {isTa ? "ஆர்டர் கண்காணி" : "Track order"}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-semibold text-white" style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}>
            {t(UI.footer.touch)}
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={`tel:${MILL.phone}`} className="font-semibold text-[#E8C547]">
                {MILL.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${MILL.email}`} className="hover:text-[#E8C547]">
                {MILL.email}
              </a>
            </li>
            <li className="text-stone-500">
              {MILL.address}, {MILL.city} – {MILL.pincode}
            </li>
            <li className="text-stone-500">
              {isTa
                ? `இலவச உள்ளூர் டெலிவரி ≤${DELIVERY.freeKm} கி.மீ · வெளியூர்/வெளிநாடு உதவி`
                : `Free local ≤${DELIVERY.freeKm} km · Outstation & overseas help`}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 py-4 text-center text-xs text-white/25">
        © {new Date().getFullYear()} {MILL.fullName}
      </div>
    </footer>
  );
}
