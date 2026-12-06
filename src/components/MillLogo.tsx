import { KannanLogo, type LogoVariant } from "./KannanLogo";

type MillLogoProps = {
  size?: number;
  className?: string;
  priority?: boolean;
  dark?: boolean;
  hideText?: boolean;
  variant?: LogoVariant;
};

/** Brand logo — Kannan K monogram (Krishna + paddy). */
export function MillLogo({
  className = "",
  dark = false,
  hideText = false,
  priority = false,
  variant = "horizontal",
}: MillLogoProps) {
  return (
    <KannanLogo
      className={className}
      dark={dark}
      hideText={hideText}
      priority={priority}
      variant={variant}
    />
  );
}
