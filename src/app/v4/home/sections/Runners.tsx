// 3.9 Runners (the second audience, people who run with Strava): a question and its answer, the reason to keep runs
// here (one record, and Zeno sees both), what is free and what is Pro, flanked by six real run screens.
import { TwoTone } from "../../patterns/TwoTone";
import { FannedStack, type RunStill } from "./FannedStack";
import { Button, Reveal } from "../../ui";
import t from "../../patterns/type.module.css";
import s from "./sections.module.css";

// left: recording (the run list, a run going live, its route); right: what a run turns into (stats, splits, the fastest)
const RECORDING: RunStill[] = [
  { src: "/v4/still/run-list-360.webp", label: "The cardio list: runs and walks with GPS, distance, pace and steps." },
  { src: "/v4/still/run-live-360.webp", label: "A run recording live on the map." },
  { src: "/v4/still/run-map-360.webp", label: "A finished 19.6 km run on its route map." },
];
const AFTER: RunStill[] = [
  { src: "/v4/still/run-stats-360.webp", label: "The run's distance, pace, moving time, climb and cadence." },
  { src: "/v4/still/run-splits-360.webp", label: "Kilometre splits with pace and climb." },
  { src: "/v4/still/run-fastest-360.webp", label: "Every split, the fastest marked." },
];

export function Runners() {
  return (
    <section className={t.section} id="runs" aria-labelledby="runs-h">
      <div className={t.frame}>
        <div className={s.runners}>
          <FannedStack stills={RECORDING} direction={-1} className={s.stackLeft} />
          <div className={`${s.runnersCopy} ${s.head} ${s.headCenter}`}>
            <TwoTone
              id="runs-h"
              align="center"
              tight
              parts={[
                { text: "Run too?", tone: "grey" },
                { text: "Your runs live next to your lifts.", tone: "white" },
              ]}
            />
            <Reveal as="p" kind="line" delay={120} className={t.lead}>
              Record runs, walks and rides with GPS for free, in the same record as your training, so Zeno sees the
              long run next to leg day.
            </Reveal>
            <p className={`${t.caption} ${s.runnersPro}`}>
              Pro adds splits, grade-adjusted pace and route planning. Export any run as GPX.
            </p>
            <div className={s.actions}>
              <Button href="/features/runs">See runs</Button>
            </div>
          </div>
          <FannedStack stills={AFTER} direction={1} className={s.stackRight} />
        </div>
        <ul className={t.srOnly}>
          {[...RECORDING, ...AFTER].map((st) => <li key={st.src}>{st.label}</li>)}
        </ul>
      </div>
    </section>
  );
}
