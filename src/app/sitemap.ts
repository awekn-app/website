import type { MetadataRoute } from "next";
import { SITE } from "./lib/links";
import { ROUTES } from "./v4/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ROUTES.map((r) => ({
    url: r.path === "/" ? SITE : `${SITE}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
