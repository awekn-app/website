// 3.10 Switch: two steps to bring a history across, then the web companion in one line. Text-led on purpose: the
// import has no recorded clip yet, and showing another screen in its place would show the wrong thing.
import Link from "next/link";
import { Head } from "./Head";
import t from "../../patterns/type.module.css";
import s from "./sections.module.css";

export function Switch() {
  return (
    <section className={t.section} id="switch" aria-labelledby="switch-h">
      <div className={t.frame}>
        <div className={t.content}>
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
          <p className={`${t.body} ${s.webLine}`}>
            Planning on a big screen? Use the web app. <Link className={t.link} href="/web">Open the web app</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
