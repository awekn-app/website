import { DEEP } from "./pages/features";
import { PLANS } from "./pages/plans";

/**
 * Every public route the sitemap lists (docs/v4/PLAN.md 9.2, 9.4). The blog group is empty until /blog lands: add its
 * posts here (or map over src/content/blog) and the sitemap picks them up.
 */
export type SiteRoute = { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" };

export const MAIN: SiteRoute[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/zeno", priority: 0.9, changeFrequency: "monthly" },
  { path: "/features", priority: 0.8, changeFrequency: "monthly" },
  { path: "/plans", priority: 0.8, changeFrequency: "monthly" },
  { path: "/pricing", priority: 0.8, changeFrequency: "monthly" },
  { path: "/science", priority: 0.6, changeFrequency: "monthly" },
  { path: "/web", priority: 0.5, changeFrequency: "monthly" },
  { path: "/download", priority: 0.6, changeFrequency: "monthly" },
];

export const FEATURE_ROUTES: SiteRoute[] = DEEP.map((f) => ({ path: f.href, priority: 0.7, changeFrequency: "monthly" }));

export const PLAN_ROUTES: SiteRoute[] = PLANS.map((p) => ({ path: `/plans/${p.key}`, priority: 0.6, changeFrequency: "monthly" }));

export const LEGAL: SiteRoute[] = [
  { path: "/support", priority: 0.5, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
  { path: "/delete-account", priority: 0.2, changeFrequency: "yearly" },
];

/**
 * The door pages are NOT in the sitemap: each is for a person holding a link, never for search, and each says noindex
 * (pages/Door): the shared links /u/<handle>, /p/<id> and /r/<id>, /paywall, /auth/confirm and /unsubscribe, and
 * /reset-password. The app's link files under /.well-known are not pages at all.
 */
export const DOORS = ["/u/", "/p/", "/r/", "/paywall", "/auth/confirm", "/unsubscribe", "/reset-password"] as const;

/** later: one entry per post */
export const BLOG: SiteRoute[] = [];

export const ROUTES: SiteRoute[] = [...MAIN, ...FEATURE_ROUTES, ...PLAN_ROUTES, ...BLOG, ...LEGAL];
