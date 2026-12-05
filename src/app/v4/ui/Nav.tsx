"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Wordmark } from "./brand/Brand";
import { Button } from "./Button";
import { StoreCTA } from "./StoreCTA";
import { LOGIN, MENU_GROUPS, NAV_LINKS } from "./nav.data";
import styles from "./Nav.module.css";

/**
 * The nav (PLAN section 2 and 3.0). Desktop: the wordmark, Features, Zeno, Plans, Pricing, Log in
 * and the heat pill "Get Awekn". Mobile: the wordmark, the heat pill "Get the app" and the menu key.
 * On desktop the pill shows only while no other heat key is on screen (law 2): every in-page StoreCTA carries
 * data-heat, and one IntersectionObserver watches them. Under 900 px it shows always (PLAN 2, the Hevy lesson: the
 * mobile header key is the install).
 */
export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [heatInView, setHeatInView] = useState(true);
  const [narrow, setNarrow] = useState(false);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  // how far "Log in" moves right to stand in the hidden pill's place (its width plus the gap), kept current
  useEffect(() => {
    const pill = pillRef.current;
    const right = rightRef.current;
    if (!pill || !right) return;
    const measure = () => {
      const gap = parseFloat(getComputedStyle(right).columnGap) || 0;
      const ml = parseFloat(getComputedStyle(pill).marginLeft) || 0;
      right.style.setProperty("--pill-shift", `${pill.offsetWidth + gap + ml}px`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(pill);
    return () => ro.disconnect();
  }, []);

  // the scrolled state: a hairline and the floating layer after 8 px
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // a phone keeps the pill at all times
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 899px)");
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const showPill = narrow || !heatInView;

  // one heat per viewport (desktop): watch every in-page heat key
  useEffect(() => {
    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target);
          else visible.delete(e.target);
        }
        setHeatInView(visible.size > 0);
      },
      { rootMargin: `0px 0px 0px 0px` },
    );
    const watched = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll("[data-heat]").forEach((el) => {
        if (watched.has(el)) return;
        watched.add(el);
        io.observe(el);
      });
      // keys that left the DOM (a client navigation) no longer count
      visible.forEach((el) => {
        if (!el.isConnected) visible.delete(el);
      });
      setHeatInView(visible.size > 0);
    };
    scan();
    // a page with no heat key of its own shows the pill at once
    if (!document.querySelector("[data-heat]")) setHeatInView(false);
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  // the menu: a modal dialog (focus stays inside, Esc closes, focus returns to the key)
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        d.close();
        return;
      }
      d.dataset.closing = "true";
      const t = window.setTimeout(() => {
        d.close();
        delete d.dataset.closing;
      }, 100);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  // a navigation closes the menu
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined);

  return (
    <header className={styles.header} data-scrolled={scrolled ? "true" : "false"}>
      <div className="v4-frame" style={{ height: "100%" }}>
        <div className={`v4-content ${styles.bar}`}>
          <Link href="/" className={styles.brand} aria-label="Awekn, home">
            <Wordmark tone="current" className={styles.word} />
          </Link>
          <nav aria-label="Main" className={styles.links}>
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={styles.link} aria-current={current(l.href)}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div ref={rightRef} className={styles.right} data-pill={showPill ? "true" : "false"}>
            <a href={LOGIN} className={`${styles.link} ${styles.login}`}>
              Log in
            </a>
            <div ref={pillRef} className={styles.pill} data-show={showPill ? "true" : "false"} inert={!showPill}>
              <div className={styles.pillInner}>
                <StoreCTA
                  placement="nav"
                  className={styles.pillKey}
                  label={
                    <>
                      <span className={styles.long}>Get Awekn</span>
                      <span className={styles.short}>Get the app</span>
                    </>
                  }
                />
              </div>
            </div>
            <button
              type="button"
              className={styles.menuKey}
              aria-label="Open the menu"
              aria-haspopup="dialog"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
                <path d="M4 8.5h16M4 15.5h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className={styles.sheet}
        data-v4-menu=""
        aria-label="Menu"
        onCancel={(e) => {
          e.preventDefault();
          setOpen(false);
        }}
      >
        <div className={styles.sheetInner}>
          <div className={styles.sheetBar}>
            <Link href="/" className={styles.brand} aria-label="Awekn, home" onClick={() => setOpen(false)}>
              <Wordmark tone="current" className={styles.word} />
            </Link>
            <button type="button" className={styles.menuKey} aria-label="Close the menu" onClick={() => setOpen(false)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <nav aria-label="Menu" className={styles.groups}>
            {MENU_GROUPS.map((g) => (
              <div key={g.title}>
                <p className={styles.groupTitle}>{g.title}</p>
                <ul>
                  {g.links.map((l) => (
                    <li key={l.href}>
                      {l.href.startsWith("/") ? (
                        <Link href={l.href} className={styles.menuLink} aria-current={current(l.href)} onClick={() => setOpen(false)}>
                          {l.label}
                        </Link>
                      ) : (
                        <a href={l.href} className={styles.menuLink} rel="noopener">
                          {l.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <div className={styles.sheetFoot}>
            <Button href={LOGIN} variant="secondary" block>
              Log in
            </Button>
            <StoreCTA placement="menu" label="Get the app" block tabIndex={open ? undefined : -1} />
          </div>
        </div>
      </dialog>
    </header>
  );
}
