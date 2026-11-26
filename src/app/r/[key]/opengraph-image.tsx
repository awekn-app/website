import { sharedOg, OG_SIZE } from "../../site/sharedOg";
import { sharedWords } from "../../lib/shared";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "A routine on Awekn";

export default function Image() {
  return sharedOg(sharedWords("r").title, "Copy it into your splits");
}
