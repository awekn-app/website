import { StoreCTA } from "../../v4/ui";
import { notFound } from "next/navigation";
import Shell from "../../v4/pages/kit/Shell";
import { Breadcrumbs, JsonLd } from "../../v4/pages/kit/JsonLd";
import { MoreInAwekn } from "../../v4/pages/kit/Blocks";
import { pageMeta } from "../../v4/pages/kit/seo";
import { PLANS, plan, source, daysLine, minutesLine, repsLine, restLine, muscleName, type SitePlan } from "../../v4/pages/plans";
import { SITE } from "../../lib/links";
import k from "../../v4/pages/kit/kit.module.css";
import h from "../../v4/pages/kit/Hero.module.css";
import s from "../../v4/pages/Plans.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return PLANS.map((p) => ({ key: p.key }));
}

export async function generateMetadata({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const p = plan(key);
  if (!p) return {};
  return pageMeta({
    title: `${p.name} workout plan`,
    description: planDescription(p),
    path: `/plans/${p.key}`,
  });
}

const DAY_LETTER: Record<string, string> = { Mon: "M", Tue: "T", Wed: "W", Thu: "T", Fri: "F", Sat: "S", Sun: "S" };

function Week({ p }: { p: SitePlan }) {
  return (
    <div className={s.week} aria-label="The week">
      {p.calendar.map((week, wi) => (
        <div key={wi} className={s.weekRow}>
          {week.map((d) => {
            const day = p.days[d.dayNumber - 1];
            const kind = d.type === "workout" ? s.dotWork : d.type === "rest_active" ? s.dotActive : s.dotRest;
            return (
              <div key={d.weekday} className={s.day}>
                <span className={`${s.dot} ${kind}`} aria-hidden="true">{DAY_LETTER[d.weekday]}</span>
                <span>{d.type === "workout" ? day?.name ?? "Training" : d.type === "rest_active" ? "Active rest" : "Rest"}</span>
              </div>
            );
          })}
        </div>
      ))}
      {p.calendar.length > 1 ? <p className={`${k.caption} ${k.center}`}>{p.cycleNote}</p> : null}
    </div>
  );
}

export default async function PlanPage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const p = plan(key);
  if (!p) notFound();

  const workouts = p.days.map((d, i) => ({ ...d, n: i + 1 })).filter((d) => d.type === "workout");
  // the same day can repeat in a cycle (Push A twice): show each named day once
  const seen = new Set<string>();
  const uniqueWorkouts = workouts.filter((d) => (seen.has(d.name) ? false : (seen.add(d.name), true)));
  const activity = p.days.find((d) => d.type === "rest_active")?.activity;
  const muscles = Object.entries(p.perMuscle).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
  const refs = p.refs.map((r) => source(r)).filter((r): r is NonNullable<typeof r> => Boolean(r));

  return (
    <Shell placement={`/plans/${p.key}`}>
      <Breadcrumbs trail={[{ name: "Plans", path: "/plans" }, { name: p.name, path: `/plans/${p.key}` }]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ExercisePlan",
          name: p.name,
          description: p.pitch,
          url: `${SITE}/plans/${p.key}`,
          activityFrequency: daysLine(p),
          exerciseType: "Strength training",
          citation: refs.map((r) => r.reference),
        }}
      />

      <section className={h.hero}>
        <div className={k.frame}>
          <div className={`${k.content} ${h.copy}`}>
            <h1 className={`${h.h1} ${k.heroIn}`}>{p.name}</h1>
            <p className={`${k.lead} ${h.line} ${k.heroIn2}`}>{p.pitch}</p>
            <div className={`${s.meta} ${k.heroIn2}`}>
              <span>{daysLine(p)}</span>
              <span>{minutesLine(p)} a session</span>
              <span>{p.equipment.join(", ").replace(/^./, (c) => c.toUpperCase())}</span>
            </div>
            <div className={`${k.actions} ${k.center} ${k.heroIn3}`}>
              <StoreCTA placement={`page:/plans/${p.key}`} />
            </div>
            <p className={`${k.caption} ${k.heroIn3}`} style={{ marginTop: 16 }}>Apply it in a tap in the app.</p>
          </div>
          <div className={k.heroIn3}><Week p={p} /></div>
        </div>
      </section>

      <section className={k.section} aria-labelledby="days-title">
        <div className={k.frame}>
          <div className={k.content}>
            <h2 id="days-title" className={k.h2} data-reveal="heading" style={{ marginBottom: "var(--head-gap)" }}>Every session, set by set.</h2>
            <div className={s.days}>
              {uniqueWorkouts.map((d) => (
                <article key={d.name} className={s.dayCard}>
                  <div className={s.dayHead}>
                    <h3 className={k.title}>{d.name}</h3>
                    <span className={s.dayN}>{d.lifts.length} lifts</span>
                  </div>
                  <ul className={s.lifts} role="list">
                    {d.lifts.map((l, i) => (
                      <li key={`${l.name}-${i}`} className={s.lift}>
                        <span className={s.liftName}>{l.name}</span>
                        <span className={s.liftSets}>{repsLine(l)}</span>
                        <span className={s.liftNote}>{l.note ?? ""}</span>
                        <span className={s.liftRest}>Rest {restLine(l.rest)}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            {activity ? <p className={`${k.caption} ${s.restDays}`}>On active rest days: {activity.replace(/^Optional light activity: /, "").replace(/^./, (c) => c.toLowerCase())}</p> : null}
          </div>
        </div>
      </section>

      <section className={k.section} style={{ paddingTop: 0 }} aria-labelledby="why-title">
        <div className={k.frame}>
          <div className={`${k.content} ${s.why}`}>
            <h2 id="why-title" className={k.h2} data-reveal="heading">Why this works</h2>
            <div>
              <p className={s.whyText}>{p.why}</p>
              {p.honestNote ? <p className={s.whyText}>{p.honestNote}</p> : null}
              <ul className={s.muscles} aria-label="Hard sets per muscle each week">
                {muscles.map(([m, v]) => (
                  <li key={m} className={s.muscle}><span>{muscleName(m)}</span><b>{v}</b></li>
                ))}
              </ul>
              <p className={k.caption} style={{ marginTop: 12 }}>Hard sets per muscle each week. A lift counts one set for the muscle it trains most and half a set for each helper.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={k.section} style={{ paddingTop: 0 }} aria-labelledby="refs-title">
        <div className={k.frame}>
          <div className={`${k.content} ${s.why}`}>
            <h2 id="refs-title" className={k.h2} data-reveal="heading">The sources</h2>
            <ol className={s.refs}>
              {refs.map((r) => (
                <li key={r.key} className={s.ref}>
                  <a className={s.refN} href={`/science#ref-${r.n}`} aria-label={`Source ${r.n} on the science page`}>{r.n}</a>
                  <span className={s.refText}>
                    {r.reference.replace(/\s*doi:\s*\S+$/i, "").replace(/\s*https?:\/\/\S+.*$/, "")}{" "}
                    {r.url ? <a href={r.url} className={k.link} rel="noopener">{r.doi ? `doi:${r.doi}` : "Link"}</a> : null}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={k.sectionTight}>
        <div className={k.frame}>
          <div className={`${k.content} ${s.apply}`}>
            <p className={k.h2} data-reveal="heading">Apply {p.name} in a tap.</p>
            <p className={`${k.lead} ${k.lineAfter}`}>It becomes your split, with every session and rest day in place.</p>
            <div className={`${k.actions} ${k.center}`}>
              <StoreCTA placement={`apply:/plans/${p.key}`} />
              <a href="/plans" className={`${k.link}`} style={{ marginLeft: 12 }}>All plans</a>
            </div>
          </div>
        </div>
      </section>

      <MoreInAwekn after="plans" />
    </Shell>
  );
}

/** The plan's meta description, kept to 160 characters so search shows it whole: the pitch, then as much of the
 *  schedule line as fits. */
function planDescription(p: SitePlan) {
  const tries = [
    `${p.pitch} ${daysLine(p)}, ${minutesLine(p)} a session, with every set and its sources.`,
    `${p.pitch} ${daysLine(p)}, ${minutesLine(p)} a session.`,
    p.pitch,
  ];
  return tries.find((t) => t.length <= 160) ?? p.pitch;
}
