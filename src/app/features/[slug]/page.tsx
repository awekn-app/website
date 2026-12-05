import { notFound } from "next/navigation";
import FeaturePage from "../../v4/pages/FeaturePage";
import { DEEP, feature } from "../../v4/pages/features";
import { pageMeta } from "../../v4/pages/kit/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return DEEP.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = feature(slug);
  if (!f?.page) return {};
  return pageMeta({ title: f.page.metaTitle, description: f.page.description, path: f.href });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = feature(slug);
  if (!f?.page) notFound();
  return <FeaturePage feature={f as typeof DEEP[number]} />;
}
