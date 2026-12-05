import { og, OG_SIZE } from "../../v4/pages/og";
import { DEEP, feature } from "../../v4/pages/features";
export const alt = "Awekn, the World's Smartest Gym and Fitness App. Smart enough to cite its sources.";
export const size = OG_SIZE;
export const contentType = "image/png";
export function generateStaticParams() { return DEEP.map((f) => ({ slug: f.slug })); }
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = feature(slug);
  return og(f?.page?.h1 ?? "Awekn", f?.page?.line);
}
