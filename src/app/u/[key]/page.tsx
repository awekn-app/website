import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SharedLanding } from "../../site/SharedLanding";
import { cleanHandle, sharedMetadata } from "../../lib/shared";

type P = { params: Promise<{ key: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const handle = cleanHandle((await params).key);
  if (!handle) return {};
  return sharedMetadata("u", handle, handle);
}

export default async function SharedProfile({ params }: P) {
  const handle = cleanHandle((await params).key);
  if (!handle) notFound();
  return <SharedLanding kind="u" keyPart={handle} handle={handle} />;
}
