"use client";

import { useEffect, useRef, useState } from "react";
import { JOURNEY, journeyMilestones } from "@/lib/journey-content";
import { LegacyGenerationImage } from "@/components/LegacyGenerationImage";

const GENERATIONS = [
  {
    emoji: "👨‍🌾",
    title: "Father — 20 years at the mill",
    titleTa: "தந்தை — 20 ஆண்டுகள் ஆலை",
    desc: "He started the mill and ran it with stone milling, honest weight, and no shortcuts — every bag measured the same way.",
  },
  {
    emoji: "👨‍👦",
    title: "Son — same process, next chapter",
    titleTa: "மகன் — அதே முறை, அடுத்த தலைமுறை",
    desc: "Today his son carries forward exactly what his father taught — from paddy fields to your kitchen, and to family abroad.",
  },
  {
    emoji: "🌍",
    title: "Your family — anywhere",
    titleTa: "உங்கள் குடும்பம் — எங்கும்",
    desc: "Homes near Vellalur, cities across India, and relatives in Dubai, Singapore & worldwide enjoy the same trusted rice.",
  },
];

const MILESTONE_EMOJI = ["🌱", "🤝", "🍚", "🚀"] as const;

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
  const intro = useInView(0.12);
  const gens = useInView(0.12);
  const timeline = useInView(0.1);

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
            📖 Our Story · எங்கள் கதை
          </p>
          <h2
            className="mt-5 text-3xl sm:text-4xl md:text-5xl"
            style={{ fontFamily: "var(--font-yeseva)" }}
          >
            <span className="text-[#E8C547]">
              <AnimatedDigit target={JOURNEY.yearsExperience} suffix="+" active={intro.visible} />
            </span>{" "}
            years. One family standard.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
            What began in {JOURNEY.foundedYear} as a local mill in Vellalur grew under a father&apos;s
            hands — then passed to his son — without ever changing the rule: every bag must cook the
            way the last one did.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-2xl" aria-hidden>
            <span className="animate-float">🌾</span>
            <span className="text-[#E8C547]/40">→</span>
            <span className="animate-float" style={{ animationDelay: "0.4s" }}>
              ⚙️
            </span>
            <span className="text-[#E8C547]/40">→</span>
            <span className="animate-float" style={{ animationDelay: "0.8s" }}>
              👨‍👩‍👧‍👦
            </span>
            <span className="text-[#E8C547]/40">→</span>
            <span className="animate-float" style={{ animationDelay: "1.2s" }}>
              🌍
            </span>
          </div>
        </div>

        {/* Father → Son */}
        <div
          ref={gens.ref}
          className={`mt-14 grid items-center gap-10 lg:grid-cols-2 ${gens.visible ? "journey-fade-up" : "opacity-0"}`}
        >
          <LegacyGenerationImage />

          <div className="space-y-5">
            <h3 className="text-2xl font-bold sm:text-3xl" style={{ fontFamily: "var(--font-yeseva)" }}>
              From Father to Son —{" "}
              <span className="text-[#E8C547]">Every Grain</span>
            </h3>
            <p className="text-base text-[#E8C547]/90" style={{ fontFamily: "var(--font-tamil)" }}>
              தந்தையிடமிருந்து மகன் வரை — தலைமுறை பாரம்பரியம்
            </p>
            <p className="text-sm leading-relaxed text-white/70">
              Our father started this rice mill and ran it for{" "}
              <strong className="text-[#E8C547]">20 years</strong> — stone-milled rice, honest weight,
              no shortcuts. Today his son continues the exact process his father taught, from paddy
              fields to kitchens near and far.
            </p>

            <ul className="space-y-4">
              {GENERATIONS.map((g, i) => (
                <li
                  key={g.title}
                  className={`flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 ${
                    gens.visible ? "journey-slide-in" : "opacity-0"
                  }`}
                  style={{ animationDelay: `${0.15 + i * 0.12}s` }}
                >
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E8C547]/15 text-xl"
                    aria-hidden
                  >
                    {g.emoji}
                  </span>
                  <div>
                    <p className="font-semibold text-white">{g.title}</p>
                    <p
                      className="mt-0.5 text-xs text-[#E8C547]/80"
                      style={{ fontFamily: "var(--font-tamil)" }}
                    >
                      {g.titleTa}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/65">{g.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Full timeline with years (digits restored) */}
        <div ref={timeline.ref} className="mt-16">
          <h3
            className="text-center text-xl font-bold sm:text-2xl"
            style={{ fontFamily: "var(--font-yeseva)" }}
          >
            🗓️ The road from {JOURNEY.foundedYear} to today
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-center text-sm text-white/55">
            Four chapters. One promise of consistency.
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
                return (
                  <li
                    key={m.year}
                    className={`relative flex flex-col gap-3 sm:flex-row sm:items-start ${
                      left ? "sm:flex-row" : "sm:flex-row-reverse"
                    } ${timeline.visible ? "journey-fade-up" : "opacity-0"}`}
                    style={{ animationDelay: `${0.12 + i * 0.14}s` }}
                  >
                    <div className={`flex-1 ${left ? "sm:pr-10 sm:text-right" : "sm:pl-10"}`}>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition hover:border-[#E8C547]/35">
                        <p className="text-2xl" aria-hidden>
                          {MILESTONE_EMOJI[i] ?? "✦"}
                        </p>
                        <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-[#E8C547]">
                          {m.year}
                        </p>
                        <h4 className="mt-1 text-lg font-semibold" style={{ fontFamily: "var(--font-yeseva)" }}>
                          {m.titleEn}
                        </h4>
                        <p
                          className="mt-0.5 text-sm text-[#E8C547]/75"
                          style={{ fontFamily: "var(--font-tamil)" }}
                        >
                          {m.titleTa}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-white/65">{m.descEn}</p>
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
          <span className="rounded-full border border-[#E8C547]/30 px-3 py-1.5 text-[#E8C547]">
            ✨ Standard quality
          </span>
          <span className="rounded-full border border-[#E8C547]/30 px-3 py-1.5 text-[#E8C547]">
            ⚖️ Honest weight
          </span>
          <span className="rounded-full border border-[#E8C547]/30 px-3 py-1.5 text-[#E8C547]">
            🚚 On-time service
          </span>
          <span className="rounded-full border border-[#E8C547]/30 px-3 py-1.5 text-[#E8C547]">
            ❤️ Trust & integrity
          </span>
        </div>
      </div>
    </section>
  );
}
