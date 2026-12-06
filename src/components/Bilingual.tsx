"use client";

import type { ReactNode, ElementType } from "react";
import { useLanguage } from "@/context/LanguageContext";

/** Language-aware text — shows only the active language (EN or TA). */
export function BiText({
  en,
  ta,
  enClassName = "",
  as: Tag = "p",
}: {
  en: ReactNode;
  ta: string;
  enClassName?: string;
  /** @deprecated Dual display removed — kept for call-site compatibility */
  taClassName?: string;
  as?: ElementType;
  /** @deprecated Always single-language now */
  dual?: boolean;
}) {
  const { isTa } = useLanguage();
  const text = isTa ? ta : en;

  return (
    <Tag className={enClassName}>
      <span
        lang={isTa ? "ta" : "en"}
        className="block"
        style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
      >
        {text}
      </span>
    </Tag>
  );
}

export function BiLabel({
  en,
  ta,
  className = "",
}: {
  en: string;
  ta: string;
  className?: string;
  /** @deprecated Always single-language now */
  dual?: boolean;
}) {
  const { isTa } = useLanguage();
  const text = isTa ? ta : en;

  return (
    <span
      className={`inline-flex leading-tight ${className}`}
      lang={isTa ? "ta" : "en"}
      style={isTa ? { fontFamily: "var(--font-tamil)" } : undefined}
    >
      {text}
    </span>
  );
}
