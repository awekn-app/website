"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "../ui/Section";
import styles from "./FactRow.module.css";

/**
 * Three true facts in a row (PLAN 3.2). Every 3.5 s the row swaps to the other group. Pauses on hover,
 * off screen and in a hidden tab; under reduced motion it stays on the first group. Every number here
 * is in PLAN section 11 with its source in the app's code.
 */
const GROUPS = [
  ["28 plans, every one cited", "15,052 foods, 1,912 of them brand labels", "Every set saved offline"],
  ["Imports from Hevy and Strong", "Zeno answers in your language", "No ads, ever"],
] as const;
const SWAP_MS = 3500;

export function FactRow() {
  const [group, setGroup] = useState(0);
  const paused = useRef(false);
  const onScreen = useRef(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      onScreen.current = e.isIntersecting;
    });
    if (ref.current) io.observe(ref.current);
    const t = window.setInterval(() => {
      if (paused.current || !onScreen.current || document.hidden) return;
      setGroup((g) => (g + 1) % GROUPS.length);
    }, SWAP_MS);
    return () => {
      window.clearInterval(t);
      io.disconnect();
    };
  }, []);

  return (
    <div className={styles.wrap} ref={ref}>
      <Container>
        <ul
          className={styles.row}
          onPointerEnter={() => (paused.current = true)}
          onPointerLeave={() => (paused.current = false)}
        >
          {GROUPS[0].map((_, i) => (
            <li key={i} className={styles.slot}>
              {GROUPS.map((g, gi) => (
                <span
                  key={gi}
                  className={styles.fact}
                  data-on={gi === group ? "true" : "false"}
                  aria-hidden={gi === group ? undefined : true}
                  style={
                    {
                      "--out-delay": `${i * 60}ms`,
                      "--in-delay": `${200 + i * 60}ms`,
                    } as React.CSSProperties
                  }
                >
                  {g[i]}
                </span>
              ))}
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
