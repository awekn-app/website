"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "../../v4/ui/Button";
import { DoorHead, doorStyles as s } from "../../v4/pages/DoorHead";
import t from "../../v4/patterns/type.module.css";
import { qrPath } from "../../lib/qr";
import { appLink, confirmWords, readAuthLink, type AuthLinkKind } from "../../lib/authLink";
import { APP_STORE, SITE, WEB_APP } from "../../lib/links";

type State = { kind: AuthLinkKind; open: string; qr: string | null };

export function ConfirmLanding() {
  const [state, setState] = useState<State | null>(null);
  const first = useRef<{ search: string; hash: string } | null>(null);

  useEffect(() => {
    // read once: the fragment is wiped right after (a second run, React's dev double effect, would see none)
    first.current ??= { search: window.location.search, hash: window.location.hash };
    const { search, hash } = first.current;
    const link = readAuthLink(search, hash);
    // the session never sits in the address bar or history once read
    if (hash) history.replaceState(null, "", window.location.pathname + search);
    // a laptop: a code that opens this same link on the phone (a PKCE code is useless without the phone's own
    // verifier, so it is safe on a screen; a #fragment session is never put in a code)
    const qr = link.code ? `${SITE}/auth/confirm?code=${encodeURIComponent(link.code)}${link.type ? `&type=${encodeURIComponent(link.type)}` : ""}` : null;
    setState({ kind: link.kind, open: appLink(search, hash), qr });
  }, []);

  // the tab says what the page says (the static title cannot know the link)
  const title = state ? confirmWords(state.kind, !!state.qr).title : null;
  useEffect(() => {
    if (!title) return;
    const want = `${title} | Awekn`;
    const keep = () => { if (document.title !== want) document.title = want; };
    keep();
    // the static metadata's <title> can commit after this effect and put the first one back: hold the tab to what
    // the page shows while it is on screen
    const watch = new MutationObserver(keep);
    watch.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => watch.disconnect();
  }, [title]);

  if (!state) {
    return (
      <>
        <DoorHead title="One moment." />
        <p className={`${t.lead} ${s.line}`}>Reading your link.</p>
      </>
    );
  }
  const w = confirmWords(state.kind, !!state.qr);
  const done = state.kind === "confirmed" || state.kind === "email_changed";
  const code = state.qr && !done ? qrPath(state.qr) : null;
  return (
    <>
      <DoorHead title={`${w.title}.`} done={done} />
      <p className={`${t.lead} ${s.line} ${s.phoneText}`}>{w.phone}</p>
      <p className={`${t.lead} ${s.line} ${s.deskText}`}>{w.desk}</p>
      <div className={s.actions}>
        <span className={s.phoneOnly}>
          <Button href={state.open}>Open Awekn</Button>
          <a className={s.quiet} href={APP_STORE} rel="noopener">Get Awekn on the App Store</a>
        </span>
        <div className={s.deskOnly}>
          {code ? (
            <div className={s.qr}>
              <svg viewBox={`-4 -4 ${code.size + 8} ${code.size + 8}`} role="img" aria-label="Scan with your phone to finish in Awekn" shapeRendering="crispEdges">
                <rect x="-4" y="-4" width={code.size + 8} height={code.size + 8} fill="#fff" />
                <path d={code.d} fill="#000" />
              </svg>
              <p className={t.caption}>Scan with your phone to finish in Awekn</p>
            </div>
          ) : (
            <a className={s.quiet} href={WEB_APP}>Or use Awekn on the web at app.awekn.com</a>
          )}
        </div>
      </div>
    </>
  );
}
