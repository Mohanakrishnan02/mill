"use client";

import { MILL } from "@/lib/mill-config";
import { UI } from "@/lib/ui-copy";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";

export function ContactSection() {
  const { t, isTa } = useLanguage();

  const lines = [
    {
      label: UI.contact.order,
      nameEn: "Order counter",
      nameTa: "ஆர்டர் கவுண்டர்",
      phone: MILL.phone,
      display: MILL.phoneDisplay,
    },
    {
      label: UI.contact.millDesk,
      nameEn: "Operations",
      nameTa: "ஆலை செயல்பாடு",
      phone: MILL.millAlertPhone,
      display: MILL.millAlertDisplay,
    },
  ];

  return (
    <section id="contact" className="scroll-mt-24 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className="text-3xl text-[#14261C] sm:text-4xl"
            style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
          >
            {t(UI.contact.title)}
          </h2>
          <p
            className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base"
            style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            {t(UI.contact.body)}
          </p>
          <p
            className="mt-2 text-sm text-[#2F6B3A]"
            style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            {t(UI.contact.shipNote)}
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {lines.map((line) => (
            <a
              key={line.phone}
              href={`tel:${line.phone}`}
              className="rounded-3xl border border-stone-200 bg-[#FAF6EB] p-6 transition hover:border-[#D4A017]/50 hover:shadow-md"
            >
              <p
                className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8860B]"
                style={isTa ? { fontFamily: "var(--font-tamil)", textTransform: "none" } : undefined}
              >
                {t(line.label)}
              </p>
              <p
                className="mt-2 text-lg font-bold text-[#14261C]"
                style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
              >
                {isTa ? line.nameTa : line.nameEn}
              </p>
              <p
                className="mt-1 text-sm text-[#2F6B3A]"
                style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
              >
                {line.display} — {t(UI.contact.tap)}
              </p>
            </a>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/products"
            className="rounded-full bg-[#D4A017] px-6 py-3 text-sm font-bold text-[#14261C]"
            style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            {isTa ? "அரிசி வாங்க" : "Shop rice"}
          </Link>
          <a
            href={`https://wa.me/${MILL.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#2F6B3A] px-6 py-3 text-sm font-semibold text-[#2F6B3A]"
          >
            WhatsApp
          </a>
          <a
            href={MILL.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-stone-300 px-6 py-3 text-sm font-semibold text-stone-700"
            style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            {isTa ? "வழிகாட்டி" : "Directions"}
          </a>
        </div>

        <p className="mt-8 text-center text-sm text-stone-500">
          {MILL.fullName} · {MILL.address}, {MILL.city} – {MILL.pincode}
          <br />
          {MILL.hours}
        </p>
      </div>
    </section>
  );
}
