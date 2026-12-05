import type { CSSProperties, ElementType, ReactNode } from "react";
import styles from "./Tray.module.css";

/**
 * A flat graphite surface. radius: "tray" (32, sections and big media) or "card" (24, video trays,
 * prompt cards). tone: "tray" (#0B0B0C), "card" (#0F0F11, the app's surface) or "outline".
 * `reveal` gives it the tray entrance (comes into focus, no movement); cards inside grids should not.
 */
export function Tray({
  as,
  radius = "tray",
  tone = "tray",
  hairline = false,
  padded = false,
  reveal = false,
  className,
  style,
  children,
  ...rest
}: {
  as?: ElementType;
  radius?: "tray" | "card";
  tone?: "tray" | "card" | "outline";
  hairline?: boolean;
  padded?: boolean;
  reveal?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & Record<`aria-${string}` | `data-${string}`, string | undefined>) {
  const Tag = as ?? "div";
  const cls = [
    styles.tray,
    radius === "card" ? styles.card : "",
    tone === "card" ? styles.raised : tone === "outline" ? styles.outline : "",
    hairline ? styles.hairline : "",
    padded ? styles.padded : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <Tag className={cls} style={style} data-reveal={reveal ? "tray" : undefined} {...rest}>
      {children}
    </Tag>
  );
}
