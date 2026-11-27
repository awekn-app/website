import type { Metadata } from "next";
import { Door, DeskQr, doorStyles as s } from "../site/Door";
import { StoreLink } from "../site/Campaign";
import { qrSvg } from "../lib/qr";
import { SITE } from "../lib/links";
import { smartBanner } from "../lib/attribution";
import { paywallAppLink, paywallUrl, paywallWords, readPlan } from "../lib/paywall";

type P = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export const metadata: Metadata = {
  title: "Awekn Pro",
  description: "Awekn Pro is bought inside the Awekn app, through the App Store.",
  alternates: { canonical: `${SITE}/paywall` },
  other: { "apple-itunes-app": smartBanner({ appArgument: `${SITE}/paywall`, campaign: "pro-link" }) },
  // a hand-off page, not a page to find in search
  robots: { index: false, follow: true },
};

function searchOf(q: Record<string, string | string[] | undefined>): string {
  const u = new URLSearchParams();
  for (const [k, v] of Object.entries(q)) if (typeof v === "string") u.set(k, v);
  return u.toString();
}

export default async function Paywall({ searchParams }: P) {
  const q = await searchParams;
  const plan = readPlan(q.plan);
  const w = paywallWords(plan);
  const qr = await qrSvg(paywallUrl(plan, searchOf(q)));
  return (
    <Door kicker="Awekn Pro" title={w.title}>
      <p className={`${s.line} ${s.phoneText}`}>{w.phone}</p>
      <p className={`${s.line} ${s.deskText}`}>{w.desk}</p>
      <div className={s.actions}>
        <span className={s.phoneOnly}>
          <StoreLink className={s.primary}>Get Awekn on the App Store</StoreLink>
          <a className={s.quiet} href={paywallAppLink(plan)}>Already have Awekn? Open it</a>
        </span>
        <DeskQr svg={qr} line={w.qr} />
      </div>
      <p className={s.note}>Awekn is the training log for people who lift. <a href="/">See what it does</a>.</p>
    </Door>
  );
}
