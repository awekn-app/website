"use client";
// STAND-IN for lane 1's motion helpers. "Calm" = reduced motion, Save-Data or a 2g connection
// (PLAN.md 6.4): no video plays by itself, no reveals, no marquee, no typing, no parallax.

import { useSyncExternalStore } from "react";

type NetInfo = { saveData?: boolean; effectiveType?: string };

function readCalm(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  const c = (navigator as Navigator & { connection?: NetInfo }).connection;
  if (c?.saveData) return true;
  if (c?.effectiveType === "2g" || c?.effectiveType === "slow-2g") return true;
  return false;
}

function subscribe(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export function isCalm(): boolean {
  return readCalm();
}

/** Server and first client render say "not calm"; the real value follows on hydration. */
export function useCalm(): boolean {
  return useSyncExternalStore(subscribe, readCalm, () => false);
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
