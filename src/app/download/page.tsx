import { existsSync } from "node:fs";
import { join } from "node:path";
import { StoreCTA } from "../v4/ui";
import { AppStoreBadge } from "../v4/ui/AppStoreBadge";
import Shell from "../v4/pages/kit/Shell";
import { pageMeta } from "../v4/pages/kit/seo";
import { QR_PATH, QR_SIZE } from "../v4/pages/qr.generated";
import { WEB_APP } from "../lib/links";
import k from "../v4/pages/kit/kit.module.css";
import s from "../v4/pages/Download.module.css";

export const metadata = pageMeta({
  title: "Download",
  description: "Get Awekn, the World's Smartest Gym and Fitness App. Smart enough to cite its sources. Free on iPhone. Android is coming.",
  path: "/download",
});

// Apple's official badge artwork, when its file is in public/ (it is Apple's, so it is added by hand from Apple's
// marketing tools, never redrawn); until then the brand's own key.
const BADGE_ART = "/v4/brand/app-store-badge.svg";
const OFFICIAL_BADGE = existsSync(join(process.cwd(), "public", BADGE_ART));

export default function DownloadPage() {
  return (
    <Shell placement="/download" closing={false}>
      <section className={s.wrap}>
        <div className={k.frame}>
          <h1 className={`${s.h1} ${k.heroIn}`}>Get Awekn.</h1>
          <p className={`${k.lead} ${s.line} ${k.heroIn2}`}>The World&apos;s Smartest Gym and Fitness App. Smart enough to cite its sources.</p>
          <div className={`${k.actions} ${k.center} ${s.big} ${k.heroIn3}`}>
            {OFFICIAL_BADGE ? (
              <AppStoreBadge placement="page:/download" src={BADGE_ART} />
            ) : (
              <StoreCTA placement="page:/download" label="Get Awekn on the App Store" />
            )}
          </div>
          <div className={`${s.qr} ${k.heroIn3}`}>
            <svg viewBox={`-4 -4 ${QR_SIZE + 8} ${QR_SIZE + 8}`} role="img" aria-label="QR code for Awekn on the App Store" shapeRendering="crispEdges">
              <rect x="-4" y="-4" width={QR_SIZE + 8} height={QR_SIZE + 8} fill="#fff" />
              <path d={QR_PATH} fill="#000" />
            </svg>
            <p className={k.caption}>Scan with your iPhone camera.</p>
          </div>
          <div className={s.others}>
            <p className={k.body}>Free on iPhone. Android is coming.</p>
            <p className={k.caption}>Planning on a big screen? <a href={WEB_APP} className={k.link}>Open the web app</a></p>
          </div>
        </div>
      </section>
    </Shell>
  );
}
