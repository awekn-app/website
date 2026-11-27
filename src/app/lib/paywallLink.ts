/**
 * awekn.com/paywall: the link that opens Awekn Pro's upgrade sheet in the app (gap hunt P4). It comes from the web
 * app's Pro page ("Continue in the app", and the QR a laptop shows) and from the come-back email. With Awekn
 * installed the phone opens the app on it (lib/applinks claims /paywall*); this page is for everyone else: a
 * laptop, a phone without the app, or a mail app's own browser that does not hand links to apps.
 *
 * Only the two words the app itself reads are kept (awekn lib/pro/paywallRoute): plan (monthly or yearly) and
 * trigger (cap:, window: or feature: and a short name). Anything else on the link is dropped, never echoed.
 */
import { SITE } from "./links";

export type PaywallPlan = "monthly" | "yearly";
export type PaywallParams = { plan: PaywallPlan | null; trigger: string | null };

const TRIGGER_RE = /^(cap|window|feature):[A-Za-z]{1,40}$/;

function first(v: string | string[] | undefined): string | undefined {
  return Array.isArray(v) ? v[0] : v;
}

export function cleanPaywallParams(sp: Record<string, string | string[] | undefined>): PaywallParams {
  const plan = first(sp.plan);
  const trigger = first(sp.trigger);
  return {
    plan: plan === "monthly" || plan === "yearly" ? plan : null,
    trigger: trigger && TRIGGER_RE.test(trigger) ? trigger : null,
  };
}

function query(p: PaywallParams): string {
  const out: string[] = [];
  if (p.trigger) out.push(`trigger=${encodeURIComponent(p.trigger)}`);
  if (p.plan) out.push(`plan=${p.plan}`);
  return out.length ? `?${out.join("&")}` : "";
}

/** the same link on this site (a laptop's QR opens it on the phone, straight into the app when it is there) */
export function paywallUrl(p: PaywallParams): string {
  return `${SITE}/paywall${query(p)}`;
}

/** the app's own scheme for it (awekn://paywall: the app's native intent sends it to the upgrade sheet) */
export function paywallAppPath(p: PaywallParams): string {
  return `awekn://paywall${query(p)}`;
}

/** the page's words: the plan picked, said back; the come-back email gets its own line */
export function paywallWords(p: PaywallParams): { title: string; line: string; desk: string } {
  const planName = p.plan === "yearly" ? "Yearly" : p.plan === "monthly" ? "Monthly" : null;
  const back = p.trigger === "window:lapse";
  const title = back ? "Pro is one tap away" : planName ? `Awekn Pro, ${planName}` : "Awekn Pro";
  const opens = planName ? `Awekn opens on the ${planName} plan.` : "Awekn opens on Pro.";
  const line = back
    ? "Everything you logged is still there. Open Awekn to pick Pro back up, through your phone's store."
    : `Pro is bought in the Awekn app, through your phone's store. ${opens}`;
  const desk = `Scan the code with your phone's camera. ${opens}`;
  return { title, line, desk };
}
