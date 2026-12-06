import type { ReactNode, ElementType } from "react";

/** Parallel English + Tamil line for bilingual users */
export function BiText({
  en,
  ta,
  enClassName = "",
  taClassName = "mt-1 text-[13px] leading-relaxed opacity-75",
  as: Tag = "p",
}: {
  en: ReactNode;
  ta: string;
  enClassName?: string;
  taClassName?: string;
  as?: ElementType;
}) {
  return (
    <Tag className={enClassName}>
      <span className="block">{en}</span>
      <span
        lang="ta"
        className={`block ${taClassName}`}
        style={{ fontFamily: "var(--font-tamil)" }}
      >
        {ta}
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
}) {
  return (
    <span className={`inline-flex flex-col leading-tight ${className}`}>
      <span>{en}</span>
      <span
        lang="ta"
        className="text-[0.72em] font-medium opacity-75"
        style={{ fontFamily: "var(--font-tamil)" }}
      >
        {ta}
      </span>
    </span>
  );
}
