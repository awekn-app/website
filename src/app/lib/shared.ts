/**
 * The shared links people send each other (a profile, a post, a routine): awekn.com/u/<handle>, /p/<id>, /r/<id>.
 * With Awekn installed the phone opens the app there (lib/applinks); this site's page is for everyone else, and it
 * shows nothing about anyone: only what the link itself already says (the handle). A person's name, photo, posts
 * or routine are never read here, so a private account, a blocked viewer or a member who left leaks nothing.
 */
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

export function sharedWords(kind: SharedKind, handle?: string | null) {
  switch (kind) {
    case "u":
      return { kicker: "On Awekn", title: handle ? `@${handle}` : "A lifter on Awekn", line: "Open Awekn to see their training and follow them. New here? Get the app, then come back to this link.", og: handle ? `@${handle} on Awekn` : "A lifter on Awekn" };
    case "p":
      return { kicker: "On Awekn", title: "A post on Awekn", line: "Open Awekn to see the workout, the sets and the comments.", og: "A post on Awekn" };
    case "r":
      return { kicker: "On Awekn", title: "A routine on Awekn", line: "Open Awekn to see every day and every lift, and copy it into your own splits.", og: "A routine on Awekn" };
  }
}

/** the app's own path for the link (awekn lib/links/incomingLink maps awekn://u, p and r the same way) */
export function appPath(kind: SharedKind, key: string): string {
  return `awekn://${kind}/${encodeURIComponent(key)}`;
}
