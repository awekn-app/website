/** the root share card (app/opengraph-image.tsx), for a page that sets its own openGraph */
export const SHARE_CARD = { url: "/opengraph-image", width: 1200, height: 630, alt: "Awekn: Lifting, Gym Log & Diet. Every rep, on the record." };

/** the per-page metadata every topic page shares (own canonical, og:url, "X · Awekn") */
export function landingMetadata(path: string, title: string, description: string) {
  const url = `https://awekn.com${path}`;
  return {
    title: `${title} · Awekn`,
    description,
    alternates: { canonical: url },
    // a page's openGraph replaces the root's whole, images and all: name the root share card again
    openGraph: { title: `${title} · Awekn`, description, url, type: "website" as const, siteName: "Awekn", images: [SHARE_CARD] },
    twitter: { card: "summary_large_image" as const, title: `${title} · Awekn`, description, images: [SHARE_CARD.url] },
  };
}
