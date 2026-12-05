// 3.5 Zeno: the split with the sequenced clips, then the prompt grid.
import { PromptGrid } from "../../patterns/PromptGrid";
import { Head } from "./Head";
import { ZenoSequence } from "./ZenoSequence";
import { Button, Reveal } from "../../ui";
import t from "../../patterns/type.module.css";
import s from "./sections.module.css";

const PROMPTS = [
  "Why has my bench stalled for three weeks?",
  "My left shoulder hurts on incline press. What should I change?",
  "Build me a 4-day split. I can train Monday, Tuesday, Thursday and Friday.",
  "Log what I ate: a chicken rice bowl and a protein shake.",
  "Am I eating enough protein on training days?",
  "What did you notice about my last 4 weeks?",
];

export function Zeno() {
  return (
    <section className={t.section} id="zeno" aria-labelledby="zeno-h">
      <div className={t.frame}>
        <div className={t.content}>
          <div className={`${t.grid12} ${s.split}`}>
            <div className={s.splitCopy}>
              <Head
                id="zeno-h"
                title="Zeno knows your training."
                line="It reads every set, meal and weigh-in before it answers. It does the work, and asks before it writes anything."
                actions={<Button href="/zeno">Meet Zeno</Button>}
              />
            </div>
            <Reveal kind="tray" className={s.splitMedia}>
              <ZenoSequence ids={["V06", "V07", "V08"]} />
            </Reveal>
          </div>
          <div className={s.promptBlock}>
            <PromptGrid prompts={PROMPTS} />
            <p className={`${t.caption} ${s.promptCaption}`}>Try Zeno free on your own data every month.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
