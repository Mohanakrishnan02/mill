"use client";

import { useEffect, useRef, useState } from "react";
import { JOURNEY, familyGenerations } from "@/lib/journey-content";
import { LegacyGenerationImage } from "@/components/LegacyGenerationImage";
import { useLanguage } from "@/context/LanguageContext";
import { UI } from "@/lib/ui-copy";
import Link from "next/link";

function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, visible };
}

/** Compact trust story — enough to believe, not a history book */
export function StorySection() {
  const { isTa, t } = useLanguage();
  const block = useInView();

  return (
    <section
      id="story"
      className="relative scroll-mt-24 overflow-hidden bg-[#0a1a08] py-14 text-white sm:py-16"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E8C547]/40 to-transparent" />

      <div
        ref={block.ref}
        className={`relative mx-auto max-w-6xl px-4 sm:px-6 ${block.visible ? "journey-fade-up" : "opacity-0"}`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#E8C547]/35 bg-[#E8C547]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E8C547]">
            {t(UI.story.badge)} · {JOURNEY.yearsExperience}+ {isTa ? "ஆண்டுகள்" : "years"}
          </p>
          <h2
            className="mt-4 text-3xl sm:text-4xl"
            style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
          >
            {t(UI.story.title)}
          </h2>
          <p
            className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base"
            style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            {t(UI.story.body)}
          </p>
        </div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-2">
          <LegacyGenerationImage />

          <ul className="space-y-3">
            {familyGenerations.map((g, i) => (
              <li
                key={g.titleEn}
                className={`rounded-2xl border border-white/10 bg-white/5 px-4 py-3 ${
                  block.visible ? "journey-slide-in" : "opacity-0"
                }`}
                style={{ animationDelay: `${0.08 + i * 0.08}s` }}
              >
                <div className="flex gap-3">
                  <span className="text-xl" aria-hidden>
                    {g.emoji}
                  </span>
                  <div className="min-w-0">
                    <p
                      className="font-semibold text-white"
                      style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
                    >
                      {t({ en: g.titleEn, ta: g.titleTa })}
                    </p>
                    <p
                      className="mt-1 text-sm leading-relaxed text-white/60"
                      style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
                    >
                      {t({ en: g.shortEn, ta: g.shortTa })}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p
          className="mx-auto mt-10 max-w-xl text-center text-sm italic text-[#E8C547]/90"
          style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
        >
          {isTa
            ? "“ஒவ்வொரு பையும் முந்தைய பை போலவே சமைக்க வேண்டும்.”"
            : "“Every bag must cook the way the last one did.”"}
        </p>

        <div className="mt-8 flex justify-center">
          <Link
            href="/products"
            className="rounded-full bg-[#D4A017] px-6 py-3 text-sm font-bold text-[#14261C] transition hover:scale-[1.03]"
            style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            {isTa ? "அரிசி வாங்க" : "Shop our rice"}
          </Link>
        </div>
      </div>
    </section>
  );
}
