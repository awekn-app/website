// 3.11 Trust, in two tones.
import { TwoTone } from "../../patterns/TwoTone";
import t from "../../patterns/type.module.css";
import s from "./sections.module.css";

export function Trust() {
  return (
    <section className={t.section} id="trust" aria-labelledby="trust-h">
      <div className={t.frame}>
        <div className={t.content}>
          <div className={s.trust}>
            <TwoTone
              id="trust-h"
              parts={[
                { text: "Your data stays yours.", tone: "white" },
                { text: "No ads and nothing sold. Stop paying and your history is hidden, never deleted, and you can still export it.", tone: "grey" },
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
