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
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden>
        <Image src={IMAGES.heroBg} alt="" fill className="object-cover" sizes="100vw" priority />
      </div>
      <div className="hero-mesh pointer-events-none absolute inset-0 opacity-25" aria-hidden />
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#D4A017]/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-[#2F6B3A]/15 blur-3xl" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {Array.from({ length: 10 }).map((_, i) => (
          <span
            key={i}
            className="hero-grain-particle"
            style={{
              left: `${(i * 9.5 + 4) % 100}%`,
              animationDelay: `${i * 0.55}s`,
              animationDuration: `${7 + (i % 4)}s`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:py-16">
        <div className="hero-stagger text-left">
          <p
            className="hero-item inline-flex items-center rounded-2xl border border-[#2F6B3A]/20 bg-[#2F6B3A] px-4 py-2 text-[11px] font-bold tracking-[0.06em] text-[#E8C547]"
            style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            {t(UI.hero.badge)}
          </p>

          <h1
            className="hero-item mt-6 text-[2.35rem] leading-[1.08] text-[#14261C] sm:text-5xl md:text-6xl"
            style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
          >
            {t(UI.hero.title1)}
            <br />
            <em className="hero-gold-shine not-italic text-[#B8860B]">{t(UI.hero.title2)}</em>
          </h1>

          <p
            className="hero-item mt-5 max-w-xl text-[15px] leading-relaxed text-[#3D3428]/80 sm:text-base"
            style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            {t(UI.hero.body)}
          </p>

          <div className="hero-item mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/products"
              className="btn-shimmer inline-flex items-center rounded-full px-7 py-3 text-sm font-bold leading-tight text-[#14261C] shadow-lg shadow-[#D4A017]/30 transition hover:scale-[1.03]"
              style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
            >
              {t(UI.hero.explore)}
            </Link>
            <a
              href={`tel:${MILL.phone}`}
              className="inline-flex items-center rounded-full border border-[#3D3428]/20 bg-white px-7 py-3 text-sm font-semibold leading-tight text-[#14261C] transition hover:scale-[1.03] hover:border-[#2F6B3A] hover:bg-[#F5EDD8]"
              style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
            >
              {t(UI.hero.call)} {MILL.phoneDisplay}
            </a>
          </div>

          <div className="hero-item mt-10 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
            {UI.hero.chips.map((chip) => (
              <div
                key={chip.t.en}
                className="card-hover-lift rounded-2xl border border-[#2F6B3A]/15 bg-white/80 px-4 py-3 text-left shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:border-[#D4A017]/50 hover:shadow-md"
              >
                <p
                  className="text-sm font-bold text-[#1E4D2B]"
                  style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
                >
                  {t(chip.t)}
                </p>
                <p
                  className="mt-0.5 text-xs text-stone-500"
                  style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
                >
                  {t(chip.d)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-item relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="hero-glow-ring pointer-events-none absolute -inset-4 rounded-3xl" aria-hidden />
          <div className="annapurna-frame relative animate-float overflow-hidden rounded-2xl border-2 border-[#E8C547]/50 bg-[#14261C] shadow-2xl shadow-[#E8C547]/25">
            <div className="relative aspect-[1000/666] w-full">
              <Image
                src={IMAGES.annapurna}
                alt="Annapurna — Hindu goddess of nourishment and abundance"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 95vw, 560px"
              />
              <div className="annapurna-sparkles pointer-events-none absolute inset-0" aria-hidden />
            </div>
            <div className="border-t border-[#E8C547]/30 bg-gradient-to-r from-[#14261C] via-[#1B3328] to-[#14261C] px-4 py-3 text-center">
              <p
                className="text-base font-bold text-[#E8C547] sm:text-lg"
                style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
              >
                {isTa ? "அன்னபூரணி" : "Annaporani"}
              </p>
              <p
                className="mt-1 text-xs text-white/70 sm:text-sm"
                style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
              >
                {isTa
                  ? "உலகத்தை உணவால் நிரப்பும் தெய்வம் — நெல்லும் அரிசியும் அவள் அருள்"
                  : "The Goddess who feeds the world · Blessing every grain we mill"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
