import Link from "next/link";
import { Wordmark } from "./brand/Brand";
import { FOOTER_GROUPS } from "./nav.data";
import { COMPANION, HEADLINE } from "./copy";
import { PlateDrop } from "./PlateDrop";
import styles from "./Footer.module.css";

/**
 * The footer (PLAN 3.14): sticky under the page so the black sheet lifts off it like a curtain. The
 * wordmark and the headline, four columns, the legal line, and the giant Awekn cropped by the bottom edge, whose
 * letters drop plates when pressed (PlateDrop, CSS only, off under reduced motion).
 */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className="v4-frame">
        <div className="v4-content">
          <div className={styles.top}>
            <div className={styles.lockup}>
              <Link href="/" className={styles.brand} aria-label="Awekn, home">
                <Wordmark tone="current" />
              </Link>
              <p className={styles.tagline}>{HEADLINE}. {COMPANION}</p>
            </div>
            <nav aria-label="Footer" className={styles.cols}>
              {FOOTER_GROUPS.map((g) => (
                <div key={g.title}>
                  <p className={styles.colTitle}>{g.title}</p>
                  <ul>
                    {g.links.map((l) => (
                      <li key={l.href}>
                        {l.href.startsWith("/") ? (
                          <Link href={l.href} className={styles.colLink}>
                            {l.label}
                          </Link>
                        ) : l.href === "#privacy-choices" ? (
                          // ProductAnalytics reopens the analytics choice from any [data-privacy-choices] click
                          <a href={l.href} className={styles.colLink} data-privacy-choices>
                            {l.label}
                          </a>
                        ) : (
                          <a href={l.href} className={styles.colLink} rel="noopener">
                            {l.label}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
          <div className={styles.legal}>
            <p>&copy; {year} Venex Labs</p>
            <p>Free on iPhone. Android is coming.</p>
          </div>
        </div>
      </div>
      <div className="v4-frame">
        <PlateDrop />
      </div>
    </footer>
  );
}
