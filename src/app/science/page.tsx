import Shell from "../v4/pages/kit/Shell";
import { PageHero } from "../v4/pages/kit/Hero";
import { Breadcrumbs } from "../v4/pages/kit/JsonLd";
import { pageMeta } from "../v4/pages/kit/seo";
import { METHODS, SOURCES, PLANS } from "../v4/pages/plans";
import k from "../v4/pages/kit/kit.module.css";
import s from "../v4/pages/Science.module.css";

export const metadata = pageMeta({
  title: "Sports science you can check",
  description: `Every source behind Awekn's plans and maths, numbered and in full: the RPE chart for estimated maxes, the food data, the WHO activity guideline and the ${SOURCES.length} references the built-in plans are written from.`,
  path: "/science",
});

const PLAN_NAME = new Map(PLANS.map((p) => [p.key, p.name]));

export default function SciencePage() {
  return (
    <Shell placement="/science">
      <Breadcrumbs trail={[{ name: "Science", path: "/science" }]} />
      <PageHero
        title="Sports science you can check."
        line="The research behind Awekn's plans and maths, in full."
        placement="/science"
      />

      <section className={k.section}>
        <div className={k.frame}>
          <div className={k.content}>
            <div className={s.group}>
              <div className={s.groupHead}>
                <h2 className={k.h3} data-reveal="heading">The maths</h2>
                <p className={k.body}>How Awekn turns what you log into numbers.</p>
              </div>
              <ol className={s.list}>
                {METHODS.map((m) => (
                  <li key={m.key} id={`ref-${m.n}`} className={s.item}>
                    <span className={s.n}>{m.n}<span className={s.nTitle}>{m.title}</span></span>
                    <p className={s.text}>
                      <span className={s.methodTitle}>{m.title}</span>
                      <span className={s.methodText}>{m.text}</span>
                      {m.url ? <span className={s.doi} style={{ display: "block" }}><a href={m.url} className={k.link} rel="noopener">The guideline</a></span> : null}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className={s.group}>
              <div className={s.groupHead}>
                <h2 className={k.h3} data-reveal="heading">The plans</h2>
                <p className={k.body}>Every reference the {PLANS.length} built-in plans are written from, most used first.</p>
              </div>
              <ol className={s.list}>
                {SOURCES.map((r) => (
                  <li key={r.key} id={`ref-${r.n}`} className={s.item}>
                    <span className={s.n} id={r.key}>{r.n}<span className={s.nTitle}>{r.short}</span></span>
                    <div>
                      <p className={s.text}>{r.reference.replace(/\s*doi:\s*\S+$/i, "")}</p>
                      {r.doi ? <p className={s.doi}><a href={r.url ?? "#"} className={k.link} rel="noopener">doi:{r.doi}</a></p> : null}
                      <p className={s.used}>
                        Used by {r.plans.length === PLANS.length ? "every plan" : null}
                        {r.plans.length === PLANS.length
                          ? null
                          : r.plans.map((key, i) => (
                              <span key={key}>
                                {i > 0 ? (i === r.plans.length - 1 ? " and " : ", ") : null}
                                <a href={`/plans/${key}`}>{PLAN_NAME.get(key)}</a>
                              </span>
                            ))}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
