import { MEDIA, type MediaId } from "../media.generated";

/**
 * What a page shows for a clip id. The manifest (media.generated.ts) says which clips are recorded; a
 * page asks for the clip it wants, and until that clip is recorded the nearest recorded one plays
 * instead, so no page ever shows an empty screen. When the clip lands (`ready: true`) it takes over
 * with no code change. The clip's own alt text always describes what is actually on screen.
 */
const NEAREST: Partial<Record<MediaId, MediaId[]>> = {};

/**
 * A real still for a clip with no recorded stand-in yet. V24 (the web app on a desktop) is a current screenshot of
 * app.awekn.com's Splits page, dated 6 December, cropped to the sidebar and the active split (the previous splits are painted out): no account row, and no
 * orange key next to the page's own heat.
 */
export const STILLS: Partial<Record<MediaId, { src: string; small: string; w: number; h: number; alt: string }>> = {
  V24: {
    src: "/v4/still/web-splits.webp",
    small: "/v4/still/web-splits-544.webp",
    w: 1088,
    h: 728,
    alt: "The web app's Splits page in a desktop browser: the sidebar, the active upper lower split with its four days and the next session up.",
  },
};

/** The recorded clip to play for `id`: itself when ready, else its nearest ready clip, else null. */
export function shown(id: MediaId): MediaId | null {
  if (MEDIA[id].ready) return id;
  for (const n of NEAREST[id] ?? []) if (MEDIA[n].ready) return n;
  return null;
}

/** Up to `max` distinct recorded clips for a list of wanted ids, in order. */
export function shownList(ids: MediaId[], max = ids.length): MediaId[] {
  const out: MediaId[] = [];
  for (const id of ids) {
    const s = shown(id);
    if (s && !out.includes(s)) out.push(s);
    if (out.length === max) break;
  }
  return out;
}
