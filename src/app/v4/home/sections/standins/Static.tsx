// STAND-INS (server) for lane 1's Button, StoreCTA, Tray and Footnote. Same names as PLAN.md 9.4.
import Link from "next/link";
import type { ReactNode } from "react";
import { APP_STORE } from "../../../../lib/links";
import s from "./standins.module.css";

export const TOKENS_SCOPE = s.scope;

type ButtonProps = { href: string; variant?: "primary" | "secondary"; children: ReactNode; className?: string };

export function Button({ href, variant = "secondary", children, className }: ButtonProps) {
  const cls = [s.button, variant === "primary" ? s.primary : s.secondary, className].filter(Boolean).join(" ");
  if (href.startsWith("http")) {
    return <a className={cls} href={href}>{children}</a>;
  }
  return <Link className={cls} href={href}>{children}</Link>;
}

/** The heat key. Placement ids feed analytics in lane 1's version. */
export function StoreCTA({ placement, label = "Get Awekn" }: { placement: string; label?: string }) {
  return (
    <a className={`${s.button} ${s.primary}`} href={APP_STORE} data-placement={placement}>
      {label}
    </a>
  );
}

export function Tray({ children, large, className, style }: {
  children?: ReactNode; large?: boolean; className?: string; style?: React.CSSProperties;
}) {
  return (
    <div className={[s.tray, large ? s.trayLg : "", className].filter(Boolean).join(" ")} style={style}>
      {children}
    </div>
  );
}

/** A quiet superscript that links to the numbered source on /science. */
export function Footnote({ n }: { n: number }) {
  return (
    <sup className={s.footnote}>
      <a href={`/science#ref-${n}`} aria-label={`Source ${n}`}>{n}</a>
    </sup>
  );
}
