// Zeno's three clips as one player (PLAN.md 3.5): V06, then V07, then V08. ScreenVideo plays a sequence
// natively: when one clip ends the next starts with a 300 ms crossfade, and the last hands back to the first.
// The page's VideoDirector still decides when it plays.
import { ScreenVideo } from "../../ui/ScreenVideo";
import type { MediaId } from "../../media.generated";
import p from "../../patterns/patterns.module.css";

export function ZenoSequence({ ids }: { ids: MediaId[] }) {
  return (
    <div className={p.phoneTray}>
      <ScreenVideo ids={ids} />
    </div>
  );
}
