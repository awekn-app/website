// 3.13 The FAQ, with its FAQPage JSON-LD.
import { FaqList, type Faq as FaqItem } from "../../patterns/FaqList";
import { Reveal } from "../../ui";
import t from "../../patterns/type.module.css";
import s from "./sections.module.css";

export const HOME_FAQ: FaqItem[] = [
  { q: "Do I need Pro to log?", a: "No. Logging has no limit on sets or workouts. Pro adds full history, deeper analytics and more, and you get it in the app." },
  { q: "What is Zeno?", a: "Zeno is your training companion inside Awekn. It reads your training, food and body data, answers questions about it, and can log, plan and adjust for you after you confirm." },
  { q: "Where do the plans come from?", a: "Each built-in plan is written from training research and lists its references inside the app." },
  { q: "Can I bring my workouts from Hevy or Strong?", a: "Yes. Export from either app and import the file. Your sets, dates and exercises come with you." },
  { q: "Does it work without signal?", a: "Yes. Everything is saved on your phone first and syncs when you are back online." },
  { q: "Does it track runs?", a: "Yes. Runs, walks and rides with GPS, splits, pace and elevation, next to your lifting." },
  { q: "Is it on Android?", a: "Not yet. Awekn is on iPhone today, and Android is coming." },
  { q: "What happens to my data if I stop paying?", a: "Nothing is deleted. Older history is hidden without Pro and comes back when you return to Pro. You can still export it every 30 days." },
];

export function Faq() {
  return (
    <section className={t.section} id="faq" aria-labelledby="faq-h">
      <div className={t.frame}>
        <div className={t.content}>
          <div className={`${t.grid12} ${s.faqGrid}`}>
            <Reveal as="h2" id="faq-h" className={`${t.h2} ${s.faqTitle}`}>Questions, answered.</Reveal>
            <div className={s.faqList}>
              <FaqList items={HOME_FAQ} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
