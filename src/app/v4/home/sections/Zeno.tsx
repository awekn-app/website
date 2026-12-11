// 3.3 + 3.5 Zeno, in one section: the claim beside the sequenced clips, then what people ask it and, plainly,
// what you get without Pro.
import { PromptGrid } from "../../patterns/PromptGrid";
import { Head } from "./Head";
import { ZenoSequence } from "./ZenoSequence";
import { Button, Reveal } from "../../ui";
import { ZENO_PLAN_LINE, ZENO_PROMPTS } from "../../pages/zeno";
import t from "../../patterns/type.module.css";
import s from "./sections.module.css";

export function Zeno() {
  return (
    <section className={`${t.section} ${s.endsOnText}`} id="zeno" aria-labelledby="zeno-h">
      <div className={t.frame}>
        <div className={t.content}>
          <div className={`${t.grid12} ${s.split}`}>
            <div className={s.splitCopy}>
              <Head
                id="zeno-h"
                title="Zeno knows your training."
                line="Your sets, meals, weigh-ins, steps and runs live in one record. Zeno reads it before it answers, shows which numbers it used, and anything it changes comes with Undo."
                actions={<Button href="/zeno">Meet Zeno</Button>}
              />
            </div>
            <Reveal kind="tray" className={s.splitMedia}>
              <ZenoSequence ids={["V07", "V06", "V08"]} />
            </Reveal>
          </div>
          <div className={s.promptBlock}>
            <Reveal as="h3" className={`${t.h3} ${s.promptTitle}`}>Ask it about your own training.</Reveal>
            <PromptGrid prompts={ZENO_PROMPTS} />
            <p className={`${t.caption} ${s.promptCaption}`}>{ZENO_PLAN_LINE}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
