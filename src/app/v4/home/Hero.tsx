import { Button, ButtonRow } from "../ui/Button";
import { Lead } from "../ui/Heading";
import { Container } from "../ui/Section";
import { ScreenVideo } from "../ui/ScreenVideo";
import { StoreCTA } from "../ui/StoreCTA";
import { COMPANION, HEADLINE, STORE_CAPTION, WHAT_IT_DOES } from "../ui/copy";
import { HERO_FEATURES } from "./heroFeatures";
import { HeroTitle } from "./HeroTitle";
import styles from "./Hero.module.css";

/**
 * The home hero (PLAN 3.1). The headline is fixed and carries its companion line. The tray shows
 * the live workout screen (V01, media priority 1) with the home screen and a Zeno reply about the week as stills at
 * the sides (clips the rest of the page does not use). Each side is cut under its own header, like the centre, so
 * the first fold shows each screen's content, never a status bar over black.
 * Nothing here waits on JavaScript: the title, line and tray come into focus by CSS on first paint.
 */
const STATIC_ROW = ["tracker", "zeno", "food", "runs"] as const;

export function Hero() {
  return (
    <section className={styles.hero} aria-label="Awekn">
      <Container>
        <div className={styles.copy}>
          <HeroTitle text={HEADLINE} />
          <Lead reveal={false} className={`${styles.sub} ${styles.in2}`}>{COMPANION}</Lead>
          <p className={`t-body ${styles.does} ${styles.in2}`}>{WHAT_IT_DOES}</p>
          <ul className={`${styles.row} ${styles.in3}`} aria-label="In the app">
            {STATIC_ROW.map((k) => {
              const f = HERO_FEATURES.find((x) => x.key === k)!;
              return (
                <li key={k} className={styles.rowItem}>
                  <span className={styles.tile} data-feature={k} aria-hidden="true">
                    {f.glyph}
                  </span>
                  <span className={styles.rowLabel}>{f.short}</span>
                </li>
              );
            })}
          </ul>
          <ButtonRow center className={`${styles.actions} ${styles.in3}`}>
            <StoreCTA placement="hero" />
            <Button href="/zeno">Meet Zeno</Button>
          </ButtonRow>
          <p className={`t-caption ${styles.caption} ${styles.in3}`}>{STORE_CAPTION}</p>
        </div>
      </Container>
      <Container className={styles.stage}>
        <div className={`${styles.tray} ${styles.trayIn}`}>
          <div className={`${styles.side} ${styles.left}`}>
            <ScreenVideo id="V28" still />
          </div>
          <div className={styles.centre}>
            <ScreenVideo id="V01" priority />
          </div>
          <div className={`${styles.side} ${styles.right}`}>
            <ScreenVideo id="V29" still />
          </div>
        </div>
      </Container>
    </section>
  );
}
