import { sharedOg, OG_SIZE } from "../../v4/pages/sharedOg";
import { cleanHandle, sharedWords } from "../../lib/shared";

export const contentType = "image/png";

/** one card whose alt names the handle, as the card itself does ("@handle on Awekn") */
export async function generateImageMetadata({ params }: { params: Promise<{ key: string }> | { key: string } }) {
  const { key } = await params;
  return [{ id: "card", size: OG_SIZE, contentType, alt: sharedWords("u", cleanHandle(key)).share }];
}

export default async function Image({ params }: { params: Promise<{ key: string }> }) {
  return sharedOg("u", (await params).key);
}
