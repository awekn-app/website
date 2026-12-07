import type { MetadataRoute } from "next";
import { SITE } from "./lib/links";

export default function robots(): MetadataRoute.Robots {
  return {
    // no Disallow for /reset-password: a crawler must be able to read its noindex
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE}/sitemap.xml`,
  };
}
