// 3.8 Analytics: a calm carousel of four clips on the content edge, then an open loop only the app can close.
import { Carousel, type Slide } from "../../patterns/Carousel";
import { Head } from "./Head";
import { ZenoMark } from "./ZenoMark";
import t from "../../patterns/type.module.css";
import s from "./sections.module.css";

const SLIDES: Slide[] = [
  // cropped to the number and its chart, under the header and above the in-app key
  { id: "V10", caption: "Your deadlift's estimated max, week by week. Every lift has one.", focus: 0.18 },
  { id: "V11", caption: "Sets per muscle this week, front and back.", focus: 0.12 },
  { id: "V13", caption: "Your month, told back to you.", focus: 0.22 },
  { id: "V12", caption: "A streak that respects rest days.", focus: 0.06 },
];

export function Analytics() {
  return (
    <section className={`${t.section} ${s.endsOnText}`} id="analytics" aria-labelledby="analytics-h">
      <div className={t.frame}>
        <div className={t.content}>
          <Head id="analytics-h" className={t.headGap} title="What your logging turns into." />
        </div>
      </div>
      <Carousel slides={SLIDES} label="Analytics in the app" />
      <div className={t.frame}>
        <div className={t.content}>
          <p className={s.openLoop}>
            <ZenoMark size={20} />
            <span>Ask Zeno what it noticed about your last 4 weeks.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
