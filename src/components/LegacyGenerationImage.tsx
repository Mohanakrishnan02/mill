"use client";

import Image from "next/image";
import { IMAGES } from "@/lib/images";
import { useLanguage } from "@/context/LanguageContext";

export function LegacyGenerationImage() {
  const { isTa } = useLanguage();

  return (
    <div className="group relative overflow-hidden rounded-3xl border border-[#E8C547]/25 bg-[#0a1a08] shadow-xl shadow-black/30">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={IMAGES.journey.legacyFatherSon}
          alt={isTa ? "கண்ணன் ரைஸ் மில் குடும்பம்" : "Kannan Rice Mill family"}
          fill
          className="object-cover object-center transition duration-700 group-hover:scale-[1.03]"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a1a08] via-transparent to-transparent" />
      </div>
      <div className="border-t border-white/10 bg-[#14261C] px-4 py-3 text-center">
        <p
          className="text-sm font-semibold text-[#E8C547]"
          style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
        >
          {isTa ? "தந்தை → தாய் → மகன்" : "Father → Mother → Son"}
        </p>
      </div>
    </div>
  );
}
