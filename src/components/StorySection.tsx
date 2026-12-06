"use client";

import { useEffect, useRef, useState } from "react";
import {
  JOURNEY,
  familyGenerations,
  journeyMilestones,
  storyQuotes,
} from "@/lib/journey-content";
import { LegacyGenerationImage } from "@/components/LegacyGenerationImage";
import { useLanguage } from "@/context/LanguageContext";

function useInView(threshold = 0.15) {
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

function AnimatedDigit({
  target,
  suffix = "",
  active,
}: {
  target: number;
  suffix?: string;
  active: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 1600;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export function StorySection() {
  const { isTa, pair } = useLanguage();
  const intro = useInView(0.12);
  const gens = useInView(0.12);
  const timeline = useInView(0.08);
  const quotes = useInView(0.1);

  return (
    <section
      id="story"
      className="relative scroll-mt-24 overflow-hidden bg-[#0a1a08] py-16 text-white sm:py-20"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E8C547]/40 to-transparent" />

      <div
        ref={intro.ref}
        className={`relative mx-auto max-w-6xl px-4 sm:px-6 ${intro.visible ? "journey-fade-up" : "opacity-0"}`}
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#E8C547]/35 bg-[#E8C547]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E8C547]">
            📖 {isTa ? "எங்கள் உண்மையான கதை" : "Our true family story"}
          </p>
          <h2
            className="mt-5 text-3xl sm:text-4xl md:text-5xl"
            style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
          >
            <span className="text-[#E8C547]">
              <AnimatedDigit target={JOURNEY.yearsExperience} suffix="+" active={intro.visible} />
            </span>{" "}
            {isTa ? "ஆண்டுகள். ஒரு குடும்ப தரம்." : "years. One family standard."}
          </h2>
          <p
            className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base"
            style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            {isTa
              ? "தொழிலாளியாக தொடங்கிய அப்பா — குத்தகை ஆலைகள் — கண்ணன் ரைஸ் மில் என்ற பெயர் — மகனின் கல்விக்கான இடம்பெயர்வுகள் — 2021 மே 25 அன்று அப்பா மறைவுக்குப் பிறகு அம்மா தொடர்ச்சி — பிறகு மகன் சென்னை அனுபவத்துடன் ஆலையை ஏற்று வளர்த்தல். இதுவே எங்கள் கதை."
              : "From Appa as a mill worker, through leased mills where neighbours learned the name Kannan Rice Mill, through moves for his son's education, through Amma holding the mill after 25 May 2021, to the son returning from a Chennai career — this is our real story."}
          </p>
          <p
            className="mt-2 text-sm leading-relaxed text-white/45"
            style={!isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
          >
            {!isTa
              ? "தொழிலாளியாக தொடங்கிய அப்பா முதல் மகன் ஏற்ற கண்ணன் ரைஸ் மில் வரை — உண்மையான குடும்ப பயணம்."
              : "From worker beginnings to Kannan Rice Mill today — a real family journey."}
          </p>
        </div>

        {/* Father → Mother → Son */}
        <div
          ref={gens.ref}
          className={`mt-14 grid items-center gap-10 lg:grid-cols-2 ${gens.visible ? "journey-fade-up" : "opacity-0"}`}
        >
          <LegacyGenerationImage />

          <div className="space-y-4">
            <h3
              className="text-2xl font-bold sm:text-3xl"
              style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
            >
              {isTa ? (
                <>
                  தந்தை → தாய் → மகன் —{" "}
                  <span className="text-[#E8C547]">ஒவ்வொரு தானியமும்</span>
                </>
              ) : (
                <>
                  Father → Mother → Son —{" "}
                  <span className="text-[#E8C547]">Every Grain</span>
                </>
              )}
            </h3>

            <ul className="space-y-4">
              {familyGenerations.map((g, i) => {
                const title = pair({ en: g.titleEn, ta: g.titleTa });
                const desc = pair({ en: g.descEn, ta: g.descTa });
                const quote = pair({ en: g.quoteEn, ta: g.quoteTa });
                return (
                  <li
                    key={g.titleEn}
                    className={`rounded-2xl border border-white/10 bg-white/5 p-4 ${
                      gens.visible ? "journey-slide-in" : "opacity-0"
                    }`}
                    style={{ animationDelay: `${0.12 + i * 0.12}s` }}
                  >
                    <div className="flex gap-3">
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E8C547]/15 text-xl"
                        aria-hidden
                      >
                        {g.emoji}
                      </span>
                      <div className="min-w-0">
                        <p
                          className="font-semibold text-white"
                          style={title.primaryIsTa ? { fontFamily: "var(--font-tamil)" } : undefined}
                        >
                          {title.primary}
                        </p>
                        <p
                          className="mt-0.5 text-xs text-[#E8C547]/80"
                          style={!title.primaryIsTa ? { fontFamily: "var(--font-tamil)" } : undefined}
                        >
                          {title.secondary}
                        </p>
                        <p
                          className="mt-2 text-sm leading-relaxed text-white/65"
                          style={desc.primaryIsTa ? { fontFamily: "var(--font-tamil)" } : undefined}
                        >
                          {desc.primary}
                        </p>
                        <p
                          className="mt-2 border-l-2 border-[#E8C547]/50 pl-3 text-sm italic text-[#E8C547]/90"
                          style={quote.primaryIsTa ? { fontFamily: "var(--font-tamil)" } : undefined}
                        >
                          “{quote.primary}”
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Quotes strip */}
        <div
          ref={quotes.ref}
          className={`mt-14 grid gap-4 sm:grid-cols-3 ${quotes.visible ? "journey-fade-up" : "opacity-0"}`}
        >
          {storyQuotes.map((q) => {
            const line = pair({ en: q.en, ta: q.ta });
            const by = pair({ en: q.byEn, ta: q.byTa });
            return (
              <blockquote
                key={q.en}
                className="rounded-2xl border border-[#E8C547]/25 bg-[#E8C547]/10 p-5"
              >
                <p
                  className="text-sm leading-relaxed text-[#E8C547]"
                  style={line.primaryIsTa ? { fontFamily: "var(--font-tamil)" } : undefined}
                >
                  “{line.primary}”
                </p>
                <p
                  className="mt-2 text-[11px] text-white/50"
                  style={by.primaryIsTa ? { fontFamily: "var(--font-tamil)" } : undefined}
                >
                  {by.primary}
                </p>
              </blockquote>
            );
          })}
        </div>

        {/* Full timeline */}
        <div ref={timeline.ref} className="mt-16">
          <h3
            className="text-center text-xl font-bold sm:text-2xl"
            style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
          >
            {isTa ? "🗓️ அப்பாவின் பாதையிலிருந்து இன்று வரை" : "🗓️ From Appa's path to today"}
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-center text-sm text-white/55">
            {isTa
              ? "தொழிலாளி → குத்தகை → கண்ணன் பெயர் → இடம்பெயர்வு → அம்மா → மகன்"
              : "Worker → leases → Kannan name → moves → Amma → Son"}
          </p>

          <div className="relative mx-auto mt-10 max-w-4xl">
            <div
              className={`absolute left-6 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#E8C547] via-[#2F6B3A] to-[#E8C547]/40 sm:left-1/2 sm:-translate-x-px ${
                timeline.visible ? "journey-line-grow" : "scale-y-0"
              }`}
              aria-hidden
            />

            <ol className="space-y-8">
              {journeyMilestones.map((m, i) => {
                const left = i % 2 === 0;
                const title = pair({ en: m.titleEn, ta: m.titleTa });
                const desc = pair({ en: m.descEn, ta: m.descTa });
                const quote =
                  m.quoteEn && m.quoteTa
                    ? pair({ en: m.quoteEn, ta: m.quoteTa })
                    : null;
                return (
                  <li
                    key={`${m.year}-${m.titleEn}`}
                    className={`relative flex flex-col gap-3 sm:flex-row sm:items-start ${
                      left ? "sm:flex-row" : "sm:flex-row-reverse"
                    } ${timeline.visible ? "journey-fade-up" : "opacity-0"}`}
                    style={{ animationDelay: `${0.1 + i * 0.1}s` }}
                  >
                    <div className={`flex-1 ${left ? "sm:pr-10 sm:text-right" : "sm:pl-10"}`}>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition hover:border-[#E8C547]/35">
                        <p className="text-2xl" aria-hidden>
                          {m.emoji ?? "✦"}
                        </p>
                        <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-[#E8C547]">
                          {m.year}
                        </p>
                        <h4
                          className="mt-1 text-lg font-semibold"
                          style={
                            title.primaryIsTa
                              ? { fontFamily: "var(--font-tamil)" }
                              : { fontFamily: "var(--font-yeseva)" }
                          }
                        >
                          {title.primary}
                        </h4>
                        <p
                          className="mt-0.5 text-sm text-[#E8C547]/75"
                          style={!title.primaryIsTa ? { fontFamily: "var(--font-tamil)" } : undefined}
                        >
                          {title.secondary}
                        </p>
                        <p
                          className="mt-2 text-sm leading-relaxed text-white/65"
                          style={desc.primaryIsTa ? { fontFamily: "var(--font-tamil)" } : undefined}
                        >
                          {desc.primary}
                        </p>
                        {quote && (
                          <p
                            className="mt-3 text-xs italic text-[#E8C547]/85"
                            style={quote.primaryIsTa ? { fontFamily: "var(--font-tamil)" } : undefined}
                          >
                            “{quote.primary}”
                          </p>
                        )}
                      </div>
                    </div>

                    <span
                      className="absolute left-6 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-[#E8C547] journey-dot-pulse sm:left-1/2"
                      aria-hidden
                    />

                    <div className="hidden flex-1 sm:block" />
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-2 text-center text-sm text-white/60">
          {(isTa
            ? ["✨ தரமான அரிசி", "⚖️ நேர்மையான எடை", "❤️ குடும்ப நம்பிக்கை", "🌍 உலக அனுப்புதல்"]
            : ["✨ Standard quality", "⚖️ Honest weight", "❤️ Family trust", "🌍 Ship worldwide"]
          ).map((v) => (
            <span
              key={v}
              className="rounded-full border border-[#E8C547]/30 px-3 py-1.5 text-[#E8C547]"
              style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
            >
              {v}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
