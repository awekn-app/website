import { sharedOg, OG_SIZE } from "../../v4/pages/sharedOg";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "A post on Awekn";

export default async function Image({ params }: { params: Promise<{ key: string }> }) {
  return sharedOg("p", (await params).key);
}
