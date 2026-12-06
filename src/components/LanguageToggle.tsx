"use client";

import { useLanguage, type Lang } from "@/context/LanguageContext";

export function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage();

  const btn = (code: Lang, label: string, aria: string) => {
    const active = lang === code;
    return (
      <button
        type="button"
        onClick={() => setLang(code)}
        aria-pressed={active}
        aria-label={aria}
        className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition sm:px-3 sm:text-xs ${
          active
            ? "bg-[#E8C547] text-[#14261C] shadow-sm"
            : "text-white/80 hover:bg-white/10 hover:text-white"
        }`}
        style={code === "ta" ? { fontFamily: "var(--font-tamil)" } : undefined}
      >
        {label}
      </button>
    );
  };

  return (
    <div
      className={`inline-flex items-center rounded-full border border-white/25 bg-[#1E4D2B]/50 p-0.5 ${
        compact ? "" : "shadow-sm"
      }`}
      role="group"
      aria-label="Language / மொழி"
    >
      {btn("en", compact ? "EN" : "English", "Switch to English")}
      {btn("ta", "தமிழ்", "தமிழுக்கு மாற்றவும்")}
    </div>
  );
}
