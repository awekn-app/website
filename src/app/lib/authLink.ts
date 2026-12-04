/**
 * What an email link that lands on awekn.com says (a confirmed signup, a changed email, a sign-in link, or an expired
 * one), read from its query and #fragment. Supabase's verify step has already done the work by the time the browser
 * gets here (the email is confirmed); this page only says so, and hands the link to the app on a phone.
 * Pure (scripts/site-checks.mjs).
 */
export type AuthLinkKind = "confirmed" | "email_changed" | "email_change_half" | "opened" | "sign_in" | "expired" | "failed";

/**
 * With double_confirm_changes on, an email change needs a click from the old address and one from the new. The first
 * click lands with only "#message=Confirmation link accepted. Please proceed to confirm link sent to the other email"
 * (no session, no type): half done, not expired.
 */
const HALF_DONE = /confirmation link accepted|other email/i;

const CONFIRM_TYPES = new Set(["signup", "email", "invite"]);

export function readAuthLink(search: string, hash: string): { kind: AuthLinkKind; type: string | null; code: string | null } {
  const q = new URLSearchParams(search.replace(/^\?/, ""));
  const h = new URLSearchParams(hash.replace(/^#/, ""));
  const get = (k: string) => q.get(k) ?? h.get(k);
  const type = get("type");
  const code = q.get("code");
  const err = get("error_code") ?? get("error");
  if (err) return { kind: /expired|denied|invalid/i.test(err + " " + (get("error_description") ?? "")) ? "expired" : "failed", type, code: null };
  const session = !!(code || h.get("access_token"));
  if (!session && HALF_DONE.test(get("message") ?? "")) return { kind: "email_change_half", type, code: null };
  // the change is done only when the second click hands back a session; a bare type=email_change is the first one
  if (type === "email_change") return { kind: session ? "email_changed" : "email_change_half", type, code };
  if (type === "magiclink") return { kind: "sign_in", type, code };
  if (type && CONFIRM_TYPES.has(type)) return { kind: "confirmed", type, code };
  // a fragment session with no type is a signup confirmation (the implicit flow always names recovery)
  if (h.get("access_token")) return { kind: "confirmed", type, code };
  // a bare ?code could be a confirmed signup or a password reset that fell back to the site root: say neither,
  // hand it to the app (the phone holds the PKCE verifier and knows which it was)
  return { kind: code ? "opened" : "expired", type, code };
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
  if (path === "/" && /(^|[?&])message=[^&]*(confirmation|other(\+|%20)email)/i.test(all)) return true;
  return path === "/" && (/(^|[?&])code=/.test(search) || /(^|[?&])error_code=/.test(all));
}

/**
 * What the confirm page says, for a phone (it can open the app here) and for a laptop (it cannot: it scans a code
 * when the link can be finished on the phone, else it goes to the web). The title is the tab's title too.
 */
export function confirmWords(kind: AuthLinkKind, hasQr: boolean): { title: string; phone: string; desk: string } {
  switch (kind) {
    case "confirmed": {
      const line = "You are all set. Go back to Awekn on your phone and carry on where you left off.";
      return { title: "Email confirmed", phone: line, desk: line };
    }
    case "email_changed": {
      const line = "Your Awekn account uses the new address from now on. Sign in with it next time.";
      return { title: "Email changed", phone: line, desk: line };
    }
    case "email_change_half": {
      const line = "One address is confirmed. Open the link we sent to the other one to finish; until then, keep signing in with your current email.";
      return { title: "One more step", phone: line, desk: line };
    }
    case "opened":
      return {
        title: "Finish in Awekn",
        phone: "Open Awekn on this phone to finish.",
        desk: hasQr ? "Scan the code with your phone to finish in Awekn." : "Open this email on your phone to finish in Awekn.",
      };
    case "sign_in":
      return {
        title: "Signing you in",
        phone: "Open Awekn on this phone to finish signing in.",
        desk: hasQr
          ? "Scan the code with your phone to finish signing in to Awekn."
          : "This link signs you in to Awekn on your phone, so open the email there. On this computer, use Awekn on the web.",
      };
    case "expired":
      return { title: "Link expired", phone: "Each link works once, for an hour. Open Awekn and ask for a new one.", desk: "Each link works once, for an hour. Ask for a new one in Awekn on your phone." };
    case "failed":
      return { title: "That link did not work", phone: "Open Awekn and try again. If it keeps happening, write to areeb@awekn.com.", desk: "Open Awekn on your phone and try again. If it keeps happening, write to areeb@awekn.com." };
  }
}
