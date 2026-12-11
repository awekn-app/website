import Shell from "../v4/pages/kit/Shell";
import { StoreCTA } from "../v4/ui";
import { Faq } from "../v4/pages/kit/Faq";
import { pageMeta } from "../v4/pages/kit/seo";
import limits from "../../content/limits.json";
import { PLAN_COUNT } from "../v4/pages/plans";
import { ZENO_FREE_ANSWERS, ZENO_PRO_MESSAGES } from "../v4/pages/zeno";
import k from "../v4/pages/kit/kit.module.css";
import s from "../v4/pages/Pricing.module.css";

const { freeCaps: caps, freeWindowDays: W } = limits;

export const metadata = pageMeta({
  title: "Awekn Pro",
  description: "Get Pro in the app: your full history, deeper analytics, route planning, powerlifting tools and Zeno in your own words.",
  path: "/pro",
});

// founder 2026-12-12: a price appears ONLY on the mobile app's paywall, read from the store; this page names no price
// and sends people to the app ("Get Pro in the app").
type Cell = boolean | string;
const GROUPS: Array<{ name: string; rows: Array<[string, Cell, Cell]> }> = [
  {
    name: "Training",
    rows: [
      ["Logging sets and workouts", "Unlimited", "Unlimited"],
      ["Rest timer, records and plate maths", true, true],
      [`The ${PLAN_COUNT} built-in plans`, `Each uses one of your ${caps.splits} splits`, true],
      ["Splits you create", String(caps.splits), "More"],
      ["Custom exercises", String(caps.customExercises), "More"],
    ],
  },
  {
    name: "Zeno",
    rows: [
      ["Ready-made questions about your own data", `${ZENO_FREE_ANSWERS} a month`, true],
      ["Ask anything, in your own words", false, `${ZENO_PRO_MESSAGES} messages a month`],
    ],
  },
  {
    name: "Analytics",
    rows: [
      ["History you can see", `Last ${W} days`, "All of it"],
      ["Sets per muscle this week", true, true],
      ["Muscle month and year views", false, true],
      ["Estimated max trends", false, true],
      ["Consistency year view", false, true],
    ],
  },
  {
    name: "Food",
    rows: [
      ["Food search and logging", true, true],
      ["Meal plans", String(caps.mealPlans), "More"],
      ["Food suggestions that fit what is left of your day", "1 a day", true],
      ["Food insights and your observed maintenance", false, true],
    ],
  },
  {
    name: "Runs",
    rows: [
      ["GPS recording", true, true],
      ["Splits analysis and grade-adjusted pace", false, true],
      ["Route planning", false, true],
      ["Six-month and year charts", false, true],
    ],
  },
  {
    name: "Powerlifting",
    rows: [
      ["Maxes, logging readiness and adding meets", true, true],
      ["Attempt board and meet day", false, true],
      ["Readiness history and insights", false, true],
      ["Stimulus to fatigue breakdown", false, true],
    ],
  },
  {
    name: "Body",
    rows: [
      ["Weight, body fat and tape measurements", true, true],
      ["Progress photos, side by side", true, true],
      ["Proportions, ratios and the body fat trend", false, true],
    ],
  },
  {
    name: "Supplements",
    rows: [
      ["Logging every dose", true, true],
      ["The 6-month view and insights", false, true],
    ],
  },
  {
    name: "Community",
    rows: [
      ["Feed, groups and messages", true, true],
      ["Copy someone else's split", false, true],
      ["The Pro tick", false, true],
    ],
  },
  {
    name: "Data",
    rows: [
      ["Your whole account as a file (JSON)", "Every 30 days", "Anytime"],
      ["PDF report and CSV export", false, true],
      ["Works with no signal", true, true],
      ["Nothing deleted when you stop paying", true, true],
      ["No ads", true, true],
    ],
  },
];

function CellView({ v }: { v: Cell }) {
  if (v === true) return (<><svg className={s.yes} viewBox="0 0 18 18" aria-hidden="true"><path d="M4 9.4l3.2 3.1L14 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg><span className={k.srOnly}>Included</span></>);
  if (v === false) return (<><span className={s.no} aria-hidden="true">None</span><span className={k.srOnly}>Not included</span></>);
  return <>{v}</>;
}

export default function ProPage() {
  return (
    <Shell placement="/pro">
      <section className={s.hero}>
        <div className={k.frame}>
          <div className={k.content}>
            <h1 className={`${s.h1} ${k.heroIn}`}>Get Pro in the app.</h1>
            <p className={`${k.lead} ${s.line} ${k.heroIn2}`}>Pro adds your full history, deeper analytics, route planning, powerlifting tools and more Zeno.</p>
            <div className={k.heroIn3}>
              <StoreCTA placement="page:/pro" />
            </div>
          </div>
        </div>
      </section>

      <section className={k.section} aria-labelledby="compare-title">
        <div className={k.frame}>
          <div className={k.content}>
            <h2 id="compare-title" className={k.h2} data-reveal="heading" style={{ marginBottom: "var(--head-gap)" }}>What Pro adds, line by line.</h2>
            <div className={s.compare}>
              {GROUPS.map((g) => (
                <table key={g.name} className={s.table}>
                  <thead>
                    <tr><th scope="col">{g.name}</th><th scope="col">Without Pro</th><th scope="col">Pro</th></tr>
                  </thead>
                  <tbody>
                    {g.rows.map(([label, f, p]) => (
                      <tr key={label}><th scope="row">{label}</th><td><CellView v={f} /></td><td><CellView v={p} /></td></tr>
                    ))}
                  </tbody>
                </table>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Faq
        title="Pro questions"
        items={[
          { q: "Where do I get Pro?", a: "In the Awekn app. It shows everything Pro adds before you subscribe." },
          { q: "Can I cancel any time?", a: "Yes. Cancel in your App Store subscriptions. Pro stays on until the end of the period you paid for." },
          { q: "What happens to my data if I cancel?", a: `Nothing is deleted. History older than ${W} days is hidden without Pro and comes back when you return to Pro. You can still export it every 30 days.` },
          { q: "Is there a family plan?", a: "No. Pro is for one account." },
        ]}
      />
    </Shell>
  );
}
