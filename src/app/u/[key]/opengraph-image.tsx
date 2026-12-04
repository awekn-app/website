import { sharedOg, OG_SIZE } from "../../site/sharedOg";
import { cleanHandle, sharedWords } from "../../lib/shared";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "A lifter on Awekn";

export default async function Image({ params }: { params: Promise<{ key: string }> }) {
  const w = sharedWords("u", cleanHandle((await params).key));
  return sharedOg(w.title, "Follow their training on Awekn");
}
