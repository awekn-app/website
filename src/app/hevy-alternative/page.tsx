import type { Metadata } from "next";
import { Landing, landingMetadata } from "../site/Landing";

export const metadata: Metadata = landingMetadata(
  "/hevy-alternative",
  "Coming from Hevy",
  "Move from Hevy or Strong to Awekn with every workout, set and record. Then get the diet, bodyweight trend, powerlifting tools and Zeno on top.",
);

export default function HevyAlternative() {
  return (
    <Landing
      campaign="hevy-page"
      eyebrow="Coming from Hevy or Strong"
      title="Keep every set. Get the rest of your training."
      sub="Bring your whole history across in one file. Then Awekn reads it back to you, next to your food, your bodyweight and your recovery, in one place."
      rows={[
        { title: "Your history, whole", line: "Export a CSV from Hevy or Strong and open it in Awekn. Every workout, set and record comes across, with your bodyweight from Hevy. Lifts it does not know by name are matched for you, and you check the list before anything is saved.", screen: "session" },
        { title: "Records that mean something", line: "An estimated max from every set, records found for you, and a typo never becomes a record. Your old bests keep their dates.", screen: "records" },
        { title: "The diet, in the same app", line: "Calories and macros against your goal, the foods you eat most, and the maintenance your scale actually shows, never a formula.", screen: "calories" },
        { title: "The bodyweight trend", line: "Weigh-ins smoothed into the trend that matters, with your goal on the line.", screen: "weight-chart" },
        { title: "Zeno knows all of it", line: "With Pro, ask why a lift stalled or log a meal in a sentence. Zeno reads your log before it answers.", screen: "home" },
      ]}
      faq={[
        { q: "How do I move my Hevy data to Awekn?", a: "In Hevy, export your workout data as a CSV file. In Awekn, open Settings, Account, Bring your history, and choose the file. You see what will come across before anything is saved." },
        { q: "Does it work with Strong too?", a: "Yes. Strong's CSV export imports the same way." },
        { q: "What if a lift has a different name in Awekn?", a: "Awekn matches the names it does not know to its own library and shows you every match first. A lift with no match comes across as your own exercise." },
        { q: "Can I undo an import?", a: "Yes. You can remove an import later from the same screen, and only the imported workouts go." },
        { q: "Is there a web version?", a: "Yes. app.awekn.com is the same account on a big screen, for planning and reading your trends." },
      ]}
      closing="Bring your record home."
    />
  );
}
