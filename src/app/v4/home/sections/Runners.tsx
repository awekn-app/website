// 3.9 Runners (the second audience, people who run with Strava), straight after Zeno: a question and its answer, the
// reason to keep runs here (one record, and Zeno sees both), what is free and what is Pro, beside a full-size tray
// that plays a real run: the route replaying on the map (V18), then the same run's splits, pace and best efforts (V17).
import { TwoTone } from "../../patterns/TwoTone";
import { ScreenVideo } from "../../ui/ScreenVideo";
import { Button, Reveal } from "../../ui";
import t from "../../patterns/type.module.css";
import p from "../../patterns/patterns.module.css";
import s from "./sections.module.css";

export function Runners() {
  return (
    <section className={t.section} id="runs" aria-labelledby="runs-h">
      <div className={t.frame}>
        <div className={t.content}>
          <div className={`${t.grid12} ${s.split} ${s.runSplit}`}>
            <Reveal kind="tray" className={s.runMedia}>
              <div className={p.phoneTray}>
                <ScreenVideo ids={["V18", "V17"]} />
              </div>
            </Reveal>
            <div className={`${s.runCopy} ${s.head}`}>
              <TwoTone
                id="runs-h"
                tight
                parts={[
                  { text: "Run too?", tone: "grey" },
                  { text: "Your runs live next to your lifts.", tone: "white" },
                ]}
              />
              <Reveal as="p" kind="line" delay={120} className={t.lead}>
                Record runs, walks and rides with GPS for free, in the same record as your training, so Zeno sees the
                long run next to leg day. Replay any route on its map.
              </Reveal>
              <p className={`${t.caption} ${s.runnersPro}`}>
                Pro adds splits, grade-adjusted pace and route planning. Export any run as GPX.
              </p>
              <div className={s.actions}>
                <Button href="/features/runs">See runs</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
