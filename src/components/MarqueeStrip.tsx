const ITEMS = [
  "Pure",
  "Consistent",
  "Trusted",
  "Since 2003",
  "Vellalur Mill",
  "Ship Worldwide",
  "Gift to Family Abroad",
  "Dubai · Singapore · Chennai",
  "Always in Stock",
  "Stone Milled",
  "Hand Sorted",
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
