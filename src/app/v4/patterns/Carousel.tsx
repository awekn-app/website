"use client";
// A calm carousel (PLAN.md 3.8): native scroll-snap, two round arrow keys, no autoplay. The first slide starts on
// the content column's left edge (the line every heading sits on) and the row bleeds off the right of the screen.
// The slide on that edge plays its clip; the others hold their posters. Keyboard: the track is focusable and takes
// Left / Right.

import { useEffect, useRef, useState } from "react";
import { ScreenVideo } from "../ui/ScreenVideo";
import { isCalm } from "../ui/motion";
import type { MediaId } from "../media.generated";
import s from "./patterns.module.css";
import t from "./type.module.css";

/** focus: the share of the screen's height cut off above the tray (0 shows the top of the screen) */
export type Slide = { id: MediaId; caption: string; focus?: number };

export function Carousel({ slides, label }: { slides: Slide[]; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const edge = el.scrollLeft + parseFloat(getComputedStyle(el).paddingLeft);
      let best = 0;
      let bestD = Infinity;
      Array.from(el.children).forEach((c, i) => {
        const n = c as HTMLElement;
        const d = Math.abs(n.offsetLeft - edge);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      setIndex(best);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read); };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const go = (i: number) => {
    const el = track.current;
    const n = el?.children[i] as HTMLElement | undefined;
    if (!el || !n) return;
    const left = n.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft);
    el.scrollTo({ left, behavior: isCalm() ? "auto" : "smooth" });
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(Math.min(index + 1, slides.length - 1)); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(Math.max(index - 1, 0)); }
  };

  return (
    <div className={s.carousel} role="region" aria-roledescription="carousel" aria-label={label}>
      <div ref={track} className={s.carouselTrack} tabIndex={0} onKeyDown={onKey}>
        {slides.map((sl, i) => (
          <div
            key={sl.id}
            className={s.carouselSlide}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}: ${sl.caption}`}
            data-active={i === index}
          >
            <div className={s.phoneTray} style={{ "--focus": sl.focus ?? 0 } as React.CSSProperties}>
              <ScreenVideo id={sl.id} still={i !== index} />
            </div>
            <p className={s.carouselCaption} aria-hidden="true">{sl.caption}</p>
          </div>
        ))}
      </div>
      <div className={t.frame}>
      <div className={`${t.content} ${s.carouselKeys}`}>
        <button type="button" className={s.carouselKey} onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button type="button" className={s.carouselKey} onClick={() => go(index + 1)} disabled={index === slides.length - 1} aria-label="Next">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      </div>
    </div>
  );
}
