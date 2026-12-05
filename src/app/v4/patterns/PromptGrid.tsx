"use client";
// "Ask Zeno anything" (PLAN.md 3.5): text-only prompt cards with a copy key. No icons, no entrance motion.
// The key shows a check for 1.5 s and a polite live region says where to ask it.

import { useEffect, useRef, useState } from "react";
import s from "./patterns.module.css";
import t from "./type.module.css";

const COPIED_MS = 1500;

export function PromptGrid({ prompts, copiedNote = "Copied. Ask it in the app." }: { prompts: string[]; copiedNote?: string }) {
  const [copied, setCopied] = useState<number | null>(null);
  const [note, setNote] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const copy = async (i: number) => {
    try {
      await navigator.clipboard.writeText(prompts[i]);
    } catch {
      return; // no clipboard (insecure context): say nothing rather than claim a copy
    }
    setCopied(i);
    setNote("");
    // a fresh string each time so the region announces a repeat copy
    requestAnimationFrame(() => setNote(copiedNote));
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), COPIED_MS);
  };

  return (
    <>
      <ul className={s.prompts}>
        {prompts.map((p, i) => (
          <li key={p} className={s.prompt}>
            <p className={s.promptText}>{p}</p>
            <button
              type="button"
              className={s.copyKey}
              data-copied={copied === i}
              onClick={() => copy(i)}
              aria-label={`Copy: ${p}`}
            >
              {copied === i ? (
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <path d="M2.5 7.4 5.6 10.4 11.5 3.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <rect x="4.6" y="4.6" width="7.4" height="7.4" rx="1.8" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M9.4 2.6V2.4A1.4 1.4 0 0 0 8 1H3.4A1.4 1.4 0 0 0 2 2.4V7a1.4 1.4 0 0 0 1.4 1.4h.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              )}
              <span aria-hidden="true">{copied === i ? "Copied" : "Copy"}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className={t.srOnly} role="status" aria-live="polite">{note}</p>
    </>
  );
}
