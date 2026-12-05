import { Button, ButtonRow } from "./Button";
import { Container } from "./Section";
import { Heading, Lead } from "./Heading";
import { StoreCTA } from "./StoreCTA";
import { COMPANION, HEADLINE } from "./copy";
import styles from "./Closing.module.css";

/**
 * The closing sheet: the headline and its companion line again, and the same two keys as the hero.
 * Deep pages pass their own `placement` (page:<route>) and may swap the secondary key.
 */
export function Closing({
  placement = "closing",
  title = HEADLINE,
  line = COMPANION,
  secondary = { href: "/zeno", label: "Meet Zeno" },
}: {
  placement?: string;
  title?: string;
  line?: string;
  secondary?: { href: string; label: string } | null;
}) {
  return (
    <section className={styles.closing} aria-labelledby="closing-title">
      <Container>
        <div className={styles.inner}>
          <Heading id="closing-title" size="close" className={styles.title}>
            {title}
          </Heading>
          <Lead className={styles.line}>{line}</Lead>
          <ButtonRow center className={styles.actions}>
            <StoreCTA placement={placement} />
            {secondary ? <Button href={secondary.href}>{secondary.label}</Button> : null}
          </ButtonRow>
        </div>
      </Container>
    </section>
  );
}
