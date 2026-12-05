import { ScreenVideo, StoreCTA } from "../../ui";
import type { ReactNode } from "react";
import type { MediaId } from "../../media.generated";
import k from "./kit.module.css";
import s from "./Hero.module.css";

/**
 * A secondary page's hero (4.1 step 1): H1, one line, the heat key (plus at most one more), a caption, and one tray
 * holding the page's lead clip, centred and bleeding off the bottom edge.
 */
export function PageHero({
  title,
  line,
  clip,
  placement,
  extra,
  caption,
  big = false,
  after,
}: {
  title: ReactNode;
  line: ReactNode;
  clip?: MediaId;
  placement: string;
  extra?: ReactNode;
  caption?: ReactNode;
  big?: boolean;
  after?: ReactNode;
}) {
  return (
    <section className={s.hero}>
      <div className={k.frame}>
        <div className={`${k.content} ${s.copy}`}>
          <h1 className={`${s.h1} ${big ? s.h1Big : ""} ${k.heroIn}`}>{title}</h1>
          <p className={`${k.lead} ${s.line} ${k.heroIn2}`}>{line}</p>
          <div className={`${k.actions} ${k.center} ${k.heroIn3}`}>
            <StoreCTA placement={`page:${placement}`} />
            {extra}
          </div>
          {caption ? <p className={`${k.caption} ${s.caption} ${k.heroIn3}`}>{caption}</p> : null}
        </div>
        {after}
        {clip ? (
          <div className={`${k.content} ${s.trayWrap} ${k.heroTray}`}>
            <HeroTray clip={clip} />
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function HeroTray({ clip }: { clip: MediaId }) {
  const desktop = clip === "V24";
  return (
    <div className={`${s.tray} ${desktop ? s.trayDesk : ""}`}>
      <div className={desktop ? s.desk : s.screen}>
        <ScreenVideo id={clip} priority />
      </div>
    </div>
  );
}
