import Shell from "../v4/pages/kit/Shell";
import { PageHero } from "../v4/pages/kit/Hero";
import { MoreInAwekn, ScienceLine } from "../v4/pages/kit/Blocks";
import { Breadcrumbs, JsonLd } from "../v4/pages/kit/JsonLd";
import { pageMeta } from "../v4/pages/kit/seo";
import { PLANS, SECTIONS, SOURCES, PLAN_COUNT, daysLine, minutesLine } from "../v4/pages/plans";
import { SITE } from "../lib/links";
import k from "../v4/pages/kit/kit.module.css";
import s from "../v4/pages/Plans.module.css";

export const metadata = pageMeta({
  title: "Workout plans that cite their sources",
  description: `${PLAN_COUNT} free built-in workout plans: push pull legs, upper lower, full body, bring up a muscle, glute focus and plans for busy weeks. Every one lists the research it is built on.`,
  path: "/plans",
});

export default function PlansPage() {
  return (
    <Shell placement="/plans">
      <Breadcrumbs trail={[{ name: "Plans", path: "/plans" }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Awekn built-in plans",
          itemListElement: PLANS.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: `${SITE}/plans/${p.key}` })),
        }}
      />
      <PageHero
        title={`${PLAN_COUNT} plans. Every one cites its sources.`}
        line="Push pull legs, upper lower, full body, bring up a muscle, glute focus, and plans for 45 minutes or two days a week. Apply one in a tap."
        clip="V14"
        placement="/plans"
        caption="Free in the app, for everyone."
      />

      <section className={k.section} aria-label="The plans">
        <div className={k.frame}>
          <div className={k.content}>
            {SECTIONS.map((sec) => {
              const list = PLANS.filter((p) => p.section === sec.id);
              return (
                <div key={sec.id} className={s.section} id={sec.id}>
                  <div className={s.sectionHead}>
                    <h2 className={k.h3} data-reveal="heading">{sec.title}</h2>
                    <span className={s.count}>{list.length} plans</span>
                  </div>
                  <ul className={s.list} role="list">
                    {list.map((p) => (
                      <li key={p.key}>
                        <a href={`/plans/${p.key}`} className={s.row}>
                          <span className={s.rowName}>{p.name}</span>
                          <span className={s.rowPitch}>{p.pitch}</span>
                          <span className={s.rowMeta}><span>{daysLine(p)}</span><span>{minutesLine(p)}</span></span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ScienceLine aside={<a href="/science" className={k.link}>See all {SOURCES.length} sources</a>}>
        Built on {SOURCES.length} studies and texts. <span>Volume, frequency, rest and exercise choice, each with its reference.</span>
      </ScienceLine>

      <MoreInAwekn after="plans" />
    </Shell>
  );
}
