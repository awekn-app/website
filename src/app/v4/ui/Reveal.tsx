import type { CSSProperties, ElementType, ReactNode } from "react";

/**
 * The one entrance language (PLAN 6.1) as a wrapper: it only sets `data-reveal`, and the CSS in
 * tokens.css plus the layout's RevealObserver do the focus-in. A server component; nothing is hidden
 * without JS or under reduced motion. `kind`: heading (focus-in), line (follows 120 ms later), tray
 * (blur-in, no movement). Plain markup can set `data-reveal` directly instead.
 */
export function Reveal({
  as: Tag = "div",
  kind = "heading",
  delay,
  className,
  children,
  id,
}: {
  as?: ElementType;
  kind?: "heading" | "line" | "tray";
  /** overrides the kind's own delay, in ms */
  delay?: number;
  className?: string;
  children: ReactNode;
  id?: string;
}) {
  const style = delay !== undefined ? ({ ["--reveal-delay" as string]: `${delay}ms` } as CSSProperties) : undefined;
  return (
    <Tag id={id} className={className} data-reveal={kind} style={style}>
      {children}
    </Tag>
  );
}
