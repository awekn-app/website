import type { Metadata } from "next";
import { Landing, landingMetadata } from "../site/Landing";

export const metadata: Metadata = landingMetadata(
  "/bodybuilding",
  "Bodybuilding tracker",
  "A bodybuilding log and diet tracker in one: splits as cycles, hard sets per muscle, the bodyweight trend, macros, supplements and progress photos.",
);

export default function Bodybuilding() {
  return (
    <Landing
      campaign="bb-page"
      eyebrow="For the physique"
      title="Every muscle, every meal, one record."
      sub="The training, the diet and the scale in one app, so you can see what is working before the mirror does."
      rows={[
        { title: "Hard sets per muscle", line: "Every working set counted to the muscles it trains, against the range that grows them. The map lights up what you hit this week.", screen: "muscles" },
        { title: "Splits as cycles", line: "Push, pull, legs or your own: the week as a cycle, with last time's weight and reps filled in when you start.", screen: "workout" },
        { title: "Macros without the guesswork", line: "Calories and protein against your goal, the foods you eat most, and the maintenance your own scale shows.", screen: "calories" },
        { title: "The trend, not the noise", line: "Daily weigh-ins smoothed into the trend, with your goal on the line. Photos line up by pose to prove it.", screen: "weight" },
        { title: "The stack, ticked off", line: "Supplements on their own schedule, with a reminder that sounds like a person.", screen: "supplements" },
      ]}
      faq={[
        { q: "Does Awekn track macros and calories?", a: "Yes. Log food from a large database or your own meals, and see calories, protein, carbs and fat against your goals." },
        { q: "Can I track progress photos?", a: "Yes. Photos are kept by pose, so then and now line up." },
        { q: "Does it work offline?", a: "Yes. Awekn keeps your data on your phone first and syncs when you are back online." },
        { q: "Is there a powerlifting mode?", a: "Yes, with RPE, e1RM, meets and DOTS. You can switch modes any time." },
      ]}
      closing="Build it on the record."
    />
  );
}
