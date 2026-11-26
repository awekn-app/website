/**
 * What an email link that lands on awekn.com says (a confirmed signup, a changed email, a sign-in link, or an expired
 * one), read from its query and #fragment. Supabase's verify step has already done the work by the time the browser
 * gets here (the email is confirmed); this page only says so, and hands the link to the app on a phone.
 * Pure (scripts/site-checks.mjs).
 */
export type AuthLinkKind = "confirmed" | "email_changed" | "sign_in" | "expired" | "failed";

const CONFIRM_TYPES = new Set(["signup", "email", "invite"]);

export function readAuthLink(search: string, hash: string): { kind: AuthLinkKind; type: string | null; code: string | null } {
  const q = new URLSearchParams(search.replace(/^\?/, ""));
  const h = new URLSearchParams(hash.replace(/^#/, ""));
  const get = (k: string) => q.get(k) ?? h.get(k);
  const type = get("type");
  const code = q.get("code");
  const err = get("error_code") ?? get("error");
  if (err) return { kind: /expired|denied|invalid/i.test(err + " " + (get("error_description") ?? "")) ? "expired" : "failed", type, code: null };
  if (type === "email_change") return { kind: "email_changed", type, code };
  if (type === "magiclink") return { kind: "sign_in", type, code };
  if (type && CONFIRM_TYPES.has(type)) return { kind: "confirmed", type, code };
  // a PKCE link carries only ?code: the verify step confirmed the email before it got here
  return { kind: code || h.get("access_token") ? "confirmed" : "expired", type, code };
}

/** the same link for the app (awekn://auth/confirm with the query and fragment as they came) */
export function appLink(search: string, hash: string): string {
  return `awekn://auth/confirm${search.startsWith("?") || !search ? search : `?${search}`}${hash}`;
}

/** a landing on any other path that belongs on /auth/confirm (Supabase falls back to the site's root) */
export function belongsOnConfirm(path: string, search: string, hash: string): boolean {
  if (path === "/auth/confirm" || path === "/reset-password") return false;
  const all = `${search}&${hash.replace(/^#/, "")}`;
  if (/(^|[?&])type=recovery\b/.test(all)) return false;
  if (/(^|[?&])type=(signup|email_change|magiclink|invite|email)\b/.test(all)) return true;
  return path === "/" && (/(^|[?&])code=/.test(search) || /(^|[?&])error_code=/.test(all));
}
