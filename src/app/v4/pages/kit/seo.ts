import type { Metadata } from "next";
import { SITE } from "../../../lib/links";

/** One page's metadata (9.2): an absolute "<title> | Awekn" title, the description, canonical, OG and Twitter. */
export function pageMeta({ title, description, path, absolute }: { title: string; description: string; path: string; absolute?: boolean }): Metadata {
  const full = absolute ? title : `${title} | Awekn`;
  const url = `${SITE}${path}`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: url },
    openGraph: { title: full, description, url, siteName: "Awekn", type: "website" },
    twitter: { card: "summary_large_image", title: full, description },
  };
}
