// Zeno's three clips as one player (PLAN.md 3.5): V07 first (a meal is told, Zeno asks, and on yes the logged card
// lands with its Undo: the question and the answer both in shot, and the screen moves), then V06 (a reply streaming
// in with the sources it read), then V08 (it changes the split). ScreenVideo plays a sequence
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
