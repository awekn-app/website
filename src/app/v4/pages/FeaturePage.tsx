import { Footnote } from "../ui";
import { StickyScroller } from "../patterns/StickyScroller";
import { PhoneTray } from "../patterns/PhoneTray";
import Shell from "./kit/Shell";
import { PageHero } from "./kit/Hero";
import { Faq } from "./kit/Faq";
import { AskZeno, ScienceLine, MoreInAwekn } from "./kit/Blocks";
import { Breadcrumbs } from "./kit/JsonLd";
import { shown } from "../ui/clips";
import type { Feature, FeaturePage as Page } from "./features";
import k from "./kit/kit.module.css";
import z from "./Zeno.module.css";

/**
 * The deep feature page (4.1): hero with the lead clip, the sticky scroller, a footnoted science line where true,
 * one Ask Zeno open loop, the questions, More in Awekn, and the closing sheet.
 */
export default function FeaturePage({ feature }: { feature: Feature & { page: Page } }) {
  const p = feature.page;
  // no clip plays twice on a page and no row borrows another feature's screen: a row whose clip is the hero's (or
  // falls back to the same recording), or that has no clip of its own, is left out of the scroller, and its words
  // move into a statement so nothing the page says is lost
  const hero = shown(p.clip);
  const own = (r: Page["rows"][number]): r is Page["rows"][number] & { clip: NonNullable<Page["rows"][number]["clip"]> } =>
    Boolean(r.clip) && shown(r.clip!) !== hero;
  const rows = p.rows.filter(own);
  const said = p.rows.filter((r) => !own(r));
  return (
    <Shell placement={feature.href}>
      <Breadcrumbs trail={[{ name: "Features", path: "/features" }, { name: feature.hubTitle, path: feature.href }]} />
      <PageHero title={p.h1} line={p.line} clip={p.clip} placement={feature.href} caption="Free on iPhone. Android is coming." />

      {said.length ? (
        <section className={k.section}>
          <div className={k.frame}>
            <div className={`${k.content} ${z.statements}`}>
              {said.map((r) => (
                <p key={r.title} className={`${k.h2} ${z.statement}`} data-reveal="heading">
                  {r.title} <span className={z.grey}>{r.line}</span>
                </p>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {rows.length ? (
        <section className={k.section} style={said.length ? { paddingTop: 0 } : undefined} aria-label={p.rowsTitle}>
          <div className={k.frame}>
            <div className={k.content}>
              <StickyScroller
                title={<h2 className={k.h2} data-reveal="heading">{p.rowsTitle}</h2>}
                items={rows.map((r, i) => ({ id: `${feature.slug}-${i}`, heading: r.title, line: r.line, media: <PhoneTray id={r.clip} /> }))}
              />
            </div>
          </div>
        </section>
      ) : null}

      {p.science ? (
        <ScienceLine>
          {p.science.text}
          <Footnote n={p.science.ref} label={p.science.refLabel} /> <span>{p.science.grey}</span>
        </ScienceLine>
      ) : null}

      <AskZeno>{p.ask.lead}</AskZeno>

      <Faq items={p.faq} />
      <MoreInAwekn after={feature.slug} />
    </Shell>
  );
}
