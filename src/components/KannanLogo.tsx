"use client";

import Image from "next/image";
import { IMAGES } from "@/lib/images";
import { useLanguage } from "@/context/LanguageContext";

export type LogoVariant = "horizontal" | "stacked" | "mark" | "seal";

type KannanLogoProps = {
  className?: string;
  /** Prefer image lockups; hideText only applies to mark/seal + CSS wordmark */
  hideText?: boolean;
  dark?: boolean;
  variant?: LogoVariant;
  priority?: boolean;
};

const SRC: Record<LogoVariant, string> = {
  horizontal: IMAGES.logoHorizontal,
  stacked: IMAGES.logoStacked,
  mark: IMAGES.logoMark,
  seal: IMAGES.logoSeal,
};

export function KannanLogo({
  className = "",
  hideText = false,
  dark = false,
  variant = "horizontal",
  priority = false,
}: KannanLogoProps) {
  const { isTa } = useLanguage();
  const titleClass = dark ? "text-[#FAF6EB]" : "text-[#1E4D2B]";
  const subClass = dark ? "text-[#FAF6EB]/80" : "text-[#2F6B3A]";

  // Full lockups already include wordmark
  if (variant === "horizontal") {
    return (
      <Image
        src={SRC.horizontal}
        alt="Kannan Rice Mill — Vellalur"
        width={280}
        height={118}
        priority={priority}
        className={`h-10 w-auto object-contain sm:h-12 ${className}`}
      />
    );
  }

  if (variant === "stacked") {
    return (
      <Image
        src={SRC.stacked}
        alt="Kannan Rice Mill — Vellalur"
        width={160}
        height={160}
        priority={priority}
        className={`h-20 w-auto object-contain sm:h-24 ${className}`}
      />
    );
  }

  // Mark / seal — optional CSS wordmark beside icon
  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <Image
        src={SRC[variant]}
        alt="Kannan Rice Mill"
        width={48}
        height={48}
        priority={priority}
        className={`h-10 w-10 shrink-0 object-contain sm:h-11 sm:w-11 ${
          variant === "seal" ? "rounded-full ring-2 ring-[#E8C547]/45" : ""
        }`}
      />
      {!hideText && (
        <div className="flex min-w-0 flex-col leading-tight">
          <span
            className={`truncate text-sm font-bold tracking-tight sm:text-lg ${titleClass}`}
            style={{ fontFamily: isTa ? "var(--font-tamil)" : "var(--font-yeseva)" }}
          >
            {isTa ? (
              "கண்ணன் ரைஸ் மில்"
            ) : (
              <>
                Kannan{" "}
                <span className="text-[0.72em] font-semibold tracking-[0.12em]">RICE MILL</span>
              </>
            )}
          </span>
          <span className={`truncate text-[10px] font-medium tracking-wider sm:text-[11px] ${subClass}`}>
            {isTa ? "வெள்ளலூர்" : "Vellalur"}
          </span>
        </div>
      )}
    </div>
  );
}
