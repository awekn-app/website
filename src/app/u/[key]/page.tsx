import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SharedLanding } from "../../site/SharedLanding";
import { cleanHandle, sharedWords } from "../../lib/shared";
import { APP_STORE_ID, SITE } from "../../lib/links";

type P = { params: Promise<{ key: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const handle = cleanHandle((await params).key);
  if (!handle) return {};
  const w = sharedWords("u", handle);
  const url = `${SITE}/u/${handle}`;
  return {
    title: `${w.og} · Awekn`,
    description: "Follow their training on Awekn, the training log for people who lift.",
    alternates: { canonical: url },
    openGraph: { title: w.og, description: "Follow their training on Awekn.", url, type: "profile", siteName: "Awekn" },
    twitter: { card: "summary_large_image", title: w.og },
    // the Smart App Banner's Open hands this link to the app
    itunes: { appId: APP_STORE_ID, appArgument: url },
    robots: { index: false, follow: true },
  };
}

export default async function SharedProfile({ params }: P) {
  const handle = cleanHandle((await params).key);
  if (!handle) notFound();
  return <SharedLanding kind="u" keyPart={handle} handle={handle} />;
}
