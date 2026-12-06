import type { ReactNode } from "react";
import { FaqList, type Faq as QA } from "../../patterns/FaqList";
import k from "./kit.module.css";
import s from "./Faq.module.css";

export type { QA };

/**
 * A page's questions section: the title on the left on wide screens (the Mobbin pricing FAQ), the shared
 * FaqList on the right (native <details>, with its FAQPage JSON-LD built from the same strings).
 */
export function Faq({ items, title = "Questions, answered.", aside }: { items: QA[]; title?: string; aside?: ReactNode }) {
  return (
    <section className={k.section} aria-labelledby="faq-title">
      <div className={k.frame}>
        <div className={`${k.content} ${s.wrap}`}>
          <div>
            <h2 id="faq-title" className={k.h2} data-reveal="heading">{title}</h2>
            {aside ? <div className={k.lineAfter}>{aside}</div> : null}
          </div>
          <FaqList items={items} />
        </div>
      </div>
    </section>
  );
}
