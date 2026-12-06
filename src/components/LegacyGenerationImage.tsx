"use client";

import Image from "next/image";
import { IMAGES } from "@/lib/images";
import { useLanguage } from "@/context/LanguageContext";

export function LegacyGenerationImage() {
  const { isTa } = useLanguage();

  return (
    <div className="legacy-gen-wrap group relative overflow-hidden rounded-3xl border border-[#E8C547]/25 bg-[#0a1a08] shadow-2xl shadow-black/40">
      {/* Photo — full-bleed trendy editorial */}
      <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[5/4]">
        <Image
          src={IMAGES.journey.legacyFatherSon}
          alt="Father, mother, and son — Kannan Rice Mill family legacy, Vellalur"
          fill
          className="object-cover object-center transition duration-700 ease-out group-hover:scale-[1.04]"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a1a08] via-[#0a1a08]/25 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#D4A017]/15 via-transparent to-transparent opacity-80" />

        {/* Floating glass chips */}
        <div className="absolute left-3 top-3 flex flex-col gap-2 sm:left-4 sm:top-4">
          <span className="inline-flex animate-float items-center gap-1.5 rounded-full border border-white/20 bg-[#14261C]/75 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#E8C547] backdrop-blur-md">
            ✨ Est. 2003
          </span>
          <span
            className="inline-flex animate-float items-center gap-1.5 rounded-full border border-white/20 bg-[#14261C]/75 px-3 py-1.5 text-[10px] font-bold text-white/90 backdrop-blur-md"
            style={{ animationDelay: "0.5s", fontFamily: isTa ? "var(--font-tamil)" : undefined }}
          >
            {isTa ? "👨‍👩‍👦 தலைமுறை பாரம்பரியம்" : "👨‍👩‍👦 Family legacy"}
          </span>
        </div>

        <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4">
          <span
            className="inline-flex items-center gap-2 rounded-2xl border border-[#E8C547]/40 bg-[#E8C547]/15 px-3 py-2 text-xs font-bold text-[#E8C547] backdrop-blur-md"
            style={{ fontFamily: isTa ? "var(--font-tamil)" : undefined }}
          >
            🌾 → 🍚 {isTa ? "23+ ஆண்டுகள்" : "23+ years"}
          </span>
        </div>
      </div>

      {/* Caption bar */}
      <div className="relative border-t border-white/10 bg-gradient-to-r from-[#14261C] via-[#1B3328] to-[#14261C] px-4 py-4 text-center">
        <div className="journey-shimmer pointer-events-none absolute inset-0 opacity-40" aria-hidden />
        <p
          className="relative text-xs font-bold uppercase tracking-[0.14em] text-[#E8C547] sm:text-sm"
          style={isTa ? { fontFamily: "var(--font-tamil)", textTransform: "none" } : undefined}
        >
          {isTa
            ? "👨 தந்தை → 👩 தாய் → 👦 மகன்"
            : "👨 Father → 👩 Mother → 👦 Son"}
        </p>
        <div className="relative mt-2 flex items-center justify-center gap-3 text-xl" aria-hidden>
          <span className="legacy-gen-arrow">🌾</span>
          <span className="legacy-gen-arrow text-[#E8C547]/70" style={{ animationDelay: "0.25s" }}>
            →
          </span>
          <span className="legacy-gen-arrow" style={{ animationDelay: "0.5s" }}>
            ⚙️
          </span>
          <span className="legacy-gen-arrow text-[#E8C547]/70" style={{ animationDelay: "0.75s" }}>
            →
          </span>
          <span className="legacy-gen-arrow" style={{ animationDelay: "1s" }}>
            🍚
          </span>
        </div>
        <p
          className="relative mt-2 text-[11px] text-white/55 sm:text-xs"
          style={{ fontFamily: isTa ? "var(--font-tamil)" : undefined }}
        >
          {isTa
            ? "அப்பா முறை → அம்மா தொடர்ச்சி → மகன் வளர்ச்சி"
            : "Appa's way → Amma's continuity → Son's growth"}
        </p>
        <p
          className="relative mt-1 text-[10px] text-white/35"
          style={!isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
        >
          {!isTa
            ? "அப்பா முறை → அம்மா தொடர்ச்சி → மகன் வளர்ச்சி"
            : "Appa's way → Amma's continuity → Son's growth"}
        </p>
      </div>
    </div>
  );
}
