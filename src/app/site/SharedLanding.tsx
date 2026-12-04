import { Door, DeskQr, doorStyles as s } from "./Door";
import { StoreLink } from "./Campaign";
import { qrSvg } from "../lib/qr";
import { SITE } from "../lib/links";
import { appPath, sharedWords, type SharedKind } from "../lib/shared";

/**
 * A shared profile, post or routine for someone without the app open: what the link is, the App Store first (with
 * Awekn installed the universal link usually opened the app before this page loaded, so whoever reads this most
 * likely has not got it; the app's own scheme with no app behind it is Safari's "address is invalid"), then "Already
 * have Awekn? Open it" for the rest; on a laptop a code that opens this same link on the phone (a universal link:
 * straight into the app when it is there), with words that fit a laptop.
 */
export async function SharedLanding({ kind, keyPart, handle }: { kind: SharedKind; keyPart: string; handle?: string | null }) {
  const w = sharedWords(kind, handle);
  const url = `${SITE}/${kind}/${encodeURIComponent(keyPart)}`;
  const qr = await qrSvg(url);
  return (
    <Door kicker={w.kicker} title={w.title}>
      <p className={`${s.line} ${s.phoneText}`}>{w.line}</p>
      <p className={`${s.line} ${s.deskText}`}>{w.desk}</p>
      <div className={s.actions}>
        <span className={s.phoneOnly}>
          <StoreLink className={s.primary}>Get Awekn on the App Store</StoreLink>
          <a className={s.quiet} href={appPath(kind, keyPart)}>Already have Awekn? Open it</a>
        </span>
        <DeskQr svg={qr} line="Scan with your phone to open it in Awekn" />
      </div>
      <p className={s.note}>Awekn is the training log for people who lift. <a href="/">See what it does</a>.</p>
    </Door>
  );
}
