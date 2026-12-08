// awekn.com/unsubscribe (gap hunt P4 review #2): the footer link of Awekn's update and come-back mail. The link
// carries e (the address as base64url) and t (its token); only the page's button acts, by POSTing them to the
// email-unsubscribe function, so a mail scanner that opens every link changes nothing.

const FUNCTIONS = "https://ggibohelhxqkyeyqrlub.supabase.co/functions/v1";

export type UnsubParams = { e: string; t: string; email: string };

/** The address a link carries, or "" when it is not a readable address. */
export function emailFromE(e: string | null | undefined): string {
  if (!e || !/^[A-Za-z0-9_-]{4,400}$/.test(e)) return "";
  try {
    const b64 = e.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((e.length + 3) % 4);
    const bin = atob(b64);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    const s = new TextDecoder().decode(bytes).trim().toLowerCase();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) ? s : "";
  } catch {
    return "";
  }
}

/** e and t from the page's query, or null when the link is not whole. */
export function unsubParams(search: string): UnsubParams | null {
  const q = new URLSearchParams(search);
  const e = q.get("e") ?? "";
  const t = q.get("t") ?? "";
  const email = emailFromE(e);
  if (!email || !/^[A-Za-z0-9_-]{8,64}$/.test(t)) return null;
  return { e, t, email };
}

/** Where the button posts: the function, with the same e and t (a simple form POST, no preflight). */
export function unsubPostUrl(p: Pick<UnsubParams, "e" | "t">): string {
  return `${FUNCTIONS}/email-unsubscribe?e=${encodeURIComponent(p.e)}&t=${encodeURIComponent(p.t)}`;
}

export const UNSUB_BODY = "List-Unsubscribe=One-Click";
