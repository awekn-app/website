"use client";

import { useState } from "react";
import { Wordmark } from "./brand/Brand";
import styles from "./Footer.module.css";

/**
 * The footer's easter egg (PLAN 3.14, P2): each giant letter is a key; pressing one drops five
 * monochrome plates (20, 15, 10, 5 and 2.5) that fall on a gravity curve, bounce twice and rest on the
 * edge under that letter. CSS keyframes only, no physics library. Hidden under reduced motion.
 */
// the letters' spans along the wordmark's 1836-unit width (from v4/ui/brand/paths.ts)
const LETTERS = [
  { ch: "A", from: 0, to: 503 },
  { ch: "w", from: 461, to: 912 },
  { ch: "e", from: 922, to: 1222 },
  { ch: "k", from: 1249, to: 1533 },
  { ch: "n", from: 1555, to: 1836 },
] as const;
const W = 1836;
// plate diameters as a share of the giant word's width (a 20 kg disc is 450 mm, the rest scale down)
const PLATES = [
  { kg: "20", d: 0.088 },
  { kg: "15", d: 0.078 },
  { kg: "10", d: 0.064 },
  { kg: "5", d: 0.046 },
  { kg: "2.5", d: 0.037 },
] as const;

type Drop = { key: number; letter: number };

export function PlateDrop() {
  const [drops, setDrops] = useState<Drop[]>([]);

  const drop = (letter: number) => {
    setDrops((prev) => [...prev.filter((d) => d.letter !== letter), { key: Date.now(), letter }].slice(-5));
  };

  return (
    <div className={styles.giant}>
      <Wordmark tone="current" className={styles.word} />
      <div className={styles.letters}>
        {LETTERS.map((l, i) => {
          const left = i === 0 ? 0 : (LETTERS[i - 1].to + l.from) / 2;
          const right = i === LETTERS.length - 1 ? W : (l.to + LETTERS[i + 1].from) / 2;
          return (
            <button
              key={l.ch}
              type="button"
              className={styles.letter}
              style={{ width: `${((right - left) / W) * 100}%` }}
              aria-label={`Drop plates from the letter ${l.ch}`}
              onClick={() => drop(i)}
            />
          );
        })}
      </div>
      <div className={styles.plates} aria-hidden="true">
        {drops.map((d) => {
          const l = LETTERS[d.letter];
          const centre = (l.from + l.to) / 2 / W;
          const total = PLATES.reduce((s, p) => s + p.d, 0) + 0.004 * (PLATES.length - 1);
          let x = centre - total / 2;
          return PLATES.map((p, j) => {
            const left = x;
            x += p.d + 0.004;
            return (
              <div
                key={`${d.key}-${p.kg}`}
                className={styles.plate}
                style={
                  {
                    left: `${left * 100}%`,
                    width: `calc(var(--giant-w) * ${p.d})`,
                    height: `calc(var(--giant-w) * ${p.d})`,
                    "--d": `calc(var(--giant-w) * ${p.d})`,
                    "--fall": "calc(var(--giant-w) * 0.3)",
                    "--delay": `${j * 70}ms`,
                  } as React.CSSProperties
                }
              >
                <span>{p.kg}</span>
              </div>
            );
          });
        })}
      </div>
    </div>
  );
}
