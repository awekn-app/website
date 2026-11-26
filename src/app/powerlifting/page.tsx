import type { Metadata } from "next";
import { Landing, landingMetadata } from "../site/Landing";

export const metadata: Metadata = landingMetadata(
  "/powerlifting",
  "Powerlifting tracker",
  "A powerlifting log built for the platform: RPE and e1RM from every set, training blocks, attempt selection and meet day, DOTS and IPF points.",
);

export default function Powerlifting() {
  return (
    <Landing
      campaign="pl-page"
      eyebrow="For the platform"
      title="Built for meet day."
      sub="Squat, bench and deadlift read back as a lifter reads them: what you moved, how hard it was, and what it says about your total."
      rows={[
        { title: "e1RM from every set", line: "Log the weight, the reps and the RPE. Awekn estimates your max from every set, so a heavy triple counts, not only a true single.", screen: "deadlift" },
        { title: "A block, not a list", line: "Plan a training block with its weeks and its peak, and see each lift's estimated max climb across it.", screen: "squat" },
        { title: "Attempts and meet day", line: "Pick openers, seconds and thirds from your numbers, run the day with the plates loaded for you, and read your DOTS and IPF points after.", screen: "records" },
        { title: "Every session, read back", line: "Volume, every set against its estimated max, and the records it set.", screen: "session" },
      ]}
      faq={[
        { q: "Does Awekn calculate DOTS and IPF points?", a: "Yes, from your bodyweight and your total, for every meet you log." },
        { q: "Can I log RPE?", a: "Yes. Every set takes an RPE, and the estimated max uses it." },
        { q: "Does it work in kilograms and pounds?", a: "Yes. Pick your unit once; every number, card and chart follows it." },
        { q: "Can I use it for bodybuilding too?", a: "Yes. Awekn has a bodybuilding mode as well, and you can switch any time." },
      ]}
      closing="Your total, on the record."
    />
  );
}
