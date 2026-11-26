import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SharedLanding } from "../../site/SharedLanding";
import { cleanId, sharedWords } from "../../lib/shared";
import { APP_STORE_ID, SITE } from "../../lib/links";

type P = { params: Promise<{ key: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const id = cleanId((await params).key);
  if (!id) return {};
  const w = sharedWords("r");
  const url = `${SITE}/r/${id}`;
  return {
    title: `${w.og} · Awekn`,
    description: "A training routine on Awekn: every day and every lift, ready to copy.",
    alternates: { canonical: url },
    openGraph: { title: w.og, description: "A training routine on Awekn: every day and every lift, ready to copy.", url, type: "website", siteName: "Awekn" },
    twitter: { card: "summary_large_image", title: w.og },
    itunes: { appId: APP_STORE_ID, appArgument: url },
    robots: { index: false, follow: true },
  };
}

export default async function SharedRoutine({ params }: P) {
  const id = cleanId((await params).key);
  if (!id) notFound();
  return <SharedLanding kind="r" keyPart={id} />;
}
