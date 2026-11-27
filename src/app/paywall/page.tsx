import type { Metadata } from "next";
import { Door, DeskQr, doorStyles as s } from "../site/Door";
import { StoreLink } from "../site/Campaign";
import { qrSvg } from "../lib/qr";
import { smartBanner } from "../lib/attribution";
import { cleanPaywallParams, paywallAppPath, paywallUrl, paywallWords } from "../lib/paywallLink";

type P = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: P): Promise<Metadata> {
  const p = cleanPaywallParams(await searchParams);
  return {
    title: "Awekn Pro",
    description: "Awekn Pro is bought in the Awekn app, through your phone's store.",
    alternates: { canonical: "https://awekn.com/paywall" },
    // the Smart App Banner's Open hands this same link to the app
    other: { "apple-itunes-app": smartBanner({ appArgument: paywallUrl(p), campaign: "paywall-link" }) },
    robots: { index: false, follow: true },
  };
}

/**
 * Where awekn.com/paywall lands when the phone did not open the app (lib/paywallLink). On a phone the App Store comes
 * first: this page shows mostly because Awekn is not on this phone, where awekn:// is Safari's "address is invalid"
 * error, and the App Store page itself says Open when Awekn is installed. "Open it" stays as the quiet second way
 * (a mail app's own browser that skipped the universal link). On a laptop: a code that opens this same link on the
 * phone.
 */
export default async function PaywallDoor({ searchParams }: P) {
  const p = cleanPaywallParams(await searchParams);
  const w = paywallWords(p);
  const qr = await qrSvg(paywallUrl(p));
  return (
    <Door kicker="Awekn Pro" title={w.title}>
      <p className={`${s.line} ${s.phoneText}`}>{w.line}</p>
      <p className={`${s.line} ${s.deskText}`}>{w.desk}</p>
      <div className={s.actions}>
        <span className={s.phoneOnly}>
          <StoreLink className={s.primary}>Get Awekn on the App Store</StoreLink>
          <a className={s.quiet} href={paywallAppPath(p)}>Already have Awekn? Open it</a>
        </span>
        <DeskQr svg={qr} line="Scan with your phone to continue in Awekn" />
      </div>
      <p className={s.note}>
        Everything you log is free, forever. Pro opens the deeper tools. <a href="https://app.awekn.com/pro">See what Pro adds</a>.
      </p>
    </Door>
  );
}
