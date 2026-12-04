import type { MetadataRoute } from "next";
import { SITE } from "./lib/links";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/hevy-alternative`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/powerlifting`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/bodybuilding`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/support`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/child-safety`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/delete-account`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
