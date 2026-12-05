"use client";
// A calm full-bleed drift (PLAN.md 3.3): 48 s linear, edge masks, the content twice so the loop has no gap.
// It runs only while at least 10% in view with the tab visible; it pauses on hover and focus (WCAG 2.2.2)
// and never moves when motion is calm (then it is a plain swipeable row).

import { useEffect, useRef, useState, type ReactNode } from "react";
import { observeLive, useCalm } from "../home/sections/ui";
import s from "./patterns.module.css";

export function Marquee({ children, label, seconds = 48 }: { children: ReactNode; label: string; seconds?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const calm = useCalm();
  useEffect(() => {
    const el = ref.current;
    if (!el || calm) return;
    return observeLive(el, 0.1, setLive);
  }, [calm]);
  return (
    <div
      ref={ref}
      className={s.marquee}
      data-live={live && !calm}
      data-calm={calm}
      role="region"
      aria-label={label}
      style={{ ["--marquee-s" as string]: `${seconds}s` } as React.CSSProperties}
    >
      <div className={s.marqueeTrack}>
        <div className={s.marqueeGroup}>{children}</div>
        <div className={s.marqueeGroup} aria-hidden="true" inert>{children}</div>
      </div>
    </div>
  );
}
