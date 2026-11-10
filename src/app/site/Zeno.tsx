"use client";

import { useState } from "react";
import { Mark } from "./brand/Brand";
import { roomStyles as r } from "./rooms/Room";
import s from "./Zeno.module.css";

/**
 * THE LAUNCH (app 1.0.14): Zeno, the AI coach, and the food knowledge base behind it.
 *
 * Every claim here is one the app keeps, in the wording the claims checklist allows
 * (awekn docs/zeno/review/COMPLIANCE_PACK.md section 5, the "Use" column; the row numbers are cited
 * beside each line). Lines that must NOT appear until their condition holds:
 *  - anything about handling a crisis or clinician-reviewed safety (row 19): only after the
 *    clinician signs the safety copy and the crisis page is published;
 *  - "every change can be undone", "never changes anything without asking" (rows 21, 22);
 *  - free or unlimited Zeno (row 30), zero data retention (row 11), a list of languages (row 36),
 *    an accuracy number (rows 24, 37), "end to end" anything (row 28).
 * No prices on the site (the founder, 2026-09-28).
 *
 * The thread and the food card are samples drawn in the app's own words: the AI label line
 * (lib/zeno/ui/viewModel.ts AI_LABEL_LINE), the header ("Zeno, your AI coach"), the receipt's Undo,
 * the food sheet's source line, "Not published" and the report's choices and thanks
 * (lib/food/kb/ui/sourceLine.ts). No real brand is named on a sample card.
 */

/* ── Zeno ─────────────────────────────────────────────────────────────────── */

const ZENO_POINTS: readonly { name: string; line: string }[] = [
  // rows 23 and 1
  { name: "Reads your log", line: "Your training, food, body and recovery logs, read before it answers. Plain words, your own numbers." },
  // row 22 (its Use wording), row 21
  { name: "Does the logging", line: "Say what you ate or lifted and it is logged straight away, with Undo. Bigger changes, like a new plan, wait for your tap." },
  // rows 15, 16, 13 (a health fact such as an injury is kept only after a tap on Save)
  { name: "Remembers what you tell it", line: "A goal, the days you can train. It asks before keeping anything else, keeps a health fact like an old injury only when you tap Save, and lets you see, change or delete every fact." },
  // row 36
  { name: "Speaks your language", line: "It replies in the language you write in." },
  // row 17
  { name: "Not a doctor", line: "Zeno is built not to diagnose, and points you to a professional." },
];

/** the receipt's numbers: the site's own chicken row (RoomFuel, 148 kcal and 32 g protein per 100 g), 200 g */
const RECEIPT = { food: "Chicken breast, grilled", amount: "200 g", kcal: 296, protein: 64 };

function Thread() {
  const [undone, setUndone] = useState(false);
  return (
    <div className={`${r.body} ${s.plate}`}>
      <figure className={`${r.card} ${s.thread}`} aria-label="A sample conversation with Zeno">
        <div className={s.threadHead}>
          <Mark className={s.threadMark} />
          <span className={s.threadName}>
            <span className={s.threadTitle}>Zeno</span>
            <span className={s.threadSub}>your AI coach</span>
          </span>
        </div>
        <p className={s.aiLine}>You&apos;re talking with Zeno, Awekn&apos;s AI coach.</p>

        <p className={s.you}>why has my bench stalled?</p>
        <div className={s.reply}>
          <p>
            Your bench has sat at <span className={s.n}>82.5 kg</span> for 5 for three weeks. In the same three weeks your
            chest got <span className={s.n}>6</span> hard sets a week, down from <span className={s.n}>11</span>.
          </p>
          <p>Bring chest back to 10 sets this week and keep the weight where it is.</p>
        </div>

        <p className={s.you}>log 200 g grilled chicken breast for lunch</p>
        <div className={`${r.well} ${s.receipt} ${undone ? s.receiptUndone : ""}`}>
          <div className={s.receiptWords}>
            <p className={s.receiptTitle} aria-live="polite">{undone ? "Undone" : "Logged to lunch"}</p>
            <p className={s.receiptRow}>
              {RECEIPT.food} <span className={s.dot} aria-hidden="true">·</span> {RECEIPT.amount}
            </p>
            <p className={s.receiptNums}>
              <span className={s.n}>{RECEIPT.kcal}</span> kcal <span className={s.dot} aria-hidden="true">·</span>{" "}
              <span className={s.n}>{RECEIPT.protein}</span> g protein
            </p>
          </div>
          <button type="button" className={`${r.chip} ${r.press} ${s.undo}`} onClick={() => setUndone(true)} disabled={undone}>
            Undo
          </button>
        </div>
      </figure>
      <div className={r.foot}>
        <span className={r.note}>A sample conversation. Undo works.</span>
        <button type="button" className={`${r.reset} ${r.press}`} onClick={() => setUndone(false)}>
          Reset
        </button>
      </div>
    </div>
  );
}

