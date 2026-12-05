import { ogImage, OG_SIZE, type OgScreen } from "../ui/brand/og";
import { COMPANION } from "../ui/copy";

/** A lane 3 route's share card: lane 1's card with the page's title and, by default, the companion line. */
export function og(title: string, line: string = COMPANION, screen?: OgScreen) {
  return ogImage({ title, line, screen });
}

export { OG_SIZE };
