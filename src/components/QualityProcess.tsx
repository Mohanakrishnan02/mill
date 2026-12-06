"use client";

import { journeySteps } from "@/lib/journey-content";
import { useLanguage } from "@/context/LanguageContext";

export function QualityProcess() {
  const { t, isTa } = useLanguage();
  const steps = journeySteps.slice(0, 5);

  return (
    <section id="quality" className="scroll-mt-24 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className="text-3xl text-[#14261C] sm:text-4xl"
            style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
          >
            {isTa ? "ஒவ்வொரு படியிலும் தரக் கட்டுப்பாடு" : "Quality, controlled at every step"}
          </h2>
          <p
            className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base"
            style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            {isTa
              ? "குடும்பங்கள் நம்பிக்கையுடன் சமைக்கின்றன — வெள்ளலூர் ஆலையிலிருந்து சரிபார்க்காத எதுவும் வெளியேறாது."
              : "Families plan meals confidently and get the same cooking result every time — because nothing leaves our Vellalur mill unchecked."}
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, i) => (
            <div
              key={step.id}
              className="trend-card rounded-3xl border border-stone-200 bg-[#FAF6EB] p-5"
            >
              <p className="text-xs font-bold tracking-[0.2em] text-[#B8860B]">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="mt-3 text-2xl" aria-hidden>
                {step.icon}
              </p>
              <h3
                className="mt-2 text-base font-bold text-[#14261C]"
                style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
              >
                {t({ en: step.titleEn, ta: step.titleTa })}
              </h3>
              <p
                className="mt-2 text-xs leading-relaxed text-stone-600"
                style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
              >
                {t({ en: step.descEn, ta: step.descTa })}
              </p>
            </div>
          ))}
        </div>

        <p
          className="mt-10 text-center text-lg text-[#1E4D2B] sm:text-xl"
          style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
        >
          {isTa
            ? "“ஒவ்வொரு தானியத்திலும் நிலைத்தன்மை. ஒவ்வொரு டெலிவரியிலும் நம்பகத்தன்மை.”"
            : "“Consistency in every grain. Reliability in every delivery.”"}
        </p>
      </div>
    </section>
  );
}
