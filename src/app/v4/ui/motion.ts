"use client";

import { useSyncExternalStore } from "react";
import { autoplayAllowed } from "./VideoDirector";

/**
 * "Calm" (PLAN 6.4): reduced motion, Save-Data or a 2g connection. Then nothing moves by itself: no
 * video autoplay, no reveals, no marquee, no typing, no parallax. One definition for the whole site,
 * the same one the VideoDirector uses.
 */
export function isCalm(): boolean {
  if (typeof window === "undefined") return false;
  return !autoplayAllowed();
}

function subscribe(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** Server and first client render say "not calm"; the real value follows on hydration. */
export function useCalm(): boolean {
  return useSyncExternalStore(subscribe, isCalm, () => false);
}

/** Calls back with true while the element is at least `threshold` in view and the tab is visible. */
export function observeLive(el: Element, threshold: number, cb: (live: boolean) => void): () => void {
  let inView = false;
  const emit = () => cb(inView && document.visibilityState === "visible");
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) inView = e.isIntersecting && e.intersectionRatio >= threshold;
      emit();
    },
    { threshold: [0, threshold] },
  );
  io.observe(el);
  document.addEventListener("visibilitychange", emit);
  return () => {
    io.disconnect();
    document.removeEventListener("visibilitychange", emit);
  };
}
