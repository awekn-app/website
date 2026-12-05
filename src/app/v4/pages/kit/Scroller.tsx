"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import k from "./kit.module.css";
import s from "./Scroller.module.css";

export type ScrollerRow = { title: string; line: ReactNode };

/**
 * The sticky scroller (3.4, 9.3). The heading whose tray is most in view is the active one (one IntersectionObserver,
 * no scroll handlers); a heading is a button that scrolls to its tray. Every row's words are in the DOM for everyone;
 * on a phone the rows stack (tray, heading, line).
 */
export default function Scroller({
  id,
  intro,
  rows,
  trays,
  foot,
}: {
  id: string;
  intro?: ReactNode;
  rows: ScrollerRow[];
  trays: ReactNode[];
  foot?: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const refs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const ratios = new Map<number, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) ratios.set(Number((e.target as HTMLElement).dataset.i), e.intersectionRatio);
        let best = -1, bestR = 0;
        ratios.forEach((r, i) => { if (r > bestR) { bestR = r; best = i; } });
        if (best >= 0) setActive(best);
      },
      { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  function go(i: number) {
    const el = refs.current[i];
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    setActive(i);
  }

  return (
    <div className={s.wrap}>
      <div className={s.side}>
        {intro ? <div className={s.intro}>{intro}</div> : null}
        <ul className={s.list}>
          {rows.map((r, i) => (
            <li key={r.title}>
              <button
                type="button"
                className={s.head}
                aria-current={active === i ? "true" : undefined}
                aria-controls={`${id}-${i}`}
                onClick={() => go(i)}
              >
                {r.title}
              </button>
              <div className={s.open} data-open={active === i ? "true" : "false"}>
                <div><p className={k.body}>{r.line}</p></div>
              </div>
            </li>
          ))}
        </ul>
        {foot ? <div className={s.foot}>{foot}</div> : null}
      </div>
      <div className={s.trays}>
        {intro ? <div className={s.mobileCopy} style={{ marginTop: 0 }}>{intro}</div> : null}
        {rows.map((r, i) => (
          <div key={r.title} id={`${id}-${i}`} className={s.item} data-i={i} ref={(el) => { refs.current[i] = el; }}>
            <div className={s.tray} data-reveal="tray">
              <div className={s.screen}>{trays[i]}</div>
            </div>
            <div className={s.mobileCopy}>
              <h3 className={k.h3}>{r.title}</h3>
              <p className={k.body}>{r.line}</p>
            </div>
          </div>
        ))}
        {foot ? <div className={s.mobileCopy}>{foot}</div> : null}
      </div>
    </div>
  );
}
