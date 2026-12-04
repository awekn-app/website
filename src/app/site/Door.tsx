import type { ReactNode } from "react";
import { Wordmark } from "./brand/Brand";
import s from "./Door.module.css";

export { s as doorStyles };

/** The frame of a door page (site/Door.module.css). */
export function Door({ kicker, title, children }: { kicker?: string; title: string; children?: ReactNode }) {
  return (
    <main className={s.page}>
      <div className={s.col}>
        <a href="/" aria-label="Awekn home"><Wordmark className={s.word} /></a>
        {kicker ? <p className={s.kicker}>{kicker}</p> : null}
        <h1 className={s.title}>{title}</h1>
        {children}
      </div>
    </main>
  );
}

/** a server-drawn QR code with its line (laptops only) */
export function DeskQr({ svg, line }: { svg: string; line: string }) {
  return (
    <div className={s.deskOnly}>
      <div className={s.qr} role="img" aria-label={line} dangerouslySetInnerHTML={{ __html: svg }} />
      <p className={s.qrLine}>{line}</p>
    </div>
  );
}
