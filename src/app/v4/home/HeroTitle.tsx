"use client";

import { useEffect, useRef, useState } from "react";
import { HERO_FEATURES } from "./heroFeatures";
import styles from "./Hero.module.css";

/**
 * The headline with its two living slots (PLAN 3.1, Mobbin's inline icons). After the title settles
 * the slots open between the words (260 ms) and a graphite tile pops into each (440 ms overshoot).
 * Every 3.2 s one slot shows the next feature (tracker, Zeno, runs, food, records), alternating; each
 * tile is a key that shows the next one now, and pressing it stops the cycle for good (the visitor has
 * taken over: WCAG 2.2.2). The cycle also pauses on hover and focus, off screen and in a hidden tab.
 * The keys keep one name ("Show the next feature"), so nothing a screen reader hears changes by itself. Under reduced motion the tiles are simply there and never cycle. Below 768 px the
 * slots are not drawn (the line breaks badly); the hero shows a static row instead.
 */
const CYCLE_MS = 3200;
const OPEN_AFTER_MS = 650;
const N = HERO_FEATURES.length;

export function HeroTitle({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const [slots, setSlots] = useState<[number, number]>([0, 1]);
  const turn = useRef(0);
  const paused = useRef(false);
  const stopped = useRef(false);
  const onScreen = useRef(true);
  const ref = useRef<HTMLHeadingElement>(null);

  const advance = (which: 0 | 1) =>
    setSlots((s) => {
      const other = s[which === 0 ? 1 : 0];
      let next = (s[which] + 1) % N;
      if (next === other) next = (next + 1) % N;
      return which === 0 ? [next, s[1]] : [s[0], next];
    });

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setOpen(true);
      return;
    }
    const t = window.setTimeout(() => setOpen(true), OPEN_AFTER_MS);
    const io = new IntersectionObserver(([e]) => {
      onScreen.current = e.isIntersecting;
    });
    if (ref.current) io.observe(ref.current);
    const tick = window.setInterval(() => {
      if (stopped.current || paused.current || !onScreen.current || document.hidden) return;
      advance(turn.current as 0 | 1);
      turn.current = turn.current === 0 ? 1 : 0;
    }, CYCLE_MS);
    return () => {
      window.clearTimeout(t);
      window.clearInterval(tick);
      io.disconnect();
    };
  }, []);

  // split the headline around the two slots: "... Smartest [] Gym and Fitness [] App"
  const parts = splitHeadline(text);

  const slot = (which: 0 | 1) => {
    const f = HERO_FEATURES[slots[which]];
    return (
      <span className={styles.slot} data-open={open ? "true" : "false"}>
        <button
          type="button"
          className={styles.tileKey}
          aria-label="Show the next feature"
          tabIndex={open ? 0 : -1}
          onClick={() => {
            stopped.current = true;
            advance(which);
          }}
        >
          <span key={f.key} className={styles.tile} data-feature={f.key} aria-hidden="true">
            {f.glyph}
          </span>
        </button>
      </span>
    );
  };

  return (
    <h1
      ref={ref}
      className={`t-display ${styles.title}`}
      aria-label={text}
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      {parts[0]}
      {slot(0)}
      <br className={styles.break} />
      {parts[1]}
      {slot(1)}
      {parts[2]}
    </h1>
  );
}

function splitHeadline(text: string): [string, string, string] {
  const a = text.indexOf(" Gym");
  const b = text.lastIndexOf(" App");
  if (a < 0 || b < 0 || b < a) return [text, "", ""];
  // the spaces stay outside the slots, so the words never touch a tile
  return [text.slice(0, a + 1), text.slice(a + 1, b + 1), text.slice(b + 1)];
}
