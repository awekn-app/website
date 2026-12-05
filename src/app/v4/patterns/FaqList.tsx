// The FAQ (PLAN.md 3.13): native <details> rows (no JS), height eased where the browser can, and the FAQPage
// JSON-LD built from the same strings so the answers on the page and in search never drift. Server component.
import s from "./patterns.module.css";

export type Faq = { q: string; a: string };

export function FaqList({ items, jsonLd = true }: { items: Faq[]; jsonLd?: boolean }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <>
      <div className={s.faq}>
        {items.map((f) => (
          <details key={f.q} className={s.faqRow}>
            <summary className={s.faqQ}>
              <span>{f.q}</span>
              <svg className={s.faqGlyph} width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M7 1.5v11M1.5 7h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </summary>
            <p className={s.faqA}>{f.a}</p>
          </details>
        ))}
      </div>
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }}
        />
      ) : null}
    </>
  );
}
