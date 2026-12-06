const ITEMS = [
  "Pure · தூய்மை",
  "Trusted · நம்பிக்கை",
  "Since 2003 · 2003 முதல்",
  "Vellalur · வெள்ளலூர்",
  "Ship Worldwide · உலகம் முழுவதும்",
  "Gift Abroad · வெளிநாட்டு பரிசு",
  "Always in Stock · எப்போதும் கிடைக்கும்",
  "Stone Milled · கல் அரைப்பு",
  "Hand Sorted · கையால் தேர்வு",
];

export function MarqueeStrip() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="overflow-hidden border-y border-[#2F6B3A]/15 bg-[#1E4D2B] py-3 text-[#E8C547]">
      <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-8 whitespace-nowrap px-4 text-xs font-bold uppercase tracking-[0.22em] sm:text-[13px]">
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
