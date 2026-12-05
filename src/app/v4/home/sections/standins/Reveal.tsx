"use client";
// STAND-IN for lane 1's Reveal: the one entrance language (PLAN.md 6.1). Headings come into focus
// (opacity .15, blur 8, translateY .25em, 700 ms expo-out, once at 20% visible); trays blur in without a
// translate (800 ms). Server HTML is the end state, so nothing is hidden without JS, and an element that is
// already on screen at hydration is left alone (no flash).

import { useEffect, useRef, type ReactNode, type ElementType } from "react";
import { isCalm } from "./motion";
import s from "./standins.module.css";

let io: IntersectionObserver | null = null;
function observer() {
  if (io) return io;
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        (e.target as HTMLElement).dataset.reveal = "in";
        io?.unobserve(e.target);
      }
    },
    { threshold: 0.2 },
  );
  return io;
}

export function Reveal({
  as: Tag = "div",
  kind = "heading",
  delay = 0,
  className,
  children,
  id,
}: {
  as?: ElementType;
  kind?: "heading" | "line" | "tray";
  delay?: number;
  className?: string;
  children: ReactNode;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || isCalm()) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return; // already seen: leave it
    el.dataset.reveal = "pending";
    const o = observer();
    o.observe(el);
    return () => o.unobserve(el);
  }, []);
  return (
    <Tag
      ref={ref}
      id={id}
      className={[s.reveal, className].filter(Boolean).join(" ")}
      data-kind={kind}
      style={delay ? ({ ["--reveal-delay" as string]: `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
