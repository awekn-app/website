import type { CSSProperties, ElementType, ReactNode } from "react";

/**
 * Headings and their one line (PLAN 5.1 and 6.1). A heading comes into focus once when 20% visible
 * (opacity .15, blur 8, rise .25em, 700 ms expo-out); its line follows 120 ms later. The reveal is
 * pure CSS driven by RevealObserver (mounted once in the layout), so these stay server components.
 * Under reduced motion both are simply there.
 *
 * size: display (hero H1) | close (closing H2, deep page H1) | h2 | h3 | title
 */
export type HeadingSize = "display" | "close" | "h2" | "h3" | "title";

export function Heading({
  as,
  size = "h2",
  id,
  reveal = true,
  align,
  className,
  style,
  children,
}: {
  as?: ElementType;
  size?: HeadingSize;
  id?: string;
  reveal?: boolean;
  align?: "start" | "center";
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const Tag = as ?? (size === "display" ? "h1" : size === "h3" || size === "title" ? "h3" : "h2");
  return (
    <Tag
      id={id}
      className={[`t-${size}`, className ?? ""].filter(Boolean).join(" ")}
      data-reveal={reveal ? "heading" : undefined}
      style={align ? { textAlign: align, ...style } : style}
    >
      {children}
    </Tag>
  );
}

/** The one supporting line under a heading (hero sub, section line). */
export function Lead({
  as,
  size = "lead",
  reveal = true,
  align,
  className,
  style,
  children,
}: {
  as?: ElementType;
  size?: "lead" | "body" | "caption";
  reveal?: boolean;
  align?: "start" | "center";
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const Tag = as ?? "p";
  return (
    <Tag
      className={[`t-${size}`, className ?? ""].filter(Boolean).join(" ")}
      data-reveal={reveal ? "line" : undefined}
      style={align ? { textAlign: align, ...style } : style}
    >
      {children}
    </Tag>
  );
}
