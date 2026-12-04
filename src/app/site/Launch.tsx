import { existsSync } from "node:fs";
import { join } from "node:path";
import { Mark } from "./brand/Brand";
import { Phone, type Screen } from "./Phone";
import s from "./Launch.module.css";

/**
 * The three chapters that sell what launches (relaunch-ultra gap hunt P7 item 10): Zeno, coming from Hevy or Strong,
 * and the community. Every line is something the app does today, in its own words:
 *  - Zeno is the companion inside Awekn, never "an AI coach"; the claims are the ones the launch copy was held to
 *    (reads the log, logs with Undo and waits for a tap on bigger changes, keeps a health fact only on Save, replies
 *    in the language you write in, not a doctor). No vendor names, no price, no "unlimited"; typing to Zeno is named as Pro (the free tier is ready questions).
 *  - Import: Hevy's and Strong's CSV exports, opened in Awekn (app/import/hevy.tsx, strong.tsx).
 *  - The community: posts, follows, comments, messages and groups, with the privacy choices the app enforces.
 */

/* ── Zeno ─────────────────────────────────────────────────────────────── */

/** typing to Zeno is Pro (free is a set of ready questions): the line says so quietly, before anyone installs */
export const ZENO_LINE = "Zeno is the companion that knows your record. Start with its ready questions; with Pro, ask in your own words why a lift stalled, what to eat tonight, or log a meal in a sentence.";

const ZENO_POINTS: readonly { name: string; line: string }[] = [
  { name: "Reads your log first", line: "Training, food, body and recovery, read before it answers. Plain words, your own numbers." },
  { name: "Does the logging", line: "With Pro, say what you ate or lifted and it is logged, with Undo. Bigger changes, like a new plan, wait for your tap." },
  { name: "Remembers what you tell it", line: "A goal, the days you can train. It asks before keeping anything else, and you can see, change or delete every fact." },
  { name: "Speaks your language", line: "It replies in the language you write in." },
  { name: "Not a doctor", line: "Zeno is built not to diagnose, and points you to a professional." },
];

export function ZenoChapter() {
  return (
    <section className={s.room} id="zeno" aria-labelledby="zeno-title">
      <div className={s.words}>
        <p className={s.eyebrow}>Zeno, inside Awekn</p>
        <h2 className={`${s.title} chrome-type`} id="zeno-title">Ask your training anything.</h2>
        <p className={s.line}>{ZENO_LINE}</p>
        <ul className={s.points}>
          {ZENO_POINTS.map((p) => (
            <li key={p.name} className={s.point}>
              <span className={s.pointName}>{p.name}</span>
              <span className={s.pointLine}>{p.line}</span>
            </li>
          ))}
        </ul>
      </div>
      <figure className={s.plate} aria-label="A sample conversation with Zeno">
        <div className={s.head}>
          <Mark className={s.headMark} />
          <span className={s.headName}>
            <span className={s.headTitle}>Zeno</span>
            <span className={s.headSub}>reads your Awekn log</span>
          </span>
        </div>
        <p className={s.you}>why has my bench stalled?</p>
        <div className={s.reply}>
          <p>Your bench has sat at <span className={s.n}>82.5 kg</span> for 5 for three weeks. In the same three weeks your chest got <span className={s.n}>6</span> hard sets a week, down from <span className={s.n}>11</span>.</p>
          <p>Bring chest back to 10 sets this week and keep the weight where it is.</p>
        </div>
        <p className={s.you}>log 200 g grilled chicken breast for lunch</p>
        <div className={s.receipt}>
          <span className={s.receiptWords}>
            <span className={s.receiptTitle}>Logged to lunch</span>
            <span className={s.receiptRow}>Chicken breast, grilled · 200 g</span>
            <span className={s.receiptNums}><span className={s.n}>296</span> kcal · <span className={s.n}>64</span> g protein</span>
          </span>
          <span className={s.undo} aria-hidden="true">Undo</span>
        </div>
        <figcaption className={s.caption}>A sample conversation. Zeno answers from your own log.</figcaption>
      </figure>
    </section>
  );
}

/* ── coming from Hevy or Strong ───────────────────────────────────────── */

export function SwitchBand() {
  return (
    <section className={s.band} id="switch" aria-labelledby="switch-title">
      <div className={s.bandInner}>
        <div className={s.words}>
          <p className={s.eyebrow}>Coming from Hevy or Strong?</p>
          <h2 className={`${s.title} chrome-type`} id="switch-title">Bring every set with you.</h2>
          <a className={s.link} href="/hevy-alternative">How the move works</a>
        </div>
        <ol className={s.steps}>
          <li className={s.step}>Export your workouts from Hevy or Strong as a CSV file.</li>
          <li className={s.step}>Open the file in Awekn: every workout, set and record comes across, with your bodyweight from Hevy.</li>
          <li className={s.step}>Lifts it does not know by name are matched for you, and you check the list before anything is saved.</li>
        </ol>
      </div>
    </section>
  );
}

/* ── the community ────────────────────────────────────────────────────── */

const COMMUNITY_POINTS: readonly { name: string; line: string }[] = [
  { name: "Workouts as posts", line: "Share a session with its sets and records, straight from the finish screen. Never ads in the feed." },
  { name: "Follow, comment, message", line: "Follow the lifters you learn from, talk under a post, or take it to a message." },
  { name: "Groups", line: "Train with your gym, your team or your friends, with a board and a chat of your own." },
  { name: "Your rules", line: "A private account, who can comment and who can message you. Block or mute anyone, report what crosses a line." },
];

/** the community's real screens, once captured into public/app (the chapter stands on its words until then) */
const SCREENS: readonly Screen[] = ["community", "community-post"];

export function CommunityChapter() {
  const shots = SCREENS.filter((sc) => existsSync(join(process.cwd(), "public", "app", `${sc}.webp`)));
  return (
    <section className={s.room} id="community" aria-labelledby="community-title">
      <div className={s.words}>
        <p className={s.eyebrow}>The community</p>
        <h2 className={`${s.title} chrome-type`} id="community-title">People who lift.</h2>
        <p className={s.line}>A feed of real training from people who take it seriously. It is there when you want it, and out of the way when you do not.</p>
        <ul className={s.points}>
          {COMMUNITY_POINTS.map((p) => (
            <li key={p.name} className={s.point}>
              <span className={s.pointName}>{p.name}</span>
              <span className={s.pointLine}>{p.line}</span>
            </li>
          ))}
        </ul>
      </div>
      {shots.length ? (
        <div className={s.phones}>
          {shots.map((sc) => <Phone key={sc} screen={sc} sizes="(min-width: 980px) 250px, 44vw" className={s.phone} />)}
        </div>
      ) : null}
    </section>
  );
}
