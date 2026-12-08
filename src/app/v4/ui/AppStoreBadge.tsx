"use client";

import { track } from "@vercel/analytics";
import { APP_STORE } from "../../lib/links";

/** Apple's badge artwork in public/ (Apple's own file, added by hand from Apple's marketing tools, never redrawn) */
export const APP_STORE_BADGE = "/v4/brand/app-store-badge.svg";

/**
 * Apple's own "Download on the App Store" badge (the black artwork, unaltered), as Hevy shows it on its download
 * page. Apple's rules: only the official artwork, never redrawn or recoloured, at least 40 px tall on screen, with
 * clear space of a quarter of its height on every side. The file is Apple's (src: public/v4/brand/app-store-badge.svg);
 * /download shows it only when that file is there (src/app/download/page.tsx), else the brand's own key.
 */
export function AppStoreBadge({ placement, src = APP_STORE_BADGE, height = 56 }: { placement: string; src?: string; height?: number }) {
  return (
    <a
      href={APP_STORE}
      rel="noopener"
      data-heat={placement}
      onClick={() => track("store_click", { placement })}
      style={{ display: "inline-block", height: "auto", padding: height / 4, lineHeight: 0 }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="Download on the App Store" height={height} style={{ height, width: "auto" }} />
    </a>
  );
}
