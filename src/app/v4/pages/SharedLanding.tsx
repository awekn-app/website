import { StoreCTA } from "../ui/StoreCTA";
import { Door, DeskQr, doorStyles as s } from "./Door";
import t from "../patterns/type.module.css";
import { appPath, sharedUrl, sharedWords, type SharedKind } from "../../lib/shared";

/**
 * A shared profile, post or routine for someone the link did not take into the app. With Awekn installed the
 * universal link usually opened the app before this page loaded, so whoever reads it most likely has not got it:
 * the App Store key comes first, then "Already have Awekn? Open it" for a mail or chat app's own browser that kept
 * the link. On a laptop: a code that opens this same link on the phone.
 */
export function SharedLanding({ kind, keyPart, handle }: { kind: SharedKind; keyPart: string; handle?: string | null }) {
  const w = sharedWords(kind, handle);
  return (
    <Door kicker={w.kicker} title={w.title}>
      <p className={`${t.lead} ${s.line} ${s.phoneText}`}>{w.line}</p>
      <p className={`${t.lead} ${s.line} ${s.deskText}`}>{w.desk}</p>
      <div className={s.actions}>
        <span className={s.phoneOnly}>
          <StoreCTA placement={`shared:${kind}`} label="Get Awekn on the App Store" />
          <a className={s.quiet} href={appPath(kind, keyPart)}>Already have Awekn? Open it</a>
        </span>
        <DeskQr text={sharedUrl(kind, keyPart)} line="Scan with your phone to open it in Awekn" />
      </div>
      <p className={`${t.caption} ${s.note}`}>
        Awekn is the training log for people who lift. <a href="/">See what it does</a>
      </p>
    </Door>
  );
}
