/**
 * The shared links people send each other (a profile, a post, a routine): awekn.com/u/<handle>, /p/<id>, /r/<id>.
 * With Awekn installed the phone opens the app there (lib/applinks); this site's page is for everyone else, and it
 * shows nothing about anyone: only what the link itself already says (the handle). A person's name, photo, posts
 * or routine are never read here, so a private account, a blocked viewer or a member who left leaks nothing.
 */
import type { Metadata } from "next";
import { APP_STORE_ID, SITE } from "./links";

export type SharedKind = "u" | "p" | "r";

/** a username as the app allows it (letters, digits, dot, underscore), the @ optional */
export function cleanHandle(raw: string): string | null {
  let h = raw;
  try { h = decodeURIComponent(raw); } catch { return null; }
  h = h.trim().replace(/^@/, "");
  return /^[A-Za-z0-9._]{1,40}$/.test(h) ? h : null;
}

/** a post or routine id (a uuid, or an id the importer made) */
export function cleanId(raw: string): string | null {
  return /^[A-Za-z0-9-]{1,64}$/.test(raw) ? raw : null;
}

/** the words of a shared page and of its share card */
export function sharedWords(kind: SharedKind, handle?: string | null) {
  switch (kind) {
    case "u":
      return {
        kicker: "A profile on Awekn",
        title: handle ? `@${handle}` : "A lifter on Awekn",
        line: "Open Awekn to see their training and follow them. New here? Get the app, then come back to this link.",
        desk: "Scan the code with your phone to see their training and follow them in Awekn.",
        share: handle ? `@${handle} on Awekn` : "A lifter on Awekn",
        card: "Follow their training on Awekn.",
      };
    case "p":
      return {
        kicker: "A post on Awekn",
        title: "A workout, logged set by set.",
        line: "Open Awekn to see the workout, the sets and the comments.",
        desk: "Scan the code with your phone to see the workout, the sets and the comments in Awekn.",
        share: "A post on Awekn",
        card: "A workout, logged set by set.",
      };
    case "r":
      return {
        kicker: "A routine on Awekn",
        title: "Every day, every lift.",
        line: "Open Awekn to see the whole routine and copy it into your own splits.",
        desk: "Scan the code with your phone to see the whole routine in Awekn and copy it into your own splits.",
        share: "A routine on Awekn",
        card: "Every day and every lift, ready to copy.",
      };
  }
}

/** this link on the site (a laptop's code opens it on the phone: straight into the app when it is there) */
export function sharedUrl(kind: SharedKind, key: string): string {
  return `${SITE}/${kind}/${encodeURIComponent(key)}`;
}

/** the app's own path for the link (awekn lib/links/incomingLink maps awekn://u, p and r the same way) */
export function appPath(kind: SharedKind, key: string): string {
  return `awekn://${kind}/${encodeURIComponent(key)}`;
}

const DESCRIPTIONS: Record<SharedKind, string> = {
  u: "Follow their training on Awekn, the training log for people who lift.",
  p: "A workout on Awekn, the training log for people who lift.",
  r: "A training routine on Awekn: every day and every lift, ready to copy.",
};

/**
 * A shared page's metadata. The title is the share words alone: they already end "on Awekn". No images key: the
 * route's own opengraph-image file draws the card (an images key here, even undefined, would win over the file).
 * Never indexed (a link between people, not a page for search); Safari's App Store banner hands this link to the app.
 */
export function sharedMetadata(kind: SharedKind, key: string, handle?: string | null): Metadata {
  const w = sharedWords(kind, handle);
  const url = sharedUrl(kind, key);
  return {
    title: { absolute: w.share },
    description: DESCRIPTIONS[kind],
    alternates: { canonical: url },
    openGraph: { title: w.share, description: w.card, url, type: kind === "u" ? "profile" : "website", siteName: "Awekn" },
    twitter: { card: "summary_large_image", title: w.share, description: w.card },
    itunes: { appId: APP_STORE_ID, appArgument: url },
    robots: { index: false, follow: true },
  };
}
