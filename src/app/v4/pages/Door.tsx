import type { ReactNode } from "react";
import { PageShell } from "../ui/PageShell";
import { qrPath } from "../../lib/qr";
import { DoorHead, doorStyles as s } from "./DoorHead";
import t from "../patterns/type.module.css";

export { DoorHead, DoneMark, doorStyles } from "./DoorHead";

/**
 * A door page: one screen between a link and the app (a shared profile, post or routine, the Pro link, a confirmed
 * email, an unsubscribe). The site's frame (nav, the black sheet, the footer), then one centred column: a caption,
 * one line of display type, a sentence, the way in. Nothing moves in: the page is there when it loads.
 * A page whose words wait on the browser (the link is read there) leaves out the title and draws DoorHead itself.
 */
export function Door({ kicker, title, done = false, children }: { kicker?: string; title?: string; done?: boolean; children?: ReactNode }) {
  return (
    <PageShell closing={false}>
      <section className={s.wrap}>
        <div className={t.frame}>
          <div className={s.col}>
            {title ? <DoorHead kicker={kicker} title={title} done={done} /> : null}
            {children}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

/**
 * The code a laptop scans to open this same link on the phone (a universal link: straight into the app when it is
 * there). Drawn on the server as one SVG path; laptops only (a phone acts on the page instead).
 */
export function DeskQr({ text, line }: { text: string; line: string }) {
  const { size, d } = qrPath(text);
  return (
    <div className={s.deskOnly}>
      <div className={s.qr}>
        <svg viewBox={`-4 -4 ${size + 8} ${size + 8}`} role="img" aria-label={line} shapeRendering="crispEdges">
          <rect x="-4" y="-4" width={size + 8} height={size + 8} fill="#fff" />
          <path d={d} fill="#000" />
        </svg>
        <p className={t.caption}>{line}</p>
      </div>
    </div>
  );
}
