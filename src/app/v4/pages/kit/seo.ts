import type { Metadata } from "next";
import { SITE } from "../../../lib/links";
import { COMPANION, HEADLINE } from "../../ui/copy";

/** One page's metadata (9.2): an absolute "<title> | Awekn" title, the description, canonical, OG and Twitter. */
export function pageMeta({ title, description, path, absolute, homeCard }: { title: string; description: string; path: string; absolute?: boolean; homeCard?: boolean }): Metadata {
  const full = absolute ? title : `${title} | Awekn`;
  const url = `${SITE}${path}`;
  // homeCard: a page with no opengraph-image file of its own (support, legal) shares the home card; never set it
  // beside an opengraph-image file, because any images key here (even undefined) wins over the file
  const card = homeCard ? { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `Awekn. ${HEADLINE}. ${COMPANION}` }] } : {};
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: url },
    openGraph: { title: full, description, url, siteName: "Awekn", type: "website", ...card },
    twitter: { card: "summary_large_image", title: full, description, ...card },
  };
}
