"use client";

import { useEffect, useRef, useState } from "react";
import { journeyStats } from "@/lib/journey-content";
import { useLanguage } from "@/context/LanguageContext";

function useCountUp(target: number, active: boolean, duration = 1200) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target, duration]);

  return value;
}

function StatItem({
  value,
  suffix,
  labelEn,
  labelTa,
  delay,
}: {
  value: number;
  suffix: string;
  labelEn: string;
  labelTa: string;
  delay: number;
}) {
  const { isTa } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const counted = useCountUp(value, active);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="stat-pop text-center opacity-0"
      style={{
        animation: active ? `heroStaggerIn 0.7s ease ${delay}ms forwards` : undefined,
      }}
    >
      <p
        className="text-3xl font-bold text-[#1E4D2B] sm:text-4xl"
        style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
      >
        {counted}
        {suffix}
      </p>
      <p
        className="mt-1 text-xs font-semibold uppercase tracking-wider text-stone-500"
        style={isTa ? { fontFamily: "var(--font-tamil)", textTransform: "none" } : undefined}
      >
        {isTa ? labelTa : labelEn}
      </p>
    </div>
  );
}

export function StatsBand() {
  return (
    <section className="bg-[#FAF6EB] py-10 sm:py-12">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 sm:grid-cols-4 sm:px-6">
        {journeyStats.map((s, i) => (
          <StatItem
            key={s.labelEn}
            value={s.value}
            suffix={s.suffix}
            labelEn={s.labelEn}
            labelTa={s.labelTa}
            delay={i * 90}
          />
        ))}
      </div>
    </section>
  );
}
