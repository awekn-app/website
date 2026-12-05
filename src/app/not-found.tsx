import type { Metadata } from "next";
import { PageShell } from "./v4/ui/PageShell";
import { Button } from "./v4/ui/Button";
import { StoreCTA } from "./v4/ui/StoreCTA";
import t from "./v4/patterns/type.module.css";
import s from "./not-found.module.css";

// The branded 404: the nav, a way back and the footer, never the stock page. Next sets its own noindex here.
export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist. The World's Smartest Gym and Fitness App, smart enough to cite its sources, is one tap away.",
};

export default function NotFound() {
  return (
    <PageShell closing={false}>
      <section className={s.wrap}>
        <div className={t.frame}>
          <div className={`${t.content} ${s.copy}`}>
            <p className={`${t.caption} ${s.code}`}>404</p>
            <h1 className={t.close}>This page is not here.</h1>
            <p className={t.lead}>The link may be old, or the address has a typo. Everything else is where you left it.</p>
            <div className={t.actions}>
              <StoreCTA placement="404" />
              <Button href="/">Back to the home page</Button>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
