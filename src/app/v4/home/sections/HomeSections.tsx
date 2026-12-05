// The home page below the hero and the fact row (PLAN.md 3.4 to 3.13), in the order a lifter wants it: the
// tracker, Zeno (one section), runs (the Strava crowd, the second audience, straight after the two lifter sections),
// what the logging turns into, the plans,
// the other trackers, switching, trust, pricing, questions. page.tsx renders <HomeSections /> between FactRow
// and Closing.
import { Tracker } from "./Tracker";
import { Zeno } from "./Zeno";
import { Analytics } from "./Analytics";
import { Runners } from "./Runners";
import { Plans } from "./Plans";
import { Library } from "./Library";
import { Switch } from "./Switch";
import { Trust } from "./Trust";
import { Proof } from "./Proof";
import { PricingTeaser } from "./PricingTeaser";
import { Faq } from "./Faq";
import s from "./sections.module.css";

export function HomeSections() {
  return (
    <div className={s.root}>
      <Tracker />
      <Zeno />
      <Runners />
      <Analytics />
      <Plans />
      <Library />
      <Switch />
      <Trust />
      <Proof />
      <PricingTeaser />
      <Faq />
    </div>
  );
}
