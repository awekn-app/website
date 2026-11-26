import { Door, DeskQr, doorStyles as s } from "./Door";
import { StoreLink } from "./Campaign";
import { qrSvg } from "../lib/qr";
import { SITE } from "../lib/links";
import { appPath, sharedWords, type SharedKind } from "../lib/shared";

/**
 * A shared profile, post or routine for someone without the app open: what the link is, "Open in Awekn" (the app's
 * own scheme, for a phone that has it), the App Store, and on a laptop a code that opens this same link on the
 * phone (a universal link: straight into the app when it is there).
 */
export async function SharedLanding({ kind, keyPart, handle }: { kind: SharedKind; keyPart: string; handle?: string | null }) {
  const w = sharedWords(kind, handle);
  const url = `${SITE}/${kind}/${encodeURIComponent(keyPart)}`;
  const qr = await qrSvg(url);
  return (
    <Door kicker={w.kicker} title={w.title}>
      <p className={s.line}>{w.line}</p>
      <div className={s.actions}>
        <span className={s.phoneOnly}>
          <a className={s.primary} href={appPath(kind, keyPart)}>Open in Awekn</a>
          <StoreLink className={s.quiet}>Get Awekn on the App Store</StoreLink>
        </span>
        <DeskQr svg={qr} line="Scan with your phone to open it in Awekn" />
      </div>
      <p className={s.note}>Awekn is the training log for people who lift. <a href="/">See what it does</a>.</p>
    </Door>
  );
}
