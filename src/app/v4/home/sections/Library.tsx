// 3.7 Everything else, in the same record: six trays, two across, each a different real screen at a size its numbers
// read at, cut to the part of the screen the card is about (--focus: where the shot's top edge cuts the screen, as a
// share of its height). The page's director plays the two most visible; the rest hold their payoff poster.
import Link from "next/link";
import type { CSSProperties } from "react";
import { Head } from "./Head";
import { ScreenVideo, type MediaId } from "../../ui";
import t from "../../patterns/type.module.css";
import s from "./sections.module.css";

const CARDS: { title: string; line: string; id: MediaId; href: string; focus: number }[] = [
  { title: "Food", line: "15,052 foods, searched offline, in the portions people eat.", id: "V15", href: "/features/nutrition", focus: 0.055 },
  { title: "Runs", line: "Runs, walks and rides on GPS, next to your lifts.", id: "V16", href: "/features/runs", focus: 0.3 },
  { title: "Steps", line: "Every day against your goal, read from Apple Health.", id: "V19", href: "/features/steps", focus: 0.155 },
  { title: "Body", line: "Your weight as a trend, read back to you plainly.", id: "V20", href: "/features/body", focus: 0.1 },
  { title: "Supplements", line: "Your stack as a capsule tray. Tap a dose to log it.", id: "V21", href: "/features/body", focus: 0.12 },
  { title: "Powerlifting", line: "Today's squat, bench and deadlift, with plates per side.", id: "V22", href: "/features/powerlifting", focus: 0.13 },
];

export function Library() {
  return (
    <section className={t.section} id="everything" aria-labelledby="everything-h">
      <div className={t.frame}>
        <div className={t.content}>
          <Head id="everything-h" className={t.headGap} title="Everything else, in the same record." />
          <ul className={s.library}>
            {CARDS.map((c, i) => (
              <li key={c.title}>
                {/* named by its own visible title and line (labelledby, so the name matches what is read on screen;
                    the clip's hidden caption stays out of the link's name) */}
                <Link className={s.card} href={c.href} aria-labelledby={`lib-${i}-t lib-${i}-l`}>
                  <span className={s.cardCopy}>
                    <span className={s.cardTitle} id={`lib-${i}-t`}>{c.title}</span>
                    <span className={s.cardLine} id={`lib-${i}-l`}>{c.line}</span>
                  </span>
                  <span className={s.cardShot} style={{ "--focus": c.focus } as CSSProperties}>
                    <ScreenVideo id={c.id} pauseKey={false} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
