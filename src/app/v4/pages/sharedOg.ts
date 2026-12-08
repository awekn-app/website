import { ogImage, OG_SIZE } from "../ui/brand/og";
import { cleanHandle, sharedWords, type SharedKind } from "../../lib/shared";

export { OG_SIZE };

/** A shared link's card: the site's card (ui/brand/og) with the link's own words, never a person's data. */
export async function sharedOg(kind: SharedKind, key: string) {
  const w = sharedWords(kind, kind === "u" ? cleanHandle(key) : null);
  return ogImage({ title: w.share, line: w.card });
}
