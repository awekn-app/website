import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SharedLanding } from "../../v4/pages/SharedLanding";
import { cleanId, sharedMetadata } from "../../lib/shared";

type P = { params: Promise<{ key: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const id = cleanId((await params).key);
  if (!id) return {};
  return sharedMetadata("r", id);
}

/** awekn.com/r/<id>: a shared routine (lib/shared). Nothing about it is read here. */
export default async function SharedRoutine({ params }: P) {
  const id = cleanId((await params).key);
  if (!id) notFound();
  return <SharedLanding kind="r" keyPart={id} />;
}
