import type { MediaId } from "../media.generated";
import type { QA } from "./kit/Faq";
import limits from "../../../content/limits.json";

/**
 * Every feature, in the order the site tells them (the founder brief section 4: gym people first, then runners): the
 * tracker and Zeno, analytics, runs, plans, food, steps, body, powerlifting, community, import and the web app.
 * Deep pages (4.1) are generated from the `page` entries. Every line here is checked against the app (section 11).
 */

export type FeatureSlug =
  | "workout-tracker" | "zeno" | "plans" | "analytics" | "nutrition" | "runs" | "steps" | "body"
  | "powerlifting" | "community" | "import" | "web";

export type FeaturePage = {
  /** <title> and meta description */
  metaTitle: string;
  description: string;
  h1: string;
  line: string;
  clip: MediaId;
  /** a row without a clip of its own (no recording shows exactly it) is said as a statement, never shown with a borrowed screen */
  rows: Array<{ title: string; line: string; clip?: MediaId }>;
  /** the scroller's heading on wide screens */
  rowsTitle: string;
  /** a footnoted science line, when true (section 11 lists the footnote-eligible claims) */
  science?: { text: string; grey: string; ref: number; refLabel: string };
  /** the page's one Ask Zeno open loop */
  ask: { lead: string; grey: string };
  faq: QA[];
};

export type Feature = {
  slug: FeatureSlug;
  href: string;
  /** the one-word title for tiles and the More row */
  word: string;
  /** one short line for the More row */
  tile: string;
  /** the hub row: a title and a line */
  hubTitle: string;
  hubLine: string;
  hubClip: MediaId;
  page?: FeaturePage;
};

const W = limits.freeWindowDays;

