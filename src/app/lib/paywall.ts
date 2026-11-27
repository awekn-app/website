import { campaignFrom } from "./attribution";
import { SITE } from "./links";

/**
 * awekn.com/paywall (the web app's /pro QR and phone link, P4): with Awekn installed the universal link opens the
 * upgrade sheet on the picked plan before this page loads. This page is for everyone else (a laptop, Android, an
 * iPhone without the app): Pro is bought in the app, so it says so, offers the App Store with the campaign, and on a
 * laptop a code that opens this same link on the phone. Pure (scripts/site-checks.test.ts).
 */
export type PaywallPlan = "yearly" | "monthly";

export function readPlan(raw: string | string[] | undefined | null): PaywallPlan | null {
  const v = Array.isArray(raw) ? raw[0] : raw;
  return v === "yearly" || v === "monthly" ? v : null;
}

/** the link the QR and the "Open it" button carry: this page again, the plan and the campaign kept */
export function paywallUrl(plan: PaywallPlan | null, search: string): string {
  const q = new URLSearchParams();
  if (plan) q.set("plan", plan);
  const c = campaignFrom(search);
  if (c) q.set("c", c);
  const s = q.toString();
  return `${SITE}/paywall${s ? `?${s}` : ""}`;
}

/** the app's own route for the same thing (lib/pro/paywallRoute in the app sends it to the upgrade sheet) */
export function paywallAppLink(plan: PaywallPlan | null): string {
  return `awekn://paywall${plan ? `?plan=${plan}` : ""}`;
}

export function paywallWords(plan: PaywallPlan | null): { title: string; phone: string; desk: string; qr: string } {
  const which = plan ? `the ${plan} plan` : "Pro";
  return {
    title: "Awekn Pro is in the app",
    phone: `Pro is bought inside Awekn, through the App Store. Get Awekn, sign in, and ${which} is one tap from Settings.`,
    desk: `Pro is bought inside Awekn on your phone. Scan the code: it opens ${which} in Awekn, or the App Store when Awekn is not there yet.`,
    qr: `Scan with your phone to open ${which} in Awekn`,
  };
}
