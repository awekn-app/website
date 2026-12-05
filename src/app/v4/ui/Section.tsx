import type { CSSProperties, ReactNode } from "react";

/**
 * Layout primitives (PLAN 5.3). The frame is 1728 wide with 20 / 32 / 20 px outer padding; inside it
 * `Container` sets the measure:
 *   content  the 12-column block (1045 px at 1440), the default;
 *   reading  690 px (FAQ, steps, prose);
 *   frame    the full frame (full-bleed rows that still keep the outer padding).
 * `Section` adds the vertical rhythm (160 / 120 / 80) and an optional id for in-page links.
 */
type Measure = "content" | "reading" | "frame";

export function Container({
  measure = "content",
  grid = false,
  className,
  style,
  children,
}: {
  measure?: Measure;
  /** a 12-column grid inside the measure (children set `grid-column`) */
  grid?: boolean;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const inner = measure === "reading" ? "v4-reading" : measure === "content" ? "v4-content" : "";
  return (
    <div className="v4-frame" style={style}>
      <div className={[inner, grid ? "v4-grid" : "", className ?? ""].filter(Boolean).join(" ") || undefined}>{children}</div>
    </div>
  );
}

export function Section({
  id,
  measure = "content",
  grid = false,
  flush = false,
  className,
  innerClassName,
  labelledBy,
  style,
  children,
}: {
  id?: string;
  measure?: Measure;
  grid?: boolean;
  /** no vertical padding (a section that sets its own) */
  flush?: boolean;
  className?: string;
  innerClassName?: string;
  /** the id of the section's heading (landmark name) */
  labelledBy?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={[flush ? "" : "v4-section", className ?? ""].filter(Boolean).join(" ") || undefined}
      style={style}
    >
      <Container measure={measure} grid={grid} className={innerClassName}>
        {children}
      </Container>
    </section>
  );
}
