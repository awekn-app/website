// Two tones at the h2 size (PLAN.md 3.3, 3.9, 3.11): a white claim and a grey second voice. Server component.
import type { ElementType } from "react";
import { Reveal } from "../home/sections/ui";
import t from "./type.module.css";
import s from "./patterns.module.css";

export type Tone = "white" | "grey";

export function TwoTone({
  parts,
  as = "h2",
  align = "left",
  tight = false,
  className,
  id,
}: {
  id?: string;
  parts: { text: string; tone: Tone }[];
  as?: ElementType;
  align?: "left" | "center";
  /** no gap between the two voices (a question and its answer) */
  tight?: boolean;
  className?: string;
}) {
  return (
    <Reveal
      as={as}
      id={id}
      className={[t.h2, s.twoTone, tight ? s.twoToneTight : "", align === "center" ? t.center : "", className]
        .filter(Boolean)
        .join(" ")}
    >
      {parts.map((p) => (
        <span key={p.text} className={s[`tone-${p.tone}`]}>
          {p.text}
        </span>
      ))}
    </Reveal>
  );
}
