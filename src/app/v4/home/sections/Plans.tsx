// 3.6 Plans, the science section: the library clip on the left; the head and five of its references on the right,
// set like a page of footnotes, so the section is one composed spread with no empty half.
// The counts, numbers and years come from the synced plan catalog (planRefs.ts); each links to its source on /science.
import Link from "next/link";
import { PhoneTray } from "../../patterns/PhoneTray";
import { Head } from "./Head";
import { Button, Reveal } from "../../ui";
import { HOME_REFS, PLAN_COUNT, SOURCE_COUNT } from "./planRefs";
import t from "../../patterns/type.module.css";
import s from "./sections.module.css";

const end = (title: string) => (/[?.!]$/.test(title) ? title : `${title}.`);

export function Plans() {
  return (
    <section className={t.section} id="plans" aria-labelledby="plans-h">
      <div className={t.frame}>
        <div className={t.content}>
            <div className={s.plansGrid}>
            <Head
              id="plans-h"
              className={s.plansHead}
              title={`${PLAN_COUNT} plans. Every one cites its sources.`}
              line="Push pull legs, upper lower, full body, bring up a muscle, glute focus, and plans for 45 minutes or two days a week. Apply one in a tap; without Pro it uses one of your 3 splits."
              actions={<Button href="/plans">Browse the plans</Button>}
          />
            <Reveal kind="tray" className={s.plansMedia}>
              <PhoneTray id="V14" />
            </Reveal>
            <div className={s.plansRefs}>
              <ol className={s.refs} aria-label="Five of the sources behind the plans">
                {HOME_REFS.map((r) => (
                  <li key={r.key} className={s.ref} data-year={r.year}>
                    <a className={s.refLink} href={`/science#ref-${r.n}`}>
                      <span className={s.refAuthors}>{end(r.authors)}</span> {end(r.title)} {r.journal}.
                    </a>
                  </li>
                ))}
              </ol>
              <p className={`${t.caption} ${s.refsMore}`}>
                <Link className={t.link} href="/science">See all {SOURCE_COUNT} sources</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
