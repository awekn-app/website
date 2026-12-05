// 3.3 The statement, the Ask Zeno field and the drift of real Zeno replies.
import { TwoTone } from "../../patterns/TwoTone";
import { Marquee } from "../../patterns/Marquee";
import { ZenoTyping } from "./ZenoTyping";
import { ZenoStill } from "./ZenoStill";
import type { MediaId } from "./ui";
import t from "../../patterns/type.module.css";
import s from "./sections.module.css";

const PROMPTS = [
  "Why has my bench stalled?",
  "Build me a 4-day split for my cut.",
  "Log 3 eggs and 2 slices of toast.",
  "What did you notice about my last 4 weeks?",
];

// V06 to V09 posters; lane 4 adds four more reply stills to this list when they exist
const STILLS: MediaId[] = ["V06", "V07", "V08", "V09"];

export function Statement() {
  return (
    <section className={t.section} id="one-record" aria-labelledby="statement-h">
      <div className={t.frame}>
        <div className={t.content}>
          <div className={s.statement}>
            <TwoTone
              id="statement-h"
              parts={[
                { text: "One coach reads all of it.", tone: "white" },
                {
                  text: "Your sets, meals, weigh-ins, steps and runs live in one record, so Zeno can tell you why the bar stopped moving.",
                  tone: "grey",
                },
              ]}
            />
          </div>
          <ZenoTyping prompts={PROMPTS} />
        </div>
      </div>
      <div className={s.marqueeWrap}>
        <Marquee label="Replies from Zeno in the app">
          {[...STILLS, ...STILLS].map((id, i) => <ZenoStill key={`${id}-${i}`} id={id} />)}
        </Marquee>
      </div>
    </section>
  );
}
