"use client";

import { useLanguage } from "@/context/LanguageContext";

const ITEMS_EN = [
  "Pure rice",
  "Since 2003",
  "Vellalur mill",
  "Send anywhere",
  "Always in stock",
  "Stone milled",
  "Hand sorted",
];

const ITEMS_TA = [
  "தூய்மையான அரிசி",
  "2003 முதல்",
  "வெள்ளலூர் ஆலை",
  "எங்கும் அனுப்பலாம்",
  "எப்போதும் கிடைக்கும்",
  "கல் அரைப்பு",
  "கையால் தேர்வு",
];

export function MarqueeStrip() {
  const { isTa } = useLanguage();
  const items = isTa ? ITEMS_TA : ITEMS_EN;
  const row = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-[#2F6B3A]/15 bg-[#1E4D2B] py-2.5 text-[#E8C547]">
      <div
        className="flex w-max animate-[marquee_28s_linear_infinite] gap-8 whitespace-nowrap px-4 text-xs font-bold uppercase tracking-[0.18em] sm:text-[13px]"
        style={isTa ? { fontFamily: "var(--font-tamil)", textTransform: "none", letterSpacing: "0.06em" } : undefined}
      >
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="inline-flex items-center gap-8">
            {item}
            <span className="text-white/35">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
