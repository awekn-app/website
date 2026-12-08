import { AppStoreBadge } from "../ui/AppStoreBadge";
import { ScreenVideo } from "../ui/ScreenVideo";
import type { MediaId } from "../media.generated";
import { Door, DeskQr, doorStyles as s } from "./Door";
import t from "../patterns/type.module.css";
import { appPath, sharedUrl, sharedWords, type SharedKind } from "../../lib/shared";

/**
 * A shared profile, post or routine for someone the link did not take into the app. With Awekn installed the
 * universal link usually opened the app before this page loaded, so whoever reads it most likely has not got it:
 * Apple's own App Store badge comes first (official service marks, as on /download), then "Already have Awekn? Open
 * it" for a mail or chat app's own browser that kept the link, and under the note a real app screen that matches the
 * link (the feed, a session report, the plans library), still and in place. On a laptop: a code that opens this
 * same link on the phone.
 */
const STILL: Record<SharedKind, { id: MediaId; label: string; src?: { src: string; small: string } }> = {
  u: { id: "V25", label: "The community feed in Awekn: a training post with its time, weight lifted, sets, a new record and the top set of each lift." },
  p: { id: "V05", label: "A session report in Awekn: the muscles worked, the hard sets per muscle and the total lifted." },
  // the plans library's own header (the clip's poster is a frame further down the list)
  r: {
    id: "V14",
    label: "The plans library in Awekn: Full Body 3x, Upper / Lower 4x and Push Pull Legs 3x, each with its training week.",
    src: { src: "/v4/still/plans-library.webp", small: "/v4/still/plans-library-360.webp" },
  },
};

export function SharedLanding({ kind, keyPart, handle }: { kind: SharedKind; keyPart: string; handle?: string | null }) {
  const w = sharedWords(kind, handle);
  return (
    <Door kicker={w.kicker} title={w.title}>
      <p className={`${t.lead} ${s.line} ${s.phoneText}`}>{w.line}</p>
      <p className={`${t.lead} ${s.line} ${s.deskText}`}>{w.desk}</p>
      <div className={s.actions}>
        <span className={s.phoneOnly}>
          <AppStoreBadge placement={`shared:${kind}`} />
          <a className={s.quiet} href={appPath(kind, keyPart)}>Already have Awekn? Open it</a>
        </span>
        <DeskQr text={sharedUrl(kind, keyPart)} line="Scan with your phone to open it in Awekn" />
      </div>
      <p className={`${t.caption} ${s.note}`}>
        Awekn is the training log for people who lift. <a href="/">See what it does</a>
      </p>
      <div className={s.phoneStill}>
        <ScreenVideo id={STILL[kind].id} still stillSrc={STILL[kind].src} label={STILL[kind].label} sizes="280px" className={s.still} />
      </div>
    </Door>
  );
}
