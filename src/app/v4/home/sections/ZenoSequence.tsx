// Zeno's three clips as one player (PLAN.md 3.5): V07 first (Zeno answers a lunch and asks how it was cooked, and on
// yes the logged card lands with its Undo, in one take), then V06 (a reply streaming in with the sources it read),
// then V08 (it counts the lifter's back volume and recommends two more row sets). Each clip is a chat window, header
// and thread only (scripts/video/zeno-frame.py), so Zeno's words are in the tray for the whole loop. ScreenVideo plays a sequence
// natively: when one clip ends the next starts with a 300 ms crossfade, and the last hands back to the first.
// The page's VideoDirector still decides when it plays.
import { ScreenVideo } from "../../ui/ScreenVideo";
import type { MediaId } from "../../media.generated";
import p from "../../patterns/patterns.module.css";

export function ZenoSequence({ ids }: { ids: MediaId[] }) {
  return (
    <div className={`${p.phoneTray} ${p.zenoTray}`}>
      <ScreenVideo ids={ids} />
    </div>
  );
}
