import type { ReactNode } from "react";
import { Closing } from "./Closing";
import { Footer } from "./Footer";
import { Nav } from "./Nav";
import styles from "./PageShell.module.css";

/**
 * Every page's frame: the skip link, the nav, the black sheet holding <main> and the closing sheet,
 * then the curtain footer. Pass `closing={false}` to end without it (legal pages), or an object to
 * change its placement id, title, line or secondary key.
 */
export function PageShell({
  children,
  closing = true,
}: {
  children: ReactNode;
  closing?: boolean | React.ComponentProps<typeof Closing>;
}) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <div className={styles.sheet}>
        <main id="main" className={styles.main} tabIndex={-1}>
          {children}
          {closing ? <Closing {...(typeof closing === "object" ? closing : {})} /> : null}
        </main>
      </div>
      <Footer />
    </>
  );
}
