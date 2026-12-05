import { preload } from "react-dom";
import { MEDIA } from "../media.generated";
import { Button, ButtonRow } from "../ui/Button";
import { Lead } from "../ui/Heading";
import { Container } from "../ui/Section";
import { ScreenVideo } from "../ui/ScreenVideo";
import { StoreCTA } from "../ui/StoreCTA";
import { COMPANION, HEADLINE, STORE_CAPTION } from "../ui/copy";
import { HERO_FEATURES } from "./heroFeatures";
import { HeroTitle } from "./HeroTitle";
import styles from "./Hero.module.css";

/**
 * The home hero (PLAN 3.1). The headline is fixed and carries its companion line. The tray shows
 * the live workout screen (V01, media priority 1) with Zeno and the finish as stills at the sides.
 */
const STATIC_ROW = ["tracker", "zeno", "runs", "records"] as const;

export function Hero() {
  const hero = MEDIA.V01;
  if (hero.ready) preload(hero.poster, { as: "image", fetchPriority: "high" });

  return (
    <section className={styles.hero} aria-label="Awekn">
      <Container>
        <div className={styles.copy}>
          <HeroTitle text={HEADLINE} />
          <Lead className={styles.sub}>{COMPANION}</Lead>
          <div className={styles.row} aria-hidden="true">
            {STATIC_ROW.map((k) => {
              const f = HERO_FEATURES.find((x) => x.key === k)!;
              return (
                <span key={k} className={styles.tile} data-feature={k}>
                  {f.glyph}
                </span>
              );
            })}
          </div>
          <ButtonRow center className={styles.actions}>
            <StoreCTA placement="hero" />
            <Button href="/zeno">Meet Zeno</Button>
          </ButtonRow>
          <p className={`t-caption ${styles.caption}`}>{STORE_CAPTION}</p>
        </div>
      </Container>
      <Container className={styles.stage}>
        <div className={styles.tray} data-reveal="tray">
          <div className={`${styles.side} ${styles.left}`}>
            <ScreenVideo id="V06" still />
          </div>
          <div className={styles.centre}>
            <ScreenVideo id="V01" priority />
          </div>
          <div className={`${styles.side} ${styles.right}`}>
            <ScreenVideo id="V05" still />
          </div>
        </div>
      </Container>
    </section>
  );
}