export const FEATURES: Feature[] = [
  {
    slug: "workout-tracker",
    href: "/features/workout-tracker",
    word: "Tracker",
    tile: "Log a set in one tap.",
    hubTitle: "Workout tracker",
    hubLine: "Last time filled in, rest that rings with the phone locked, records caught live and plates worked out.",
    hubClip: "V01",
    page: {
      metaTitle: "Workout tracker",
      description:
        "Log a set in one tap. Last time's weights already filled in, a rest timer that rings with the phone locked, records caught live, plate maths and a finish worth reading.",
      h1: "Log a set in one tap.",
      line: "Last time filled in, rest that rings, records caught live, plates worked out.",
      clip: "V01",
      rowsTitle: "Built for the minute between sets.",
      rows: [
        { title: "Last time, already filled in.", line: "Your previous weights and reps wait in every row. Change one number and tap done.", clip: "V27" },
        { title: "Rest that rings on time.", line: "The timer rings with the phone locked, and the set sits on your lock screen.", clip: "V03" },
        { title: "Records, caught live.", line: "Beat your best and the gold mark lands on that set.", clip: "V02" },
        { title: "Plates, worked out.", line: "Type the weight. See what goes on each side.", clip: "V04" },
        { title: "A finish worth reading.", line: "Every session ends on what you trained, what you lifted and how it held against last time.", clip: "V05" },
      ],
      science: {
        text: "Estimated maxes read your effort on the RPE chart coaches use.",
        grey: "No effort logged counts as a set to failure, so an estimate is never inflated.",
        ref: 1,
        refLabel: "the RTS RPE chart",
      },
      ask: { lead: "Ask Zeno what your next session should be.", grey: "It has read the last one." },
      faq: [
        { q: "Does it work without signal?", a: "Yes. Every set is saved on your phone first and syncs when you are back online." },
        { q: "Does the rest timer ring when my phone is locked?", a: "Yes. It rings on time with the screen off, and the set and the rest show on your lock screen." },
        { q: "How are records worked out?", a: "Each set's estimated max is read from the RPE chart at the reps you did plus the reps you had left. Beat your best and the record mark lands on that set." },
        { q: "Can I add my own exercises?", a: `Yes. The free plan includes ${limits.freeCaps.customExercises} custom exercises, each mapped to the muscles it trains. Pro raises the limit.` },
        { q: "Is logging free?", a: "Yes. Logging has no limit on sets or workouts on the free plan." },
      ],
    },
  },
  {
    slug: "zeno",
    href: "/zeno",
    word: "Zeno",
    tile: "Your training companion. It knows every set.",
    hubTitle: "Zeno",
    hubLine: "It reads your sets, meals and weigh-ins before it answers, shows which numbers it used, and anything it changes comes with Undo.",
    hubClip: "V06",
  },
  {
    slug: "analytics",
    href: "/features/analytics",
    word: "Analytics",
    tile: "What your logging turns into.",
    hubTitle: "Analytics",
    hubLine: "Estimated maxes week by week, sets per muscle, an honest streak and a monthly recap.",
    hubClip: "V10",
    page: {
      metaTitle: "Workout analytics",
      description:
        "See what is actually working: every lift's estimated max week by week, sets per muscle on a body map, consistency and a monthly recap, from what you logged.",
      h1: "See what is actually working.",
      line: "Estimated maxes, sets per muscle, consistency and a monthly recap from what you logged.",
      clip: "V10",
      rowsTitle: "What your logging turns into.",
      rows: [
        { title: "Every lift's estimated max.", line: "Week by week, so a stall shows up before it costs you a month.", clip: "V10" },
        { title: "Sets per muscle, front and back.", line: "This week's hard sets on a body map, with the range that grows a muscle.", clip: "V11" },
        { title: "Your month, told back to you.", line: "A recap of what you lifted, what moved and what you kept.", clip: "V13" },
        { title: "A streak that respects rest days.", line: "Rest days from your split never break it.", clip: "V12" },
      ],
      science: {
        text: "Every estimated max comes from one curve, the RPE chart coaches use.",
        grey: "Only sets of 10 effective reps or fewer can set one.",
        ref: 1,
        refLabel: "the RTS RPE chart",
      },
      ask: { lead: "Ask Zeno what it noticed about your last 4 weeks.", grey: "" },
      faq: [
        { q: "What is an estimated max?", a: "The most you could lift for one rep, worked out from a set you did. Awekn reads it from the RPE chart at your reps plus the reps you had left." },
        { q: "How far back can I see?", a: `The free plan shows your last ${W} days. Pro shows your full history. Nothing older is deleted; it is hidden until you return to Pro.` },
        { q: "Can I export my data?", a: "Yes. Export to PDF, CSV or JSON at any time, on any plan." },
        { q: "Do rest days break my streak?", a: "No. Rest days in your split count as kept." },
      ],
    },
  },
  {
    slug: "runs",
    href: "/features/runs",
    word: "Runs",
    tile: "Your runs, next to your lifts.",
    hubTitle: "Runs",
    hubLine: "Free GPS recording for runs, walks and rides, next to your lifts, so Zeno sees both. Pro adds splits, grade-adjusted pace and route planning.",
    hubClip: "V18",
    page: {
      metaTitle: "Running tracker for lifters",
      description:
        "Your runs, next to your lifts: free GPS recording for runs, walks and rides, best efforts, route replay and GPX export in the same app as your training. Pro adds splits, grade-adjusted pace and route planning.",
      h1: "Your runs, next to your lifts.",
      line: "Record runs, walks and rides with GPS for free, in the same record as your training, and replay any route. Pro adds splits, grade-adjusted pace and route planning.",
      clip: "V18",
      rowsTitle: "Every run, on the record.",
      rows: [
        { title: "Record with GPS.", line: "Runs, walks and rides, with your two chosen stats on the lock screen.", clip: "V16" },
        { title: "Splits, pace and best efforts.", line: "Your records: longest, fastest and most climb. On Pro, every split and pace adjusted for hills.", clip: "V17" },
      ],
      science: {
        text: "Your week is measured against the World Health Organization's 150 active minutes.",
        grey: "Hard efforts count double.",
        ref: 3,
        refLabel: "the WHO activity guideline",
      },
      ask: { lead: "Ask Zeno whether your running is eating into your leg day.", grey: "" },
      faq: [
        { q: "Does it record with GPS?", a: "Yes. Runs, walks and rides are recorded with GPS, with splits, pace and elevation." },
        { q: "Can I export a run?", a: "Yes. Export any recorded route as a GPX file and open it anywhere." },
        { q: "Which run tools are on Pro?", a: "Recording is free. Grade-adjusted pace, the full splits analysis and route planning are on Pro." },
        { q: "Does it work with Apple Health?", a: "Yes. Awekn reads your steps and walking and running distance from Apple Health." },
        { q: "Can I bring my runs from Strava?", a: "Not yet. There is no Strava import today. Runs you record in Awekn export as GPX, which Strava and most running apps open." },
      ],
    },
  },
  {
    slug: "plans",
    href: "/plans",
    word: "Plans",
    tile: "28 plans, every one cited.",
    hubTitle: "Plans",
    hubLine: "28 built-in plans from push pull legs to glute focus, each with its references. Apply one in a tap.",
    hubClip: "V14",
  },
  {
    slug: "nutrition",
    href: "/features/nutrition",
    word: "Food",
    tile: "Food data you can trace.",
    hubTitle: "Nutrition",
    hubLine: "15,052 foods searched offline, in the portions people eat: 1,912 brand products from their labels, the rest from national nutrient databases.",
    hubClip: "V15",
    page: {
      metaTitle: "Calorie and macro tracker",
      description:
        "Food data you can trace: 15,052 foods searched offline, in human portions. Brand products come from their printed labels, the rest from national nutrient databases. With meal plans, saved meals and Zeno to log for you.",
      h1: "Food data you can trace.",
      line: "15,052 foods searched offline, in human portions. Brand products come from their labels, the rest from national nutrient databases.",
      clip: "V15",
      rowsTitle: "Log a meal before it goes cold.",
      rows: [
        { title: "Search, even with no signal.", line: "The food database lives on your phone, so search is instant in a basement gym.", clip: "V15" },
        { title: "Or just tell Zeno.", line: "Say what you ate. Zeno asks to log it, and Undo is one tap away.", clip: "V07" },
        { title: "It remembers how you eat.", line: "Tell Zeno once you are vegetarian. It answers dinner against your own protein goal from then on.", clip: "V09" },
      ],
      science: {
        text: "Brand products are entered from their printed labels.",
        grey: "Not guessed, not crowd-sourced.",
        ref: 2,
        refLabel: "food data",
      },
      ask: { lead: "Ask Zeno if you are eating enough protein on training days.", grey: "" },
      faq: [
        { q: "How many foods are there?", a: "15,052. The 1,912 brand products are entered from their printed labels; the rest come from national nutrient databases, such as the USDA's." },
        { q: "Does food search need signal?", a: "No. The food database is on your phone, so search works offline." },
        { q: "Can I plan meals?", a: `Yes. Save meals you eat often and build a meal plan. The free plan includes ${limits.freeCaps.mealPlans} meal plan; Pro raises the limit.` },
        { q: "Does it work out my maintenance calories?", a: "Pro reads your logged food against your weight trend to show the maintenance your body actually runs on." },
      ],
    },
  },
  {
    slug: "steps",
    href: "/features/steps",
    word: "Steps",
    tile: "Every step, every day.",
    hubTitle: "Steps",
    hubLine: "A daily goal, a year calendar and your best days, read from Apple Health.",
    hubClip: "V19",
    page: {
      metaTitle: "Step tracker",
      description: "Every step, every day of the year: a daily goal, a year calendar and your best days, read from Apple Health and kept next to your training.",
      h1: "Every step, every day of the year.",
      line: "A daily goal, a year calendar and your best days, read from Apple Health.",
      clip: "V19",
      rowsTitle: "Steps, next to everything else.",
      rows: [
        { title: "A goal, and a year of it.", line: "Each day against your goal, and the whole year on one calendar.", clip: "V19" },
        { title: "Walks recorded like runs.", line: "Take a walk with GPS and it lands in the same record as your lifting." },
      ],
      ask: { lead: "Ask Zeno how your steps changed on the weeks you trained less.", grey: "" },
      faq: [
        { q: "Where do my steps come from?", a: "From Apple Health on iPhone. Awekn reads your steps and your walking and running distance." },
        { q: "Do I need a watch?", a: "No. Your iPhone counts steps on its own." },
        { q: "Can I change my step goal?", a: "Yes. Set the daily goal that suits you." },
      ],
    },
  },
  {
    slug: "body",
    href: "/features/body",
    word: "Body",
    tile: "Weight is a trend.",
    hubTitle: "Body",
    hubLine: "Weight as a trend, measurements, progress photos side by side, supplements and a journal.",
    hubClip: "V20",
    page: {
      metaTitle: "Weight, measurements and progress photos",
      description: "Weight is a trend, not a number: weight, measurements, progress photos, supplements and a journal in one place, next to your training and food.",
      h1: "Weight is a trend, not a number.",
      line: "Weight, measurements, progress photos, supplements and a journal in one place.",
      clip: "V20",
      rowsTitle: "Everything your body tells you.",
      rows: [
        { title: "The trend, in a sentence.", line: "Daily weigh-ins smoothed into the line that matters, read back to you plainly.", clip: "V20" },
        { title: "Supplements, dose by dose.", line: "Your stack as a capsule tray. Tap a dose to log it.", clip: "V21" },
      ],
      ask: { lead: "Ask Zeno why the scale has not moved this week.", grey: "" },
      faq: [
        { q: "Are my progress photos private?", a: "Yes. They are stored privately and shown only to you." },
        { q: "What can I measure?", a: "Bodyweight, body fat and tape measurements, each with its own history." },
        { q: "Is logging my weight free?", a: "Yes. Logging is free. Pro adds deeper analysis like proportions and the body fat trend." },
      ],
    },
  },
  {
    slug: "powerlifting",
    href: "/features/powerlifting",
    word: "Powerlifting",
    tile: "Built for meet day.",
    hubTitle: "Powerlifting",
    hubLine: "Maxes, RPE, programs and blocks, attempts, DOTS and Wilks.",
    hubClip: "V22",
    page: {
      metaTitle: "Powerlifting app",
      description: "Built for meet day: maxes, the RPE chart, programs and blocks, warm-ups, attempt selection, meet day, DOTS and Wilks, in a mode made for powerlifters.",
      h1: "Built for meet day.",
      line: "Maxes, RPE, programs and blocks, attempts, DOTS and Wilks.",
      clip: "V22",
      rowsTitle: "A mode made for the three lifts.",
      rows: [
        { title: "Attempts, chosen calmly.", line: "An attempt board for your openers, seconds and thirds.", clip: "V22" },
        { title: "Every lift's estimated max.", line: "Read from the RPE chart, the one your coach uses." },
      ],
      science: {
        text: "Loads and estimated maxes run on the RPE chart.",
        grey: "The same chart powerlifting coaches use.",
        ref: 1,
        refLabel: "the RTS RPE chart",
      },
      ask: { lead: "Ask Zeno which lift is dragging your total.", grey: "" },
      faq: [
        { q: "Is there a powerlifting mode?", a: "Yes. Choose powerlifting and Awekn sets up around your maxes, programs and meets." },
        { q: "Does it score DOTS and Wilks?", a: "Yes. Your total is scored with both." },
        { q: "Which powerlifting tools are on Pro?", a: "Logging, maxes and adding meets are free. The attempt board, meet day, readiness history and the deeper insights are on Pro." },
      ],
    },
  },
  {
    slug: "community",
    href: "/features/community",
    word: "Community",
    tile: "Train with people you know.",
    hubTitle: "Community",
    hubLine: "A feed, groups, a leaderboard and messages, with blocking and muting built in.",
    hubClip: "V25",
    page: {
      metaTitle: "Gym community",
      description: "Train with people you know: a feed of workouts, groups, a leaderboard and messages, with private accounts, blocking and muting built in.",
      h1: "Train with people you know.",
      line: "A feed, groups, a leaderboard and messages, with blocking and muting built in.",
      clip: "V25",
      rowsTitle: "Your gym, in your pocket.",
      rows: [
        { title: "A feed of real sessions.", line: "Share a workout, a record or a photo, to everyone, your followers or only you.", clip: "V25" },
      ],
      ask: { lead: "Ask Zeno how your volume compares with your last block.", grey: "" },
      faq: [
        { q: "Is the community free?", a: "Yes. Posting, following, groups and messages are free. Copying someone else's split is on Pro." },
        { q: "Can I keep my account private?", a: "Yes. Make your account private, choose who can message you, and block or mute anyone." },
        { q: "Is anything posted automatically?", a: "No. Nothing is shared unless you share it." },
      ],
    },
  },
  {
    slug: "import",
    href: "/features/import",
    word: "Import",
    tile: "Bring your history.",
    hubTitle: "Import from Hevy and Strong",
    hubLine: "Bring years of sets with you from Hevy or Strong, with every date, set and rep.",
    hubClip: "V23",
    page: {
      metaTitle: "Import from Hevy and Strong",
      description: "Bring your history with you: import your workouts from Hevy or Strong in a minute. Hevy exercise names Awekn does not recognise are matched for you.",
      h1: "Bring your history with you.",
      line: "Import from Hevy or Strong in a minute. Hevy names it does not recognise are matched for you.",
      clip: "V23",
      rowsTitle: "Switching takes a minute.",
      rows: [
        { title: "Pick the file, keep the years.", line: "Export from Hevy or Strong, choose the file, and your sets, dates and exercises come with you.", clip: "V23" },
      ],
      ask: { lead: "Then ask Zeno what it sees in your imported history.", grey: "" },
      faq: [
        { q: "What comes across?", a: "Your workouts, with their dates, exercises, sets, weights and reps." },
        { q: "What if an exercise name is not recognised?", a: "On a Hevy import, Awekn matches names it does not recognise to the right exercise for you, on any plan." },
        { q: "Can I undo an import?", a: "Yes. An import can be removed on its own, leaving everything you logged in Awekn." },
      ],
    },
  },
  {
    slug: "web",
    href: "/web",
    word: "Web app",
    tile: "Awekn on a big screen.",
    hubTitle: "Web app",
    hubLine: "Plan splits, edit meals and review your progress on a big screen. Changes reach your phone.",
    hubClip: "V24",
  },
];

export const DEEP = FEATURES.filter((f): f is Feature & { page: FeaturePage } => Boolean(f.page));

export function feature(slug: string) {
  return FEATURES.find((f) => f.slug === slug);
}
