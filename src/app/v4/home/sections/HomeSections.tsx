// The home page below the hero and the fact row (PLAN.md 3.3 to 3.13, and the dormant 3.15), in priority
// order: Zeno's hook, the tracker, Zeno, the plans, the other trackers, analytics, runners, switching, trust,
// pricing, questions. Lane 1's page.tsx renders <HomeSections /> between FactRow and Closing.
import { TOKENS_SCOPE } from "./ui";
import { Statement } from "./Statement";
import { Tracker } from "./Tracker";
import { Zeno } from "./Zeno";
import { Plans } from "./Plans";
import { Library } from "./Library";
import { Analytics } from "./Analytics";
import { Runners } from "./Runners";
import { Switch } from "./Switch";
import { Trust } from "./Trust";
import { Proof } from "./Proof";
import { PricingTeaser } from "./PricingTeaser";
import { Faq } from "./Faq";
import s from "./sections.module.css";

export function HomeSections() {
  return (
    <div className={[TOKENS_SCOPE, s.root].filter(Boolean).join(" ")}>
      <Statement />
      <Tracker />
      <Zeno />
      <Plans />
      <Library />
      <Analytics />
      <Runners />
      <Switch />
      <Trust />
      <Proof />
      <PricingTeaser />
      <Faq />
    </div>
  );
}
