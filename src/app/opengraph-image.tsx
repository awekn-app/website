import { ogImage, OG_SIZE } from "./v4/ui/brand/og";
import { COMPANION, HEADLINE } from "./v4/ui/copy";

export const alt = `Awekn. ${HEADLINE}. ${COMPANION}`;
export const size = OG_SIZE;
export const contentType = "image/png";

/** The home share card: the headline and its companion line (PLAN 9.2). Rendered at build time. */
export default function OpengraphImage() {
  return ogImage({ title: HEADLINE, line: COMPANION });
}
