import { APP_STORE } from "./links";

/**
 * Install attribution for paid creator reels (App Store Connect, App Analytics, Campaigns). Every App Store link
 * carries pt (our provider token, from App Store Connect) and ct (the campaign): ct comes from the landing URL
 * (?c=<creator>, else utm_campaign, else utm_source), is kept for the visit in sessionStorage, and a creator's own
 * link awekn.com/c/<creator> lands here with ?c set. Without a provider token Apple ignores ct, so the link stays
 * bare until NEXT_PUBLIC_APP_STORE_PT is set.
 */
export const PROVIDER_TOKEN = process.env.NEXT_PUBLIC_APP_STORE_PT ?? "";
export const CAMPAIGN_KEY = "awekn-ct";

/** a campaign name Apple accepts and a person can read: lower case letters, digits, dash and underscore, 40 at most */
export function cleanCampaign(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const c = raw.trim().toLowerCase().replace(/^@/, "").replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);
  return c || null;
}

/** the campaign a landing URL names (?c, utm_campaign, utm_source), or null */
export function campaignFrom(search: string): string | null {
  const q = new URLSearchParams(search);
  return cleanCampaign(q.get("c")) ?? cleanCampaign(q.get("utm_campaign")) ?? cleanCampaign(q.get("utm_source"));
}

/** the App Store link with pt and ct when there is a provider token */
export function storeUrl(campaign: string | null, pt = PROVIDER_TOKEN, base = APP_STORE): string {
  const token = (pt ?? "").trim();
  if (!/^\d{4,20}$/.test(token)) return base;
  const u = new URL(base);
  u.searchParams.set("pt", token);
  u.searchParams.set("ct", cleanCampaign(campaign) ?? "site");
  u.searchParams.set("mt", "8");
  return u.toString();
}
