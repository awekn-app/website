// 3.12 The Pro teaser: the one heat key on this stretch of the page. No price (founder 2026-12-12): Pro is got in the app.
import { Head } from "./Head";
import { Button, StoreCTA } from "../../ui";
import t from "../../patterns/type.module.css";
import s from "./sections.module.css";

export function PricingTeaser() {
  return (
    <section className={`${t.section} ${s.endsOnText}`} id="pro" aria-labelledby="pro-h">
      <div className={t.frame}>
        <div className={t.content}>
          <Head
            id="pro-h"
            align="center"
            title="Get Pro in the app."
            line="Pro adds your full history, deeper analytics, route planning, powerlifting tools and more Zeno."
            actions={
              <>
                <StoreCTA placement="pro-teaser" />
                <Button href="/pro">See what Pro adds</Button>
              </>
            }
          />
        </div>
      </div>
    </section>
  );
}
