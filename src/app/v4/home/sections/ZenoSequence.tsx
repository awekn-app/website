"use client";
// Zeno's three clips as one player (PLAN.md 3.5): V06, then V07, then V08. When one ends the next starts with a
// 300 ms crossfade, and the last hands back to the first. Only the clip on stage may play (the director
// still decides when). Until lane 4 delivers the clips, the first clip's box holds the stage.

import { useState } from "react";
import { MEDIA, ScreenVideo, type MediaId } from "./ui";
import p from "../../patterns/patterns.module.css";
import s from "./sections.module.css";

export function ZenoSequence({ ids }: { ids: MediaId[] }) {
  const [on, setOn] = useState(0);
  const ready = ids.every((id) => MEDIA[id].ready);
  const clips = ready ? ids : ids.slice(0, 1);
  return (
    <div className={`${p.phoneTray} ${s.sequence}`}>
      {clips.map((id, i) => (
        <div key={id} className={s.sequenceClip} data-on={i === on} aria-hidden={i === on ? undefined : true}>
          <ScreenVideo
            id={id}
            play={i === on}
            loop={!ready}
            onEnded={() => setOn((i + 1) % clips.length)}
          />
        </div>
      ))}
    </div>
  );
}
