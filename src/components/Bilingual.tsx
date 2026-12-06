"use client";

import type { ReactNode, ElementType } from "react";
import { useLanguage } from "@/context/LanguageContext";

/** Language-aware bilingual line — primary = active lang, secondary = the other */
export function BiText({
  en,
  ta,
  enClassName = "",
  taClassName = "mt-1 text-[13px] leading-relaxed opacity-70",
  as: Tag = "p",
  dual = true,
}: {
  en: ReactNode;
  ta: string;
  enClassName?: string;
  taClassName?: string;
  as?: ElementType;
  /** If false, show only the active language */
  dual?: boolean;
}) {
  const { isTa } = useLanguage();
  const primary = isTa ? ta : en;
  const secondary = isTa ? en : ta;
  const primaryLang = isTa ? "ta" : "en";
  const secondaryLang = isTa ? "en" : "ta";

  return (
    <Tag className={enClassName}>
      <span
        lang={primaryLang}
        className="block"
        style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
      >
        {primary}
      </span>
      {dual && (
        <span
          lang={secondaryLang}
          className={`block ${taClassName}`}
          style={!isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
        >
          {secondary}
        </span>
      )}
    </Tag>
  );
}

export function BiLabel({
  en,
  ta,
  className = "",
  dual = true,
}: {
  en: string;
  ta: string;
  className?: string;
  dual?: boolean;
}) {
  const { isTa } = useLanguage();
  const primary = isTa ? ta : en;
  const secondary = isTa ? en : ta;

  return (
    <span className={`inline-flex flex-col leading-tight ${className}`}>
      <span
        lang={isTa ? "ta" : "en"}
        style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
      >
        {primary}
      </span>
      {dual && (
        <span
          lang={isTa ? "en" : "ta"}
          className="text-[0.72em] font-medium opacity-75"
          style={!isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
        >
          {secondary}
        </span>
      )}
    </span>
  );
}
