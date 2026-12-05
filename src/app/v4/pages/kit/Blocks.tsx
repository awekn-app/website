import type { ReactNode } from "react";
import { ScreenVideo } from "../../ui";
import { FEATURES, type FeatureSlug } from "../features";
import k from "./kit.module.css";
import s from "./Blocks.module.css";

/** A page's one "Ask Zeno" open loop (4.1 step 4). */
export function AskZeno({ children }: { children: ReactNode }) {
  return (
    <section className={k.sectionTight}>
      <div className={k.frame}>
        <div className={`${k.content} ${s.loop}`}>
          <p className={s.loopText} data-reveal="heading">{children}</p>
          <a href="/zeno" className={k.link}>Meet Zeno</a>
        </div>
      </div>
    </section>
  );
}

/** A footnoted science line (4.1 step 3). */
export function ScienceLine({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <section className={k.sectionTight}>
      <div className={k.frame}>
        <div className={`${k.content} ${s.science}`}>
          <p className={s.scienceText} data-reveal="heading">{children}</p>
          <div className={k.caption}>{aside ?? <a href="/science" className={k.link}>See every source</a>}</div>
        </div>
      </div>
    </section>
  );
}

/** More in Awekn: the next four features in priority order after this one, each with its own real screen. */
export function MoreInAwekn({ after }: { after: FeatureSlug | "zeno" | "plans" | "pricing" | "web" }) {
  const order = FEATURES.map((f) => f.slug);
  const start = Math.max(0, order.indexOf(after as FeatureSlug) + 1);
  const next = [...FEATURES.slice(start), ...FEATURES.slice(0, start)].filter((f) => f.slug !== after).slice(0, 4);
  return (
    <section className={k.section}>
      <div className={k.frame}>
        <div className={k.content}>
          <h2 className={k.h2} data-reveal="heading">More in Awekn</h2>
          <ul className={s.more} role="list">
            {next.map((f) => (
              <li key={f.slug}>
                <a href={f.href} className={s.tile}>
                  <span className={s.tileCopy}>
                    <span className={s.tileTitle}>{f.word}</span>
                    <span className={s.tileLine}>{f.tile}</span>
                  </span>
                  {/* the feature's own screen as a still (no more playing clips on a page that already has two) */}
                  <span className={`${s.tileShot} ${f.slug === "web" ? s.tileShotDesk : ""}`}>
                    <ScreenVideo id={f.hubClip} still smallPoster={f.slug !== "web"} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
