// 3.4 The workout tracker: the sticky scroller, five clips, one footnoted line. The first is a close-up of the rows
// (V27), so it never repeats the hero's full screen.
import { StickyScroller, type ScrollerItem } from "../../patterns/StickyScroller";
import { PhoneTray } from "../../patterns/PhoneTray";
import { Footnote, Reveal } from "../../ui";
import t from "../../patterns/type.module.css";
import s from "./sections.module.css";

const ITEMS: ScrollerItem[] = [
  { id: "last-time", heading: "Last time, already filled in.", line: "Your previous weights and reps wait in every row. Change one number and tap done.", media: <PhoneTray id="V27" /> },
  { id: "rest", heading: "Rest that rings on time.", line: "The timer rings with the phone locked, and the set sits on your lock screen.", media: <PhoneTray id="V03" /> },
  { id: "records", heading: "Records, caught live.", line: "Beat your best and the gold mark lands on that set.", media: <PhoneTray id="V02" /> },
  { id: "plates", heading: "Plates, worked out.", line: "Type the weight. See what goes on each side.", media: <PhoneTray id="V04" /> },
  { id: "finish", heading: "A finish worth reading.", line: "Every session ends on what you trained, what you lifted and how it held against last time.", media: <PhoneTray id="V05" /> },
];

export function Tracker() {
  return (
    <section className={`${t.section} ${s.endsOnText}`} id="tracker" aria-labelledby="tracker-h">
      <div className={t.frame}>
        <div className={t.content}>
          <StickyScroller
            title={<Reveal as="h2" id="tracker-h" className={t.h2}>Made for the middle of a set.</Reveal>}
            items={ITEMS}
            caption={
              <p className={`${t.caption} ${s.trackerCaption}`}>
                Estimated maxes read your effort on the RPE chart coaches use.<Footnote n={1} />
              </p>
            }
          />
        </div>
      </div>
    </section>
  );
}
