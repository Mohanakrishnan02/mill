"use client";

import { MILL } from "@/lib/mill-config";
import { UI } from "@/lib/ui-copy";
import { useLanguage } from "@/context/LanguageContext";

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

        <div className="mt-8 rounded-3xl border border-stone-200 bg-[#14261C] p-7 text-white">
          <h3
            className="text-lg text-[#E8C547]"
            style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
          >
            {isTa ? "தயாரிப்பு & பேக்கிங்" : "Manufactured & packed by"}
          </h3>
          <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-white">
            {MILL.fullName}
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">
            {MILL.address}, {MILL.city}, {MILL.state} – {MILL.pincode}
          </p>
          <p className="mt-2 text-sm text-white/60">{MILL.hours}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={MILL.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#D4A017] px-5 py-2.5 text-sm font-bold text-[#14261C]"
              style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
            >
              {isTa ? "வழிகாட்டி" : "Get directions"}
            </a>
            <a
              href={`mailto:${MILL.email}`}
              className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white"
            >
              {MILL.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
