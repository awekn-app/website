import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { APP_STORE } from "../lib/links";
import { IPAD_CHECK, PLAY_LISTING, storeFor, storeUrl } from "../lib/storeFor";
import { qrSvg } from "../lib/qr";
import { smartBanner } from "../lib/attribution";
import { cleanPaywallParams, paywallUrl, paywallWords } from "../lib/paywallLink";
import { DeskQr } from "../site/Door";
import { Mark } from "../site/brand/Brand";
import s from "./paywall.module.css";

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
 * awekn.com/paywall: the link to Awekn Pro. Pro is bought inside the app, through the phone's own store, so an iPhone
 * goes straight to the App Store and an Android phone to Google Play (lib/storeFor, a 307 before anything renders).
 * A laptop gets this page: where Pro is bought, both stores, and a code that opens this same link (plan kept,
 * lib/paywallLink) on the phone in their hand. An iPad asking for the desktop site is sent on to the App Store by the
 * one line of script below.
 */
export default async function Paywall({ searchParams }: P) {
  const store = storeFor((await headers()).get("user-agent"));
  if (store) redirect(storeUrl(store));

  const p = cleanPaywallParams(await searchParams);
  const w = paywallWords(p);
  const qr = await qrSvg(paywallUrl(p));

  return (
    <div className={`legal-page ${s.page}`}>
      <script dangerouslySetInnerHTML={{ __html: IPAD_CHECK }} />
      <nav className="nav">
        <a href="/" className="nav-logo">awekn</a>
        <div className="nav-links">
          <a href="/">Home</a>
          <a href="https://app.awekn.com/sign-in">Log in</a>
        </div>
      </nav>

      <main className={s.main}>
        <section className={s.card} aria-labelledby="pro-h">
          <Mark tone="chrome" className={s.mark} />
          <p className={s.kicker}>Awekn Pro</p>
          <h1 id="pro-h" className={`display chrome-type ${s.title}`}>Pro lives in the app</h1>
          <p className={s.line}>
            Awekn Pro is bought in the Awekn app, through your phone&rsquo;s store. Open this link on your phone, or get
            Awekn from your store below.
          </p>
          <DeskQr svg={qr} line={w.desk} />
          <div className={s.actions}>
            <a className={s.primary} href={APP_STORE} rel="noopener noreferrer">
              <span className={s.small}>Download on the</span>
              <span className={s.big}>App Store</span>
            </a>
            <a className={s.secondary} href={PLAY_LISTING} rel="noopener noreferrer">
              <span className={s.small}>Get it on</span>
              <span className={s.big}>Google Play</span>
            </a>
          </div>
          <p className={s.note}>
            Everything you log is free, forever. Pro opens the deeper tools.{" "}
            <a href="https://app.awekn.com/pro">See what Pro adds</a>.
          </p>
        </section>
      </main>

      <footer className="legal-footer">
        <p>&copy; {new Date().getFullYear()} awekn by Venex Labs. All rights reserved.</p>
      </footer>
    </div>
  );
}
