// 3.10 Switch: two steps to bring a history across, then the web companion in one line.
import Link from "next/link";
import { PhoneTray } from "../../patterns/PhoneTray";
import { Head } from "./Head";
import { Reveal } from "../../ui";
import t from "../../patterns/type.module.css";
import s from "./sections.module.css";

export function Switch() {
  return (
    <section className={t.section} id="switch" aria-labelledby="switch-h">
      <div className={t.frame}>
        <div className={t.content}>
          <div className={`${t.grid12} ${s.switchGrid}`}>
            <div className={s.switchCopy}>
              <Head id="switch-h" title="Bring your history with you." />
              <ol className={s.steps}>
                <li className={s.step}>
                  <span className={s.chip}>Step 1</span>
                  <p className={s.stepText}>Download Awekn.</p>
                </li>
                <li className={s.step}>
                  <span className={s.chip}>Step 2</span>
                  <p className={s.stepText}>Import from Hevy or Strong. Exercise names it does not know are matched for you.</p>
                </li>
              </ol>
              <p className={`${t.body} ${s.webLine}`}>
                Planning on a big screen? Use the web app. <Link className={t.link} href="/web">Open the web app</Link>
              </p>
            </div>
            <Reveal kind="tray" className={s.switchMedia}>
              <PhoneTray id="V23" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
