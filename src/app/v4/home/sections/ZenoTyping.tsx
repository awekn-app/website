"use client";
// The "Ask Zeno" field (PLAN.md 3.3): it types a real prompt, holds 1.6 s, erases and types the next. The
// caret blinks on the 1.06 s cycle. It only runs while in view with the tab visible, and pauses on hover.
// Screen readers get the four prompts as a list; calm motion shows that list instead of the typing.

import { useEffect, useRef, useState } from "react";
import { observeLive, useCalm } from "../../ui/motion";
import { ZenoMark } from "./ZenoMark";
import t from "../../patterns/type.module.css";
import s from "./sections.module.css";

const TYPE_MS = 46;
const ERASE_MS = 18;
const HOLD_MS = 1600;
const GAP_MS = 420;

export function ZenoTyping({ prompts }: { prompts: string[] }) {
  const calm = useCalm();
  const ref = useRef<HTMLDivElement>(null);
  const [text, setText] = useState("");
  const live = useRef(false);
  const hover = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || calm) return;
    let p = 0;
    let n = 0;
    let phase: "type" | "hold" | "erase" | "gap" = "type";
    let timer: ReturnType<typeof setTimeout> | null = null;
    const running = () => live.current && !hover.current;

    const tick = () => {
      timer = null;
      if (!running()) return; // resumed by the observer or the pointer
      const full = prompts[p];
      let wait = TYPE_MS;
      if (phase === "type") {
        n += 1;
        setText(full.slice(0, n));
        // a human rhythm: a touch slower after a space or a comma
        const ch = full[n - 1];
        wait = ch === " " ? TYPE_MS + 30 : ch === "," || ch === "." ? TYPE_MS + 140 : TYPE_MS + ((n * 7) % 3) * 9;
        if (n >= full.length) { phase = "hold"; wait = HOLD_MS; }
      } else if (phase === "hold") {
        phase = "erase";
        wait = ERASE_MS;
      } else if (phase === "erase") {
        n -= 1;
        setText(full.slice(0, Math.max(n, 0)));
        wait = ERASE_MS;
        if (n <= 0) { phase = "gap"; wait = GAP_MS; }
      } else {
        p = (p + 1) % prompts.length;
        n = 0;
        phase = "type";
        wait = TYPE_MS;
      }
      timer = setTimeout(tick, wait);
    };
    const kick = () => { if (!timer && running()) timer = setTimeout(tick, TYPE_MS); };

    const stop = observeLive(el, 0.1, (l) => { live.current = l; kick(); });
    const enter = () => { hover.current = true; };
    const leave = () => { hover.current = false; kick(); };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    return () => {
      stop();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      if (timer) clearTimeout(timer);
    };
  }, [calm, prompts]);

  return (
    <div className={s.ask}>
      <ul className={calm ? s.staticPrompts : t.srOnly} aria-label="Things to ask Zeno">
        {prompts.map((q) => (
          <li key={q}>
            {calm ? <ZenoMark size={18} className={s.fieldMark} /> : null}
            {q}
          </li>
        ))}
      </ul>
      {calm ? null : (
        <div ref={ref} className={s.field} aria-hidden="true">
          <ZenoMark size={22} className={s.fieldMark} />
          <span className={s.fieldText}>
            {text}
            <span className={s.caret} />
            {text ? null : <span className={s.fieldPlaceholder}>Ask Zeno</span>}
          </span>
        </div>
      )}
    </div>
  );
}
