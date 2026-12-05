// A section head: the heading comes into focus, its one line follows 120 ms later, then up to two keys.
import type { ReactNode } from "react";
import { Reveal } from "../../ui";
import t from "../../patterns/type.module.css";
import s from "./sections.module.css";

export function Head({
  title,
  line,
  actions,
  align = "left",
  size = "h2",
  className,
  id,
}: {
  id?: string;
  title: ReactNode;
  line?: ReactNode;
  actions?: ReactNode;
  align?: "left" | "center";
  size?: "h2" | "close";
  className?: string;
}) {
  return (
    <div className={[s.head, align === "center" ? s.headCenter : "", className].filter(Boolean).join(" ")}>
      <Reveal as="h2" id={id} className={size === "close" ? t.close : t.h2}>{title}</Reveal>
      {line ? <Reveal as="p" kind="line" delay={120} className={t.lead}>{line}</Reveal> : null}
      {actions ? <div className={s.actions}>{actions}</div> : null}
    </div>
  );
}
