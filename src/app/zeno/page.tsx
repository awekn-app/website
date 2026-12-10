import Shell from "../v4/pages/kit/Shell";
import { PageHero } from "../v4/pages/kit/Hero";
import { StickyScroller } from "../v4/patterns/StickyScroller";
import { PhoneTray } from "../v4/patterns/PhoneTray";
import { PromptGrid } from "../v4/patterns/PromptGrid";
import { Faq } from "../v4/pages/kit/Faq";
import { MoreInAwekn } from "../v4/pages/kit/Blocks";
import { Breadcrumbs } from "../v4/pages/kit/JsonLd";
import { pageMeta } from "../v4/pages/kit/seo";
import { ZENO_FREE_ANSWERS, ZENO_PLAN_LINE, ZENO_PRO_MESSAGES, ZENO_PROMPTS } from "../v4/pages/zeno";
import k from "../v4/pages/kit/kit.module.css";
import s from "../v4/pages/Zeno.module.css";

export const metadata = pageMeta({
  title: "Zeno, your training companion",
  description:
    "Zeno reads every set, meal and weigh-in before it answers. It logs, builds splits and sets goals with Undo, and asks about pain before it touches your plan.",
  path: "/zeno",
});

const ROWS = [
  { title: "It answers from your numbers.", line: "Ask for more back work. It counts your hard sets over the last 4 weeks, then says what to add and on which day.", clip: "V08" as const },
  { title: "It asks before it logs a meal.", line: "Mention what you ate and it asks to log it. Say yes and it lands in your day, with Undo.", clip: "V07" as const },
  { title: "It remembers.", line: "Tell it once you are vegetarian. Weeks later it answers a dinner question against your own 110 g protein goal.", clip: "V09" as const },
];

export default function ZenoPage() {
  return (
    <Shell placement="/zeno">
      <Breadcrumbs trail={[{ name: "Zeno", path: "/zeno" }]} />
      <PageHero
        big
        title="Zeno"
        line="Your training companion. It knows every set."
        clip="V06"
        placement="/zeno"
        caption={`On the free plan, Zeno answers ${ZENO_FREE_ANSWERS} ready-made questions a month.`}
      />

      <section className={k.section}>
        <div className={k.frame}>
          <div className={k.content}>
            <p className={`${k.h2} ${s.statement}`} data-reveal="heading">
              It reads first. <span className={s.grey}>Sets, meals, weigh-ins, steps and supplements, before it says a word.</span>
            </p>
          </div>
        </div>
      </section>

      <section className={k.section} style={{ paddingTop: 0 }} aria-label="What Zeno does">
        <div className={k.frame}>
          <div className={k.content}>
            <StickyScroller
              title={<h2 className={k.h2} data-reveal="heading">Watch it work.</h2>}
              items={ROWS.map((r) => ({ id: `zeno-${r.clip}`, heading: r.title, line: r.line, media: <PhoneTray id={r.clip} /> }))}
            />
          </div>
        </div>
      </section>

      <section className={k.section} style={{ paddingTop: 0 }} aria-label="How Zeno thinks">
        <div className={k.frame}>
          <div className={`${k.content} ${s.pair}`}>
            <div className={s.pairItem}>
              <h2 className={k.h3} data-reveal="heading">It asks about the pain before it touches the plan.</h2>
              <p className={k.body}>Which lift, since when, how it feels. One question at a time, then it changes the plan.</p>
            </div>
            <div className={s.pairItem}>
              <h2 className={k.h3} data-reveal="heading">It notices.</h2>
              <p className={k.body}>A stalled lift, a slipping protein average, a missed week. You hear about it once, calmly.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={k.section} style={{ paddingTop: 0 }} aria-labelledby="ask-title">
        <div className={k.frame}>
          <div className={k.content}>
            <div className={s.gridHead}>
              <h2 id="ask-title" className={k.h2} data-reveal="heading">Ask it anything about your training.</h2>
              <p className={k.lead} data-reveal="line">Try questions like these. It answers from your own sets, meals and weigh-ins.</p>
            </div>
            <PromptGrid prompts={ZENO_PROMPTS} />
            <p className={`${k.caption} ${s.after}`}>{ZENO_PLAN_LINE}</p>
          </div>
        </div>
      </section>

      <section className={k.section} style={{ paddingTop: 0 }}>
        <div className={k.frame}>
          <div className={`${k.content} ${s.memory}`}>
            <p className={k.h2} data-reveal="heading">It remembers.</p>
            <p className={k.lead}>Your injuries, goals and preferences, kept in a memory you can read and edit.</p>
          </div>
        </div>
      </section>

      <Faq
        items={[
          { q: "Is Zeno free?", a: `On the free plan, Zeno answers ${ZENO_FREE_ANSWERS} ready-made questions about your own training each month. Pro lets you ask anything in your own words, up to ${ZENO_PRO_MESSAGES} messages a month.` },
          { q: "What can Zeno change?", a: "It logs sets, past workouts and meals, builds and switches splits, sets goals and marks days. Every change has Undo, and when you only mention something, it asks before it logs it." },
          { q: "Can I use Zeno today?", a: "Yes. Zeno is in the Awekn app now for everyone 18 and over, on the free plan and on Pro." },
          { q: "Can I see what Zeno remembers?", a: "Yes. Your injuries, goals and preferences are kept in Zeno memory in Settings, where you can read and edit them." },
          { q: "Does Zeno know my plan?", a: "Yes. It reads the plan you applied, along with your sets, food, weight, steps and supplements." },
          { q: "Is Zeno a doctor?", a: "No. With pain it asks questions first and adjusts your training carefully, and it tells you when something needs a professional." },
        ]}
      />
      <MoreInAwekn after="zeno" />
    </Shell>
  );
}
