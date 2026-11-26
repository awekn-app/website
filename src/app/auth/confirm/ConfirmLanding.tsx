"use client";

import { useEffect, useRef, useState } from "react";
import { Door, doorStyles as s } from "../../site/Door";
import { StoreLink } from "../../site/Campaign";
import { appLink, confirmWords, readAuthLink, type AuthLinkKind } from "../../lib/authLink";
import { SITE, WEB_APP } from "../../lib/links";

export function ConfirmLanding() {
  const [state, setState] = useState<{ kind: AuthLinkKind; open: string; qr: string | null } | null>(null);

  const first = useRef<{ search: string; hash: string } | null>(null);

  useEffect(() => {
    // read once: the fragment is wiped right after (a second run, React's dev double effect, would see none)
    first.current ??= { search: window.location.search, hash: window.location.hash };
    const { search, hash } = first.current;
    const link = readAuthLink(search, hash);
    const open = appLink(search, hash);
    // the session never sits in the address bar or history once read
    if (hash) history.replaceState(null, "", window.location.pathname + search);
    let live = true;
    // a laptop: a code that opens this same link on the phone (a PKCE code is useless without the phone's own
    // verifier, so it is safe on a screen; a #fragment session is never put in a code)
    const target = link.code ? `${SITE}/auth/confirm?code=${encodeURIComponent(link.code)}${link.type ? `&type=${encodeURIComponent(link.type)}` : ""}` : null;
    if (target) {
      import("qrcode").then((Q) => Q.toString(target, { type: "svg", errorCorrectionLevel: "M", margin: 2, color: { dark: "#050506", light: "#F5F5F7" } }))
        .then((svg) => { if (live) setState({ kind: link.kind, open, qr: svg }); }, () => { if (live) setState({ kind: link.kind, open, qr: null }); });
    }
    setState({ kind: link.kind, open, qr: null });
    return () => { live = false; };
  }, []);

  // the tab says what the page says (the static title cannot know the link)
  const title = state ? confirmWords(state.kind, !!state.qr).title : null;
  useEffect(() => {
    if (!title) return;
    const want = `${title} · Awekn`;
    const keep = () => { if (document.title !== want) document.title = want; };
    keep();
    // the static metadata's <title> commits after this effect (it hydrates in its own boundary) and would put the
    // first state back: hold the tab to what the page shows while it is on screen
    const watch = new MutationObserver(keep);
    watch.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => watch.disconnect();
  }, [title]);

  if (!state) return <Door title="One moment"><p className={s.line}>Reading your link.</p></Door>;
  const w = confirmWords(state.kind, !!state.qr);
  const done = state.kind === "confirmed" || state.kind === "email_changed";
  return (
    <Door title={w.title}>
      <p className={`${s.line} ${s.phoneText}`}>{w.phone}</p>
      <p className={`${s.line} ${s.deskText}`}>{w.desk}</p>
      <div className={s.actions}>
        <span className={s.phoneOnly}>
          <a className={s.primary} href={state.open}>Open Awekn</a>
          <StoreLink className={s.quiet}>Get Awekn on the App Store</StoreLink>
        </span>
        <div className={s.deskOnly}>
          {state.qr && !done ? (
            <>
              <div className={s.qr} role="img" aria-label="Scan with your phone to finish in Awekn" dangerouslySetInnerHTML={{ __html: state.qr }} />
              <p className={s.qrLine}>Scan with your phone to finish in Awekn</p>
            </>
          ) : (
            <a className={s.quiet} href={WEB_APP}>Or use Awekn on the web at app.awekn.com</a>
          )}
        </div>
      </div>
    </Door>
  );
}
