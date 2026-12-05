// 3.9 Runners: a question and its answer, flanked by two fanned stacks of run stills.
import { TwoTone } from "../../patterns/TwoTone";
import { FannedStack } from "./FannedStack";
import { Button, Reveal } from "../../ui";
import t from "../../patterns/type.module.css";
import s from "./sections.module.css";

export function Runners() {
  return (
    <section className={t.section} id="runs" aria-labelledby="runs-h">
      <div className={t.frame}>
        <div className={s.runners}>
          <FannedStack ids={["V16", "V17", "V18", "V19"]} direction={-1} className={s.stackLeft} />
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
              GPS recording with splits, grade-adjusted pace and best efforts. Replay the route as a video. Export GPX.
            </Reveal>
            <div className={s.actions} style={{ marginTop: 12 }}>
              <Button href="/features/runs">See runs</Button>
            </div>
          </div>
          <FannedStack ids={["V18", "V17", "V16", "V19"]} direction={1} className={s.stackRight} />
        </div>
      </div>
    </section>
  );
}
