import { Footnote } from "../ui";
import { StickyScroller } from "../patterns/StickyScroller";
import { PhoneTray } from "../patterns/PhoneTray";
import Shell from "./kit/Shell";
import { PageHero } from "./kit/Hero";
import { Faq } from "./kit/Faq";
import { AskZeno, ScienceLine, MoreInAwekn } from "./kit/Blocks";
import { Breadcrumbs } from "./kit/JsonLd";
import type { Feature, FeaturePage as Page } from "./features";
import k from "./kit/kit.module.css";

/**
 * The deep feature page (4.1): hero with the lead clip, the sticky scroller, a footnoted science line where true,
 * one Ask Zeno open loop, the questions, More in Awekn, and the closing sheet.
 */
export default function FeaturePage({ feature }: { feature: Feature & { page: Page } }) {
  const p = feature.page;
  return (
    <Shell placement={feature.href}>
      <Breadcrumbs trail={[{ name: "Features", path: "/features" }, { name: feature.hubTitle, path: feature.href }]} />
      <PageHero title={p.h1} line={p.line} clip={p.clip} placement={feature.href} caption="Free on iPhone. Android is coming." />

      <section className={k.section} aria-label={p.rowsTitle}>
        <div className={k.frame}>
          <div className={k.content}>
            <StickyScroller
              title={<h2 className={k.h2} data-reveal="heading">{p.rowsTitle}</h2>}
              items={p.rows.map((r, i) => ({ id: `${feature.slug}-${i}`, heading: r.title, line: r.line, media: <PhoneTray id={r.clip} /> }))}
            />
          </div>
        </div>
      </section>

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
