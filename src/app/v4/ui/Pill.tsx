import type { ReactNode } from "react";
import styles from "./Pill.module.css";

/** A small label chip: `Step 1`, `Pro`. Outlined by default; `filled` sits on graphite. */
export function Pill({ filled = false, className, children }: { filled?: boolean; className?: string; children: ReactNode }) {
  return <span className={[styles.pill, filled ? styles.filled : "", className ?? ""].filter(Boolean).join(" ")}>{children}</span>;
}
