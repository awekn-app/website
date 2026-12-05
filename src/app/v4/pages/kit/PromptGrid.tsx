"use client";

import { useRef, useState } from "react";
import k from "./kit.module.css";
import s from "./PromptGrid.module.css";

/** Six things to ask Zeno (3.5). The copy key copies the prompt and says so in a polite live region. */
export default function PromptGrid({ prompts }: { prompts: string[] }) {
  const [done, setDone] = useState<number | null>(null);
  const [said, setSaid] = useState("");
  const timer = useRef<number | undefined>(undefined);

  async function copy(i: number) {
    try {
      await navigator.clipboard.writeText(prompts[i]);
      setDone(i);
      setSaid("");
      window.setTimeout(() => setSaid("Copied. Ask it in the app."), 20);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setDone(null), 1500);
    } catch {
      setSaid("Copy is not available here.");
    }
  }

  return (
    <>
      <ul className={s.grid} role="list">
        {prompts.map((p, i) => (
          <li key={p} className={s.card}>
            <p className={s.prompt}>{p}</p>
            <button type="button" className={s.copy} data-done={done === i ? "true" : "false"} onClick={() => copy(i)} aria-label={`Copy: ${p}`}>
              {done === i ? (
                <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7.5l3 3 6-7" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
              ) : (
                <svg viewBox="0 0 14 14" aria-hidden="true"><rect x="4.5" y="4.5" width="7.5" height="7.5" rx="1.8" stroke="currentColor" strokeWidth="1.4" fill="none" /><path d="M9.5 2.5V2.4A1.4 1.4 0 0 0 8.1 1H3.4A1.9 1.9 0 0 0 1.5 2.9v4.7A1.4 1.4 0 0 0 2.9 9h.1" stroke="currentColor" strokeWidth="1.4" fill="none" /></svg>
              )}
              {done === i ? "Copied" : "Copy"}
            </button>
          </li>
        ))}
      </ul>
      <p className={k.srOnly} aria-live="polite">{said}</p>
    </>
  );
}
