// 3.15 Proof, dormant: real store reviews only. Renders nothing while there are none.
import { Head } from "./Head";
import reviews from "../../../../content/reviews.json";
import t from "../../patterns/type.module.css";
import s from "./sections.module.css";

type Review = { stars: number; quote: string; source: string; date: string };
/** src/content/reviews.json: real store reviews only, never invented. Empty today. */
const REVIEWS = reviews as Review[];

export function Proof() {
  if (REVIEWS.length === 0) return null;
  return (
    <section className={t.section} id="reviews" aria-labelledby="reviews-h">
      <div className={t.frame}>
        <div className={t.content}>
          <Head id="reviews-h" className={t.headGap} title="What lifters say." />
          <ul className={s.reviews}>
            {REVIEWS.map((r) => (
              <li key={`${r.source}-${r.date}-${r.quote.slice(0, 24)}`} className={s.review}>
                <span aria-label={`${r.stars} out of 5 stars`}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <svg key={i} width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M8 1.5l1.9 4 4.4.5-3.3 3 .9 4.3L8 11.1 4.1 13.3l.9-4.3-3.3-3 4.4-.5z" fill={i < r.stars ? "#fff" : "none"} stroke="#fff" strokeWidth="1" />
                    </svg>
                  ))}
                </span>
                <p className={s.reviewQuote}>{r.quote}</p>
                <p className={s.reviewMeta}>{r.source}, {r.date}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
