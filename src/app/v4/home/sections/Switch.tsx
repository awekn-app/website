// 3.10 Switch: two steps to bring a history across beside the import itself playing (V23: the import screen, the
// export read, the split and names matched, then the history in; Awekn screens only, no system file picker), then the web companion in one line.
import Link from "next/link";
import { Head } from "./Head";
import { PhoneTray } from "../../patterns/PhoneTray";
import { Reveal } from "../../ui";
import t from "../../patterns/type.module.css";
import s from "./sections.module.css";

export function Switch() {
  return (
    <section className={`${t.section} ${s.endsOnText}`} id="switch" aria-labelledby="switch-h">
      <div className={t.frame}>
        <div className={t.content}>
          <div className={`${t.grid12} ${s.switchGrid}`}>
            <div className={s.switchCopy}>
              <Head id="switch-h" className={t.headGap} title="Bring your history with you." />
              <ol className={s.steps}>
                <li className={s.step}>
                  <span className={s.chip}>Step 1</span>
                  <p className={s.stepText}>Download Awekn.</p>
                  <p className={s.stepNote}>Free on iPhone, and logging stays free.</p>
                </li>
                <li className={s.step}>
                  <span className={s.chip}>Step 2</span>
                  <p className={s.stepText}>Import your workouts from Hevy or Strong.</p>
                  <p className={s.stepNote}>Every date, set and rep comes with you. Hevy exercise names it does not know are matched for you.</p>
                </li>
              </ol>
            </div>
            <Reveal kind="tray" className={s.switchMedia}>
              <PhoneTray id="V23" />
            </Reveal>
          </div>
          <p className={`${t.body} ${s.webLine}`}>
            Planning on a big screen? Use the web app. <Link className={t.link} href="/web">Open the web app</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
