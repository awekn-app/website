import { sharedOg, OG_SIZE } from "../../site/sharedOg";
import { sharedWords } from "../../lib/shared";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "A post on Awekn";

export default function Image() {
  return sharedOg(sharedWords("p").title, "See the workout on Awekn");
}
