import { og, OG_SIZE } from "../../v4/pages/og";
import { PLANS, plan, daysLine, minutesLine } from "../../v4/pages/plans";
export const size = OG_SIZE;
export const contentType = "image/png";
export function generateStaticParams() { return PLANS.map((p) => ({ key: p.key })); }
// one card per plan, its alt naming the plan (a shared alt read the same on all 28 plans)
export async function generateImageMetadata({ params }: { params: { key: string } | Promise<{ key: string }> }) {
  const { key } = await params;
  const p = plan(key);
  return [{ id: "card", size: OG_SIZE, contentType: "image/png", alt: p ? `${p.name}, an Awekn built-in plan, with its sources.` : "Awekn built-in plans" }];
}
export default async function Image({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const p = plan(key);
  return og(p?.name ?? "Plans", p ? `${daysLine(p)}, ${minutesLine(p)} a session, with its sources.` : undefined);
}
