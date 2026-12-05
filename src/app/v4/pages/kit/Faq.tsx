import type { ReactNode } from "react";
import { JsonLd } from "./JsonLd";
import k from "./kit.module.css";
import s from "./Faq.module.css";

export type QA = { q: string; a: string };

/** Questions as native <details> (no script), with the FAQPage JSON-LD built from the same strings. */
export function Faq({ items, title = "Questions", aside }: { items: QA[]; title?: string; aside?: ReactNode }) {
  return (
    <section className={k.section} aria-labelledby="faq-title">
      <div className={k.frame}>
        <div className={`${k.content} ${s.wrap}`}>
          <div>
            <h2 id="faq-title" className={k.h2} data-reveal="heading">{title}</h2>
            {aside ? <div className={k.lineAfter}>{aside}</div> : null}
          </div>
          <div className={s.list}>
            {items.map((it) => (
              <details key={it.q} className={s.row}>
                <summary className={s.q}>
                  {it.q}
                  <svg className={s.chev} viewBox="0 0 14 14" aria-hidden="true"><path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
                </summary>
                <p className={`${k.body} ${s.a}`}>{it.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a } })),
        }}
      />
    </section>
  );
}
