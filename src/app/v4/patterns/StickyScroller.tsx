"use client";
// The Mobbin sticky scroller (PLAN.md 3.4): the home tracker, every deep feature page and /zeno. Copy on the left stays put at
// top 120 px; the trays scroll on the right. The heading whose tray is most in view is the active one (one
// IntersectionObserver, no scroll handlers) and opens its line. Each heading is a button that scrolls to its
// tray. Under 768 px the copy follows each tray instead (tray, heading, line); one copy is in the
// accessibility tree at a time because the other is display: none.

import { useEffect, useRef, useState, type ReactNode } from "react";
import { isCalm } from "../ui/motion";
import s from "./patterns.module.css";
import t from "./type.module.css";

export type ScrollerItem = { id: string; heading: string; line: ReactNode; media: ReactNode };

const STEPS = Array.from({ length: 21 }, (_, i) => i / 20);

export function StickyScroller({
  title,
  items,
  caption,
}: {
  title: ReactNode;
  items: ScrollerItem[];
  caption?: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const trays = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ratios = new Map<Element, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) ratios.set(e.target, e.isIntersecting ? e.intersectionRatio : 0);
        let best = -1;
        let bestRatio = 0;
        trays.current.forEach((el, i) => {
          const r = el ? ratios.get(el) ?? 0 : 0;
          if (r > bestRatio) {
            bestRatio = r;
            best = i;
          }
        });
        if (best >= 0) setActive(best);
      },
      { threshold: STEPS },
    );
    for (const el of trays.current) if (el) io.observe(el);
    return () => io.disconnect();
  }, [items.length]);

  const go = (i: number) => {
    const el = trays.current[i];
    if (!el) return;
    setActive(i);
    el.scrollIntoView({ behavior: isCalm() ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className={`${t.grid12} ${s.scroller}`}>
      <div className={s.scrollerCopy}>
        {title}
        <ol className={s.scrollerList}>
          {items.map((it, i) => (
            <li key={it.id} className={s.scrollerItem} data-active={i === active}>
              <h3>
                <button
                  type="button"
                  className={s.scrollerKey}
                  aria-controls={`tray-${it.id}`}
                  aria-current={i === active ? "true" : undefined}
                  onClick={() => go(i)}
                >
                  {it.heading}
                </button>
              </h3>
              <div className={s.scrollerLine}>
                <p className={t.body}>{it.line}</p>
              </div>
            </li>
          ))}
        </ol>
        {caption ? <div className={s.scrollerCaption}>{caption}</div> : null}
      </div>
      <div className={s.scrollerTrays}>
        {items.map((it, i) => (
          <div
            key={it.id}
            id={`tray-${it.id}`}
            ref={(el) => { trays.current[i] = el; }}
            className={s.scrollerTray}
          >
            {it.media}
            <div className={s.scrollerMobileCopy}>
              <h3 className={t.h3}>{it.heading}</h3>
              <p className={t.body}>{it.line}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
