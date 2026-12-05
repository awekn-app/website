"use client";
// A fanned stack of three real run stills (PLAN.md 3.9) that drifts up to 24 px against the scroll: transform only,
// one rAF per frame at most, passive listener, and nothing at all when motion is calm. The stills are cut from the
// raw captures by scripts/video/still.sh, so the two stacks show six different run screens.

import { useEffect, useRef } from "react";
import { useCalm } from "../../ui/motion";
import s from "./sections.module.css";

const DRIFT = 24;

export type RunStill = { src: string; label: string };

export function FannedStack({ stills, direction, className }: { stills: RunStill[]; direction: 1 | -1; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useCalm();

  useEffect(() => {
    const el = ref.current;
    // the drift is a desktop detail: below 1200 px the stacks sit above and below the copy, static
    if (!el || calm || !window.matchMedia("(min-width: 1200px)").matches) return;
    let raf = 0;
    let inView = false;
    const apply = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // -1 when the stack's centre is at the bottom of the viewport, 1 at the top
      const p = Math.max(-1, Math.min(1, (vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2)));
      el.style.transform = `translate3d(0, ${(p * DRIFT * direction).toFixed(2)}px, 0)`;
    };
    const onScroll = () => { if (inView && !raf) raf = requestAnimationFrame(apply); };
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) onScroll(); });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
      el.style.transform = "";
    };
  }, [calm, direction]);

  return (
    <div ref={ref} className={[s.stack, className].filter(Boolean).join(" ")} aria-hidden="true">
      {stills.slice(0, 3).map((st) => (
        <figure key={st.src} className={s.stackCard}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={st.src} alt="" loading="lazy" decoding="async" width={360} height={783} />
        </figure>
      ))}
    </div>
  );
}
