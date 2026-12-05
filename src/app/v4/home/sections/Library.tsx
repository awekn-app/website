// 3.7 Everything else, in the same record: six living trays, one word each, each a different real screen.
import Link from "next/link";
import { Head } from "./Head";
import { ScreenVideo, type MediaId } from "../../ui";
import t from "../../patterns/type.module.css";
import s from "./sections.module.css";

const CARDS: { title: string; id: MediaId; href: string }[] = [
  { title: "Food", id: "V15", href: "/features/nutrition" },
  { title: "Runs", id: "V16", href: "/features/runs" },
  { title: "Steps", id: "V19", href: "/features/steps" },
  { title: "Body", id: "V20", href: "/features/body" },
  { title: "Supplements", id: "V21", href: "/features/body" },
  { title: "Powerlifting", id: "V22", href: "/features/powerlifting" },
];

export function Library() {
  return (
    <section className={t.section} id="everything" aria-labelledby="everything-h">
      <div className={t.frame}>
        <div className={t.content}>
          <Head id="everything-h" align="center" className={t.headGap} title="Everything else, in the same record." />
          <ul className={s.library}>
            {CARDS.map((c) => (
              <li key={c.title}>
                <Link className={s.card} href={c.href} aria-label={c.title}>
                  <span className={s.cardTitle}>{c.title}</span>
                  <ScreenVideo id={c.id} pauseKey={false} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
