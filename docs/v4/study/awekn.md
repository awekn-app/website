# Awekn study: the app, the story order, the current site (2026-12-06)

Inputs read: ~/awekn (app/**, lib/**, targets/, modules/, docs/zeno, relaunch-ultra/web-v2/scout-parity.md), the memory index
and its pricing / brand / freemium / free-tier / built-in plans / food engine files, ~/awekn-website (src/**, docs/*.md,
public/**). The site was run locally (next dev, port 3401, stopped after) and captured into
`docs/v4/study/awekn/` (d1440-00..33.png and m390-00..28.png, one viewport per scroll step).

Copy laws that bind the new site: never "AI coach" and never a model or vendor name (Zeno is "the smartest coach");
no em-dashes; no green; monochrome with restraint (the app dropped the old heat orange); gold only inside record marks;
no card entrance slides (fade at most); never mention the admin URL; the wordmark is "Awekn" in prose.

## 1. Every user-facing feature, one-line benefit

Tabs today: Home, Workout, Zeno, Tracker, Community (icons only, no labels).

### Training (the core)
- Live workout logger (`app/workout/active.tsx`, `lib/workout/*`): log a set in a tap with a custom keypad, last time's numbers pre-filled, never lose a set offline.
- Rest timer + exact alarm (`modules/awekn-exact-alarm`): rings on time even locked, so rest is honest.
- Live Activity / Dynamic Island (`modules/awekn-live-activity`): the set and rest on the lock screen.
- Apple Watch app (`targets/watch`): the live workout on the wrist.
- Plate math (`lib/powerlifting/plate.ts`, bar.ts): exact plates per side, biggest first.
- Splits and cycles (`app/split/*`, rest-day rule): your week laid out; Next up always knows the day.
- Built-in science plans (`app/plans`, `lib/plans/catalog.data.ts`): free library of research-backed splits (PPL, Upper/Lower, Arnold, Full body, bring-up-a-muscle, women's glutes and V-taper), one tap to apply.
- Records and e1RM (`components/...Marks`, `lib/pr`, `lib/alive/recordVoice.ts`): every PR caught live, gold marks, estimated 1RM per lift.
- Workout finish film + session report (`app/workout/complete.tsx`, `app/report`): what you did, what moved, vs last time.
- Exercise library + 7 custom lifts, fix muscles (`app/exercises`): every lift mapped to the right muscle.
- How-to and cues (`lib/workout/howTo.ts`, liftCues.ts): form cues in the moment.
- Copy / keep a workout as a split day (`lib/workout/copyWorkout.ts`, keepAsDay.ts).

### Zeno, the smartest coach (Zeno tab, `lib/zeno/*`, edge fn `zeno`)
- Knows your whole record: reads your sets, meals, weight, steps, supplements, journal before it answers.
- Does things, not just talks (`capabilities/entries`): logs sets and past workouts, builds and switches splits, sets goals, logs meals, marks days, with Undo; a statement gets "log it?" first.
- Coach-grade reasoning (`coach/engines`: train, nutri, body, pain, pl, mind): investigates first (injury intake: which lift, when, form) then changes the plan like a real coach.
- Watches for you (`watch/detectors`: training, volume, progress, recovery, nutrition, body, supplements): spots stalls and slips and tells you.
- Remembers (`memory`): your injuries, preferences and goals, editable in Settings > Zeno memory; never loses a chat.
- Reaches out (`outreach`): a missed day or a stall gets a calm note, braked so it never nags.
- Food knowledge (`food-kb`): an unknown food is researched once and answered live.
- Your units everywhere, any language.
- Free: a fixed set of showcase prompts on your own data with a monthly quota; Pro: a generous monthly message allowance.

### Analytics and data (Tracker tab)
- Progress and strength trends (`tracker/exercise`, e1RM trends): every lift as a line that rises or stalls.
- Body map / muscles (`app/muscles`, `public/bodymap`): sets per muscle this week, under- and over-trained at a glance.
- Volume, balance, load, consistency (`consistency.tsx`, `lib/consistency`): an honest streak and a habit matrix.
- Monthly recap (`app/recap/[month]`): your month as a story.
- Home daily line and comeback hero (`lib/alive/daily.ts`, moments.ts): today, read back in one sentence.
- PDF / CSV / JSON export (`lib/pdfExport.ts`, csvExport.ts): your data is yours (export stays free).

### Nutrition (the food engine)
- Calorie + macro + water goals and diary (`calories.tsx`).
- 12,452-food bundled database + 1,909 label-sourced brand products, human portions, offline FTS search (`assets/food/awekn-foods.db`, `lib/food`).
- My meals (saved plates) and meal plans, the diet split (`my-meals.tsx`, `meal-plan`).
- Food insights / patterns and observed TDEE (Pro): what your real maintenance is.

### Body
- Weight + goal + trend sentence, measurements, body fat, check-ins, progress photos and compare (`WeightSection`, `lib/measure`, `lib/photos`).
- Supplements, regimens and compounds with capsule tray and dose log (`supplements.tsx`, `regimen`, `lib/substances`).
- Journal and notes, weekly target, pauses (`app/journal`, `app/note`).

### Steps and cardio (target 2: runners)
- Steps with goal, year calendar and best-day trophy case (`steps.tsx`, `steps-calendar.tsx`, Apple Health / Health Connect).
- GPS route engine (`lib/cardio/gps`: Kalman filter, smoothing, elevation, grade-adjusted pace, weather, splits, GPX): Strava-grade recording.
- Route planning and navigation (`gps/planning.ts`, routing.ts, Pro).
- Activity page with splits and best efforts (`lib/cardio/bestEfforts.ts`), weekly engine (150-minute WHO line).
- Route replay story video and share cards rendered on the phone (`modules/awekn-route-video`, `cardio/share`).
- Live Activity for runs (`lib/liveActivity/cardioV2.ts`): the two stats you choose on the Island.
- Health write-back (`lib/cardio/activity/healthWrite.ts`).

### Powerlifting platform (PL mode)
- Maxes setup, programs and blocks, Prilepin, RPE chart, warm-up builder, calculator (`app/powerlifting/*`).
- Readiness, SFR, attempt board and insights, meets and meet day, DOTS/Wilks scoring, weight classes (Pro tools).

### Social and community
- Feed (ranked), posts, profiles with lifter card, follow / requests, groups, leaderboard podium, DMs and message requests, notifications, block / mute, share a routine (copying a split is Pro).
- Pro tick for Pro lifters.

### Platform and trust
- Web companion app.awekn.com: plan, edit and review on a big screen, live two-way sync.
- Hevy import (with smart name mapping) and Strong import (`app/import`).
- Offline-first local database, works with no signal.
- Units everywhere (kg/lb, km/mi), light and dark, haptics.
- Privacy: no ads, data never sold, data never deleted on downgrade (only hidden), export free, delete account in app and on the web.
- Help and feedback inbox in Settings.
- Widgets: NOT done yet (do not show).

## 2. Ranked for the marketing story

Target 1 is gym lifters (bodybuilding and powerlifting), target 2 is runners who also use Strava. The order puts the
reason to download first, then the reason to stay, then the reason to switch.

1. **Workout tracker** (logging speed, last-time pre-fill, rest timer that rings, plates, records live, Watch + Island). Every lifter's daily job; it is the Hevy comparison they make in the first minute. Lead the hero with a live logging film.
2. **Zeno, the smartest coach.** The one thing Hevy and Strava do not have: it knows your record, acts with Undo, investigates an injury before it changes the plan, watches for stalls. This is the "World's Smartest" claim's proof; show it doing, not chatting.
3. **Analytics and data** (e1RM lines, body map, volume, consistency, recap, finish film). Why lifters stay; the screenshots that sell. Keep it next to the tracker as "what your logging becomes".
4. **Built-in science plans.** Answers "what do I run?" for beginners and intermediates; free, one tap, research-backed, women's section broadens the audience.
5. **Nutrition and food engine.** The cut/bulk half of bodybuilding; 12k foods plus real brand labels, observed maintenance. Most trackers make you use a second app.
6. **GPS cardio and route engine + steps.** Target 2's entry point: Strava-grade recording, splits, GAP, route replay video, all next to the lifting. Frame as "your runs and your lifts in one record".
7. **Powerlifting platform.** Deep and uncontested (RPE, attempts, meet day, DOTS) but a niche: one strong chapter for PL lifters, not the opener.
8. **Body, supplements, journal.** The completeness argument (weight trend, photos compare, capsule tray). Good as a dense grid.
9. **Social and community.** Nice to have, not a download reason for serious lifters; one section with feed + groups + leaderboard.
10. **Web companion.** A strong differentiator for planners; one section near the end.
11. **Hevy (and Strong) import.** The switch closer: "bring your years with you". Place just before the download.
12. **Privacy.** The trust close: no ads, never sold, never deleted, export free.

## 3. The current site (awekn.com, local run)

Order in `src/app/page.tsx`: Hero (THE FORGE: A mark forged, "Every rep, on the record.") > Band > Problem ("A notes app, a spreadsheet and a guess.") > AppTour ("Inside the app", 8 sticky phone steps) > Arc (day 1 to week 12 instrument) > Rooms (11 interactive mini-instruments in three chapters: set, plates, rest, fuel, scale, steps, route, climb, muscles, journal, meet) > Year (three.js) > Everything ("Thirteen trackers. One habit.") > Disciplines > Vows (privacy) > WebApp > Download > footer + sticky bar ("Free to start").

What is good: real interaction rooms (log a set, plate loader, route scrub) are crafted; the chrome A mark and wordmark; the sticky CTA bar; web app section.

What is wrong for the new story:
- **Zeno is absent** (0 mentions in src). The app's flagship, and the "smartest" claim, has no section.
- **The tagline is missing**: the hero says "Every rep, on the record."; nothing says "The World's Smartest Gym and Fitness App".
- **Stale screens**: all 18 `public/app/*.webp` (1206x2622, good resolution) were captured 2026-10-02: old labelled 4-tab bar (no Zeno tab), the retired heat orange as the accent, old record marks. `public/screens/*.jpg` (15 files, 1284 wide) are older still and unused. They no longer match the app.
- **No video at all** (no mp4/webm in public). The Mobbin-style "alive" feel needs real screen recordings of the current app.
- **Orange everywhere** (eyebrows, the Log set button, chart bars, the hero glow): conflicts with the app's monochrome law.
- **Too long and slow to the point**: 30,036 px at 1440 (34 viewports), 24,003 px at 390 (29 viewports); large empty dark gaps between sections on mobile (m390-02 shows ~60% empty screen); the problem section comes before any product.
- **Plans, food engine depth, GPS engine depth, Hevy import, Watch/Island are under-told or missing.**
- Built-in plans and the women's section do not appear.

Assets that exist and can be reused: brand (`public/brand`: mark + wordmark SVGs and sources), body map layers (`public/bodymap`, 60 webp), web app shot (`app/web-home.webp` 1440x900). Everything else needs new captures from the current app (sim, QA account, seeded data) plus screen recordings.

## 4. Brand facts

- Tagline: **The World's Smartest Gym and Fitness App** (the app's own Experience line is "the world's smartest gym tracker"; the hype video used "World's smartest gym app").
- Brand line kept from the app: "Every rep, on the record."
- App Store name: **Awekn: Lifting, Gym Log & Diet**; subtitle **Workout Tracker, Macros & PRs**; App Store ID 6762414034 (`src/app/lib/links.ts`). Google Play not live ("coming soon").
- Logo: the A mark (chrome on black); wordmark "Awekn". Store button uses the A mark, never Apple's logo.
- Pricing (applied 2026-10-05): Awekn Pro **US $7.99 a month, $39.99 a year**; other countries = Apple equalisation (UK GBP 7.99/39.99, EU EUR 8.99/44.99); India INR 249/1,999; no free trial, no lifetime. Freemium: free forever, account required, unlimited logging free. The site has shown no prices so far (founder 2026-09-28); keep "Free to start" unless the founder asks for a pricing block.
- Free tier facts (if a Free vs Pro block is added): 60-day history window (older data hidden, never deleted), lifetime 3 splits, 7 custom exercises, 1 meal plan; Zeno free = showcase prompts with a monthly quota; Pro = full history, deep analytics, PL tools, cardio analysis and route planning, community split copying, a generous Zeno allowance.
- Emails: hello@awekn.com default, support@ for support, areeb@ personal (site still uses areeb@ in links.ts: check before launch).
- Social: instagram.com/awekn.app. Web app: app.awekn.com (sign-in at /sign-in).

### Pages that must stay (store review, account and auth flows link to them)
`/privacy`, `/terms`, `/support`, `/delete-account`, `/reset-password` (+ `components/RecoveryRedirect.tsx`), plus `robots.ts`, `sitemap.ts`, `icon.tsx`, `apple-icon.tsx`, `opengraph-image.tsx`, and the redirects in `next.config.ts` (`/login`, `/signin` to app.awekn.com/sign-in, bare `/app` to the web app). The privacy page has no Zeno section yet; a draft exists at `~/awekn/docs/WEBSITE_PRIVACY_ZENO_DRAFT_2026-11-21.md` (legal pages are the one place vendor names may appear).
