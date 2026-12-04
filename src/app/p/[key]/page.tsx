import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SharedLanding } from "../../site/SharedLanding";
import { cleanId, sharedMetadata } from "../../lib/shared";

type P = { params: Promise<{ key: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const id = cleanId((await params).key);
  if (!id) return {};
  return sharedMetadata("p", id);
}

export default async function SharedPost({ params }: P) {
  const id = cleanId((await params).key);
  if (!id) notFound();
  return <SharedLanding kind="p" keyPart={id} />;
}
