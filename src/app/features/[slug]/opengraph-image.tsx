import { og, OG_SIZE } from "../../v4/pages/og";
import { DEEP, feature } from "../../v4/pages/features";
export const size = OG_SIZE;
export const contentType = "image/png";
export function generateStaticParams() { return DEEP.map((f) => ({ slug: f.slug })); }
// one card per feature, its alt naming the heading the card draws
export async function generateImageMetadata({ params }: { params: { slug: string } | Promise<{ slug: string }> }) {
  const { slug } = await params;
  const h1 = feature(slug)?.page?.h1;
  return [{ id: "card", size: OG_SIZE, contentType: "image/png", alt: h1 ? `${/[.!?]$/.test(h1) ? h1 : `${h1}.`} Awekn.` : "Awekn features" }];
}
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = feature(slug);
  return og(f?.page?.h1 ?? "Awekn", f?.page?.line);
}
