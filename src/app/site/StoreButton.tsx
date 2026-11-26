"use client";

import type { PointerEvent } from "react";
import { PLAY_STORE } from "../lib/links";
import { useStoreHref } from "./Campaign";
import { Mark } from "./brand/Brand";
import s from "./StoreButton.module.css";

/**
 * The download key in polished chrome (the founder: "make the material look very real"): clean
 * reflection like real polished metal (sky, soft falloff, one horizon band, floor bounce), a crisp
 * specular over the top half, a thin dark rim, the A mark and the words as crisp dark ink, and a
 * narrow glint that crosses it now and then (on a mouse, the glint follows the pointer). It presses
 * in like a key. Never Apple's logo outside Apple's own badge, and never the badge's wording on our own key
 * ("Download on the / App Store" is the official badge's alone): the key says "Get Awekn". Every App Store link
 * carries the visit's campaign (lib/attribution). `qr`: on a laptop, a code to scan beside the key (server-drawn,
 * passed in), so the visitor gets the app onto the phone in their hand.
 */
function follow(e: PointerEvent<HTMLAnchorElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  el.style.setProperty("--gx", `${(x * 260 - 130).toFixed(1)}%`);
  el.dataset.track = "";
}
function leave(e: PointerEvent<HTMLAnchorElement>) {
  delete e.currentTarget.dataset.track;
}

export function StoreButton({ size = "md", showAndroid = false, qr }: { size?: "md" | "lg"; showAndroid?: boolean; qr?: string }) {
  const lg = size === "lg" ? s.lg : "";
  const href = useStoreHref();
  return (
    <div className={s.row}>
      <a
        className={`${s.btn} ${lg}`}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onPointerMove={follow}
        onPointerLeave={leave}
      >
        <span className={s.glint} aria-hidden="true" />
        <Mark tone="current" className={s.glyph} />
        <span className={s.words}>
          <span className={s.small}>Free on iPhone</span>
          <span className={s.big}>Get Awekn</span>
        </span>
      </a>
      {qr ? (
        <span className={s.qrWrap}>
          <span className={s.qr} role="img" aria-label="Scan with your iPhone camera to get Awekn" dangerouslySetInnerHTML={{ __html: qr }} />
          <span className={s.qrLine}>Scan with your<br />iPhone camera</span>
        </span>
      ) : null}
      {showAndroid ? (
        PLAY_STORE ? (
          <a className={`${s.btn} ${s.alt} ${lg}`} href={PLAY_STORE} target="_blank" rel="noopener noreferrer">
            <span className={s.words}>
              <span className={s.small}>Get it on</span>
              <span className={s.big}>Google Play</span>
            </span>
          </a>
        ) : (
          <span className={s.soon}>Android coming soon</span>
        )
      ) : null}
    </div>
  );
}
