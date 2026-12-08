import type { Metadata } from "next";
import { AppStoreBadge } from "../v4/ui/AppStoreBadge";
import { Door, DeskQr, doorStyles as s } from "../v4/pages/Door";
import { pageMeta } from "../v4/pages/kit/seo";
import t from "../v4/patterns/type.module.css";
import { APP_STORE_ID } from "../lib/links";
import { cleanPaywallParams, paywallAppPath, paywallUrl, paywallWords } from "../lib/paywallLink";

type P = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: P): Promise<Metadata> {
  const p = cleanPaywallParams(await searchParams);
  return {
    ...pageMeta({ title: "Awekn Pro", description: "Awekn Pro is bought in the Awekn app, through your phone's store.", path: "/paywall", homeCard: true }),
    // Safari's App Store banner: its Open hands this same link to the app
    itunes: { appId: APP_STORE_ID, appArgument: paywallUrl(p) },
    robots: { index: false, follow: true },
  };
}

/**
 * Where awekn.com/paywall lands when the phone did not open the app (lib/paywallLink): from the web app's Pro page
 * and the come-back email. On a phone Apple's own App Store badge comes first (official service marks, as on /download): this page shows mostly because Awekn is not on this
 * phone, where awekn:// is Safari's "address is invalid", and the App Store page itself says Open when Awekn is
 * installed. "Open it" stays as the quiet second way. On a laptop: a code that opens this same link on the phone.
 */
export default async function PaywallDoor({ searchParams }: P) {
  const p = cleanPaywallParams(await searchParams);
  const w = paywallWords(p);
  return (
    <Door kicker="Awekn Pro" title={w.title}>
      <p className={`${t.lead} ${s.line} ${s.phoneText}`}>{w.line}</p>
      <p className={`${t.lead} ${s.line} ${s.deskText}`}>{w.desk}</p>
      <div className={s.actions}>
        <span className={s.phoneOnly}>
          <AppStoreBadge placement="paywall" />
          <a className={s.quiet} href={paywallAppPath(p)}>Already have Awekn? Open it</a>
        </span>
        <DeskQr text={paywallUrl(p)} line="Scan with your phone to continue in Awekn" />
      </div>
      <p className={`${t.caption} ${s.note}`}>
        Everything you log is free, forever. Pro opens the deeper tools. <a href="/pricing">See what Pro adds</a>
      </p>
    </Door>
  );
}