export function Zeno() {
  return (
    <section className={s.room} id="zeno" aria-labelledby="zeno-title">
      <header className={s.head}>
        <p className={s.eyebrow}>
          <span className={s.badge}>New</span>
          Zeno, your AI coach
        </p>
        <h2 className={`${s.title} display`} id="zeno-title">
          <span className="chrome-type">Ask your training anything.</span>{" "}
          <span className={s.titleHeat}>Zeno answers from your log.</span>
        </h2>
        <p className={s.lede}>
          An AI coach in the middle of the app. It reads your training and food, answers in plain words, and does the logging when you ask.
        </p>
      </header>
      <ol className={s.points}>
          {ZENO_POINTS.map((p) => (
            <li key={p.name} className={s.point}>
              <span className={s.pointName}>{p.name}</span>
              <span className={s.pointLine}>{p.line}</span>
            </li>
          ))}
      </ol>
      <Thread />
      {/* rows 30, 31, 24, 4, 5, 6, 12, 20; Anthropic named as the processor, as the consent page does
          (components/zeno/consent/consentCopy.ts), with no logo or mark */}
      <p className={s.fine}>
        Zeno is part of Pro, for adults 18 and over, and stays off until you turn it on. It is an AI, not a doctor or a
        dietitian. It runs on an AI model from Anthropic, through our own server. Your data never trains AI models, Zeno
        never sees your photos or your Regimen tracker, and turning it off erases your Zeno history. Long-press any reply to
        report it.
      </p>
    </section>
  );
}

/* ── the food knowledge base ──────────────────────────────────────────────── */

const FOOD_POINTS: readonly { name: string; line: string }[] = [
  { name: "Every food it finds names its source", line: "The brand's own published nutrition and the day it was checked, or the public food table it came from, on the food itself." },
  { name: "Never a made-up zero", line: "A number the brand does not print says Not published. It is never filled in as 0." },
  { name: "Found once, there for everyone", line: "A food found for one person is in the tracker for the next, wherever they are, with the source it came from." },
  { name: "Yours stays yours", line: "A food is stored with no name, no account, nothing that points back to who asked." },
];

/** the report's choices, in the app's order (lib/food/kb/ui/sourceLine.ts, a menu's words) */
const REPORT_CHOICES = ["Numbers don't match the menu", "Wrong name", "Duplicate"] as const;

function FoodCard() {
  const [step, setStep] = useState<"line" | "choices" | "thanks">("line");
  return (
    <div className={`${r.body} ${s.plate}`}>
      <figure className={`${r.card} ${s.food}`} aria-label="A sample food card">
        <div className={s.foodHead}>
          <p className={s.foodName}>Grilled chicken wrap</p>
          <p className={s.foodMeta}>1 wrap <span className={s.dot} aria-hidden="true">·</span> 245 g</p>
        </div>
        <div className={`${r.well} ${s.panel}`}>
          <div className={s.kcal}>
            <span className={s.kcalNum}>412</span>
            <span className={s.kcalUnit}>kcal</span>
          </div>
          <dl className={s.macros}>
            <div><dt>Protein</dt><dd><span className={s.n}>31</span> g</dd></div>
            <div><dt>Carbs</dt><dd><span className={s.n}>44</span> g</dd></div>
            <div><dt>Fat</dt><dd><span className={s.n}>12</span> g</dd></div>
            <div><dt>Sugar</dt><dd><span className={s.n}>4.1</span> g</dd></div>
            <div>
              <dt>Fiber</dt>
              <dd aria-label="Fiber not published by the restaurant">
                <span className={s.dash}>-</span>
                <span className={s.notPublished}>Not published</span>
              </dd>
            </div>
          </dl>
        </div>
        <p className={s.source}>
          From <span className={s.sourceLink}>the restaurant&apos;s published nutrition</span>, checked 2 Nov 2026
        </p>
        <div className={s.report} aria-live="polite">
          {step === "line" ? (
            <button type="button" className={s.reportLine} onClick={() => setStep("choices")}>
              Numbers don&apos;t match the menu?
            </button>
          ) : step === "choices" ? (
            <div className={s.choices} role="group" aria-label="What's wrong with this food?">
              <p className={s.choicesTitle}>What&apos;s wrong with this food?</p>
              {REPORT_CHOICES.map((c) => (
                <button key={c} type="button" className={`${r.chip} ${r.press} ${s.choice}`} onClick={() => setStep("thanks")}>
                  {c}
                </button>
              ))}
            </div>
          ) : (
            <p className={s.thanks}>Thanks. We&apos;ll check the source again.</p>
          )}
        </div>
      </figure>
      <div className={r.foot}>
        <span className={r.note}>A sample food card, in the app&apos;s own words.</span>
        <button type="button" className={`${r.reset} ${r.press}`} onClick={() => setStep("line")}>
          Reset
        </button>
      </div>
    </div>
  );
}

export function FoodKnowledge() {
  return (
    <section className={`${s.room} ${s.flip}`} id="food-knowledge" aria-labelledby="food-knowledge-title">
      <header className={s.head}>
        <p className={s.eyebrow}>
          <span className={s.badge}>New</span>
          The food knowledge base
        </p>
        <h2 className={`${s.title} display`} id="food-knowledge-title">
          <span className="chrome-type">The food you actually eat.</span>{" "}
          <span className={s.titleHeat}>Numbers you can check.</span>
        </h2>
        <p className={s.lede}>
          Tell Zeno about a food Awekn does not know yet, and it looks for the numbers the brand or the restaurant
          publishes itself. Once they check out, the food joins Awekn&apos;s food data, and the next person who eats it
          finds it in the tracker.
        </p>
      </header>
      <ol className={s.points}>
          {FOOD_POINTS.map((p) => (
            <li key={p.name} className={s.point}>
              <span className={s.pointName}>{p.name}</span>
              <span className={s.pointLine}>{p.line}</span>
            </li>
          ))}
      </ol>
      <FoodCard />
    </section>
  );
}
