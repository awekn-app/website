import Shell from "../v4/pages/kit/Shell";
import PricingCards from "../v4/pages/PricingCards";
import { Faq } from "../v4/pages/kit/Faq";
import { JsonLd } from "../v4/pages/kit/JsonLd";
import { pageMeta } from "../v4/pages/kit/seo";
import limits from "../../content/limits.json";
import { SITE } from "../lib/links";
import { PLAN_COUNT } from "../v4/pages/plans";
import { ZENO_FREE_ANSWERS, ZENO_PRO_MESSAGES } from "../v4/pages/zeno";
import k from "../v4/pages/kit/kit.module.css";
import s from "../v4/pages/Pricing.module.css";

const { pro, freeCaps: caps, freeWindowDays: W } = limits;

export const metadata = pageMeta({
  title: "Pricing",
  description: `Free to log, for as long as you lift. Pro is US$${pro.monthly} a month or US$${pro.yearly} a year: your full history, deeper analytics, route planning and Zeno in your own words.`,
  path: "/pricing",
});

const FREE = [
  "Unlimited logging",
  `The last ${W} days of history`,
  `${caps.splits} splits you can create`,
  `${caps.customExercises} custom exercises`,
  `${caps.mealPlans} meal plan`,
  `${ZENO_FREE_ANSWERS} ready-made Zeno answers a month`,
  "Export your data every 30 days",
];
const PRO = [
  "Your full history",
  "Deeper analytics",
  "Route planning and run analysis",
  "Powerlifting tools",
  "Copy splits from the community",
  `Zeno in your own words, ${ZENO_PRO_MESSAGES} messages a month`,
];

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

export default function PricingPage() {
  return (
    <Shell placement="/pricing">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: "Awekn Pro",
          url: `${SITE}/pricing`,
          offers: [
            { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD" },
            { "@type": "Offer", name: "Pro monthly", price: pro.monthly.toFixed(2), priceCurrency: "USD" },
            { "@type": "Offer", name: "Pro yearly", price: pro.yearly.toFixed(2), priceCurrency: "USD" },
          ],
        }}
      />
      <section className={s.hero}>
        <div className={k.frame}>
          <div className={k.content}>
            <h1 className={`${s.h1} ${k.heroIn}`}>Free to log, for as long as you lift.</h1>
            <p className={`${k.lead} ${s.line} ${k.heroIn2}`}>Pro adds your full history, deeper analytics, route planning, powerlifting tools and more Zeno.</p>
            <div className={k.heroIn3}>
              <PricingCards monthly={pro.monthly} yearly={pro.yearly} free={FREE} pro={PRO} windowDays={W} />
              <p className={`${k.caption} ${s.note}`}>Prices shown in US dollars. The App Store shows the price in your currency.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={k.section} aria-labelledby="compare-title">
        <div className={k.frame}>
          <div className={k.content}>
            <h2 id="compare-title" className={k.h2} data-reveal="heading" style={{ marginBottom: "var(--head-gap)" }}>Free and Pro, line by line.</h2>
            <div className={s.compare}>
              {GROUPS.map((g) => (
                <table key={g.name} className={s.table}>
                  <thead>
                    <tr><th scope="col">{g.name}</th><th scope="col">Free</th><th scope="col">Pro</th></tr>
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
        title="Pricing questions"
        items={[
          { q: "Is there a free trial?", a: "No. The free plan has no time limit, so you can use Awekn as long as you like before you decide on Pro." },
          { q: "Can I cancel any time?", a: "Yes. Cancel in your App Store subscriptions. Pro stays on until the end of the period you paid for." },
          { q: "What happens to my data if I cancel?", a: `Nothing is deleted. History older than ${W} days is hidden on the free plan and comes back when you return to Pro. You can still export it every 30 days.` },
          { q: "Is there a family plan?", a: "No. Pro is for one account." },
          { q: "Why do prices differ by country?", a: "Each App Store country has its own price, shown in your currency before you subscribe." },
        ]}
      />
    </Shell>
  );
}
