// 3.12 The pricing teaser: the one heat key on this stretch of the page.
import { Head } from "./Head";
import { Button, StoreCTA } from "../../ui";
import t from "../../patterns/type.module.css";
import s from "./sections.module.css";

export function PricingTeaser() {
  return (
    <section className={`${t.section} ${s.endsOnText}`} id="pricing" aria-labelledby="pricing-h">
      <div className={t.frame}>
        <div className={t.content}>
          <Head
            id="pricing-h"
            align="center"
            title="Free to log, for as long as you lift."
            line="Pro adds your full history, deeper analytics, route planning, powerlifting tools and more Zeno."
            actions={
              <>
                <StoreCTA placement="pricing-teaser" />
                <Button href="/pricing">See pricing</Button>
              </>
            }
          />
        </div>
      </div>
    </section>
  );
}
