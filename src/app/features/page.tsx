import { ScreenVideo } from "../v4/ui";
import Shell from "../v4/pages/kit/Shell";
import { PageHero } from "../v4/pages/kit/Hero";
import { FEATURES } from "../v4/pages/features";
import { pageMeta } from "../v4/pages/kit/seo";
import k from "../v4/pages/kit/kit.module.css";
import s from "../v4/pages/Hub.module.css";

export const metadata = pageMeta({
  title: "Features",
  description:
    "Everything in Awekn: the workout tracker, Zeno, 28 cited plans, analytics, food, runs, steps, body, powerlifting, community, import and the web app.",
  path: "/features",
});

const LEAD = 4;

function cta(slug: string, title: string) {
  if (slug === "zeno") return "Meet Zeno";
  if (slug === "plans") return "Browse the plans";
  return `See the ${title.toLowerCase()}`;
}

export default function FeaturesHub() {
  const lead = FEATURES.slice(0, LEAD);
  const rest = FEATURES.slice(LEAD);
  return (
    <Shell placement="/features">
      <PageHero
        title="Everything in Awekn."
        line="One app for the gym, the kitchen and the road, in the order lifters use it."
        placement="/features"
        caption="Free on iPhone. Android is coming."
      />

      <section className={k.section} aria-label="The core">
        <div className={k.frame}>
          <ul className={`${k.content} ${s.rows}`} role="list">
            {lead.map((f, i) => (
              <li key={f.slug} className={s.row}>
                <div className={s.rowCopy}>
                  <h2 className={k.h3}>{f.hubTitle}</h2>
                  <p className={k.body}>{f.hubLine}</p>
                  <a href={f.href} className={`${k.link} ${s.rowLink}`}>{cta(f.slug, f.hubTitle)}</a>
                </div>
                {/* the first row's tray is on screen at load on a phone (the page's LCP): it shows at once, its poster
                    fetched at high priority, never waiting on the reveal script */}
                <div className={s.rowMedia} data-reveal={i === 0 ? undefined : "tray"}>
                  <div className={s.rowScreen}><ScreenVideo id={f.hubClip} priority={i === 0} /></div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={k.section} aria-labelledby="rest-title" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <div className={k.frame}>
          <div className={k.content}>
            <h2 id="rest-title" className={`${k.h2} ${k.center} ${s.gridHead}`} data-reveal="heading">Everything else, in the same record.</h2>
            <ul className={s.grid} role="list">
              {rest.map((f) => (
                <li key={f.slug}>
                  <a href={f.href} className={s.card}>
                    <div className={s.cardCopy}>
                      <h3 className={k.title}>{f.word}</h3>
                      <p className={k.caption}>{f.tile}</p>
                    </div>
                    <div className={s.cardMedia}>
                      {f.slug === "web" ? (
                        // the web app's real Splits page (clips.ts STILLS.V24), a desktop screen standing in the card
                        <div className={s.cardDesk}><ScreenVideo id={f.hubClip} pauseKey={false} /></div>
                      ) : (
                        <div className={s.cardScreen}><ScreenVideo id={f.hubClip} pauseKey={false} /></div>
                      )}
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </Shell>
  );
}
