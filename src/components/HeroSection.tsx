"use client";

import Image from "next/image";
import Link from "next/link";
import { MILL } from "@/lib/mill-config";
import { IMAGES } from "@/lib/images";
import { UI } from "@/lib/ui-copy";
import { useLanguage } from "@/context/LanguageContext";

export function HeroSection() {
  const { t, isTa } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[#FAF6EB]">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden>
        <Image src={IMAGES.heroBg} alt="" fill className="object-cover" sizes="100vw" priority />
      </div>
      <div className="hero-mesh pointer-events-none absolute inset-0 opacity-20" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:py-14">
        <div className="hero-stagger text-left">
          <p
            className="hero-item inline-flex items-center gap-2 rounded-full border border-[#D4A017]/45 bg-gradient-to-r from-[#FFF8E7] to-[#F5EDD8] px-4 py-2 text-[12px] font-semibold tracking-wide text-[#1E4D2B] shadow-sm"
            style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2F6B3A]" aria-hidden />
            {t(UI.hero.badge)}
          </p>

          <h1
            className="hero-item mt-5 text-[2.2rem] leading-[1.1] text-[#14261C] sm:text-5xl"
            style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
          >
            {t(UI.hero.title1)}
            <br />
            <em className="hero-gold-shine not-italic text-[#B8860B]">{t(UI.hero.title2)}</em>
          </h1>

          <p
            className="hero-item mt-4 max-w-lg text-[15px] leading-relaxed text-[#3D3428]/80"
            style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            {t(UI.hero.body)}
          </p>

          <div className="hero-item mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/#brands"
              className="btn-shimmer inline-flex items-center rounded-full px-7 py-3 text-sm font-bold text-[#14261C] shadow-lg shadow-[#D4A017]/30 transition hover:scale-[1.03]"
              style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
            >
              {t(UI.hero.explore)}
            </Link>
            <a
              href={`tel:${MILL.phone}`}
              className="inline-flex items-center rounded-full border border-[#3D3428]/20 bg-white px-7 py-3 text-sm font-semibold text-[#14261C] transition hover:border-[#2F6B3A]"
              style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
            >
              {t(UI.hero.call)} {MILL.phoneDisplay}
            </a>
          </div>

          <div className="hero-item mt-8 flex flex-wrap gap-2">
            {UI.hero.chips.map((chip) => (
              <div
                key={chip.t.en}
                className="rounded-2xl border border-[#2F6B3A]/15 bg-white/80 px-3.5 py-2.5 shadow-sm"
              >
                <p
                  className="text-sm font-bold text-[#1E4D2B]"
                  style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
                >
                  {t(chip.t)}
                </p>
                <p
                  className="text-[11px] text-stone-500"
                  style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
                >
                  {t(chip.d)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-item relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="relative overflow-hidden rounded-2xl border-2 border-[#E8C547]/45 bg-[#14261C] shadow-2xl shadow-[#E8C547]/20">
            <div className="relative aspect-[1000/666] w-full">
              <Image
                src={IMAGES.annapurna}
                alt={isTa ? "அன்னபூரணி" : "Annaporani"}
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 95vw, 560px"
              />
            </div>
            <div className="border-t border-[#E8C547]/30 bg-[#14261C] px-4 py-3 text-center">
              <p
                className="text-base font-bold text-[#E8C547]"
                style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
              >
                {isTa ? "அன்னபூரணி" : "Annaporani"}
              </p>
              <p
                className="mt-0.5 text-xs text-white/65"
                style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
              >
                {isTa
                  ? "ஒவ்வொரு தானியத்திற்கும் ஆசீர்வாதம்"
                  : "Blessing every grain we mill"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
