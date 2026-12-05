// 3.6 Plans, the science section: the library clip, and five of its references set like a page of footnotes.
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
          <Head
            id="plans-h"
            className={t.headGap}
            title={`${PLAN_COUNT} plans. Every one cites its sources.`}
            line="Push pull legs, upper lower, full body, bring up a muscle, glute focus, and plans for 45 minutes or two days a week. Apply one in a tap; on Free it uses one of your 3 splits."
            actions={<Button href="/plans">Browse the plans</Button>}
          />
          <div className={`${t.grid12} ${s.plansGrid}`}>
            <Reveal kind="tray" className={s.plansMedia}>
              <PhoneTray id="V14" />
            </Reveal>
            <div className={s.plansRefs}>
              <ol className={s.refs} aria-label="Five of the sources behind the plans">
                {HOME_REFS.map((r) => (
                  <li key={r.key} className={s.ref} data-n={r.n}>
                    <a className={s.refLink} href={`/science#ref-${r.n}`}>
                      <span className={s.refAuthors}>{end(r.authors)}</span> {end(r.title)} {r.journal}, {r.year}.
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
