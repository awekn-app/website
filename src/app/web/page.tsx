import { Button } from "../v4/ui";
import Shell from "../v4/pages/kit/Shell";
import { PageHero } from "../v4/pages/kit/Hero";
import { Faq } from "../v4/pages/kit/Faq";
import { MoreInAwekn } from "../v4/pages/kit/Blocks";
import { Breadcrumbs } from "../v4/pages/kit/JsonLd";
import { pageMeta } from "../v4/pages/kit/seo";
import { WEB_APP } from "../lib/links";
import k from "../v4/pages/kit/kit.module.css";
import z from "../v4/pages/Zeno.module.css";

export const metadata = pageMeta({
  title: "The web app",
  description: "Awekn on a big screen: plan splits, edit meals and review your progress at app.awekn.com. Changes reach your phone.",
  path: "/web",
});

export default function WebPage() {
  return (
    <Shell placement="/web">
      <Breadcrumbs trail={[{ name: "Web app", path: "/web" }]} />
      <PageHero
        title="Awekn on a big screen."
        line="Plan splits, edit meals and review your progress at app.awekn.com. Changes reach your phone."
        placement="/web"
        extra={<Button href={WEB_APP}>Open the web app</Button>}
        clip="V24"
      />

      <section className={k.section}>
        <div className={k.frame}>
          <div className={k.content}>
            <p className={`${k.h2} ${z.statement}`} data-reveal="heading">
              Your phone does the lifting. <span className={z.grey}>The web app is for the planning: build a split, edit a meal plan, look back over a block. Every change is on your phone when you open it.</span>
            </p>
          </div>
        </div>
      </section>

      <section className={k.section} style={{ paddingTop: 0 }} aria-label="What the web app is for">
        <div className={k.frame}>
          <div className={`${k.content} ${z.pair}`}>
            <div className={z.pairItem}>
              <h2 className={k.h3} data-reveal="heading">Plan</h2>
              <p className={k.body}>Lay out a split with a keyboard and a big screen, then train it on your phone.</p>
            </div>
            <div className={z.pairItem}>
              <h2 className={k.h3} data-reveal="heading">Review</h2>
              <p className={k.body}>Read your lifts, food and body data at full width, with room for the whole year.</p>
            </div>
          </div>
        </div>
      </section>

      <Faq
        items={[
          { q: "Can I log a workout on the web?", a: "No. Logging lives on your phone, where you train. The web app is for planning, editing and looking back." },
          { q: "Do I need another account?", a: "No. Sign in with the same account you use in the app." },
          { q: "Do changes sync?", a: "Yes. What you change on the web is on your phone, and the other way round." },
        ]}
      />
      <MoreInAwekn after="web" />
    </Shell>
  );
}
