import { MEDIA, type MediaId } from "../media.generated";

/**
 * What a page shows for a clip id. The manifest (media.generated.ts) says which clips are recorded; a
 * page asks for the clip it wants, and until that clip is recorded the nearest recorded one plays
 * instead, so no page ever shows an empty screen. When the clip lands (`ready: true`) it takes over
 * with no code change. The clip's own alt text always describes what is actually on screen.
 */
const NEAREST: Partial<Record<MediaId, MediaId[]>> = {
  V18: ["V17", "V16"], // route replay -> the finished run on its map
  V23: ["V12"], // the import -> the history it brings across
};

/**
 * A real still for a clip with no recorded stand-in yet (the desktop web app). Same 16:10 shape as
 * the clip it stands for.
 */
export const STILLS: Partial<Record<MediaId, { src: string; small: string; w: number; h: number; alt: string }>> = {
  V24: {
    src: "/app/web-home.webp",
    small: "/app/web-home-880.webp",
    w: 1440,
    h: 900,
    alt: "The web app's home at app.awekn.com in a desktop browser.",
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
