# v4 QA: the story (lifter and runner lens)

Date: 2026-12-06. Build: branch v4 @ 57ae5ef, worktree ~/awekn-website/.claude/worktrees/v4, `npm run build` clean,
`next start --port 3423` (stopped after). App truth checked against ~/awekn @ b96475ef1.
All 145 local asset/link URLs on /, /zeno, /pricing, /features, /features/runs, /plans, /science, /download, /web return 200.

Verified true: 28 plans, 4 refs each, 25 distinct sources (lib/plans/catalog.data.ts); US$7.99 / US$39.99, no trial
(lib/pro/storePrices.ts, paywallModel.ts); save 58% math; free 60-day window, 3 splits, 7 custom exercises, 1 meal plan
(lib/freemiumLimits.ts); Hevy and Strong importers (app/import); GPX export (lib/cardio/gps/gpx.ts); route video
(modules/awekn-route-video); lock-screen rest (modules/awekn-exact-alarm, awekn-live-activity); Zeno reads cardio
(lib/zeno/input/read.ts); web app has no logging; GAP/splits/route planning on Pro (stated in the runs FAQ).

## Findings

### HIGH

1. **5-second test fails: the companion line says nothing about what Awekn does or why it beats Hevy.**
   Repro: open / at 375x812 or 800x600. Above the fold: "The World's Smartest Gym and Fitness App / Smart enough to
   cite its sources." plus four unlabeled glyph tiles (mobile) and two buttons. A Hevy user cannot tell it logs workouts,
   that Zeno exists as a coach, or that food and runs are in the same app. "Cite its sources" leads with the plans'
   bibliography, the least-wanted feature, ahead of the tracker and Zeno. Hevy's hero says what it is in 4 words.
   Fix: keep the headline; make the line carry the product, e.g. "Log every set, ask Zeno why it moved, and track food
   and runs in one app." Move "cite its sources" to the Plans section where it is proven.

2. **Zeno copy invites free users to type prompts they cannot type.** /zeno "Copy one, open the app, and ask it about
   your own data" with Copy buttons; home Zeno section shows the same copy chips and a "Log 3 eggs and 2 slices of
   toast" bubble. App truth: free = 3 ready-made questions a month, no free typing
   (lib/experience/paywallModel.ts FREE_ZENO_MONTHLY_ANSWERS = 3; pricing table itself says "Ask anything, in your own
   words: Not included" on Free). A free user who copies a prompt hits a wall. Fix: mark the chips "Pro" or say
   "On Pro, ask in your own words", and state "3 questions a month free" plainly.

3. **Food numbers are stale.** Home fact row "12,452 foods and 1,909 brand labels"; features.ts lines 149/154/156/172.
   Bundled DB (assets/food/awekn-foods.db, `select count(*) from foods`) = 15,052 rows, of which brand = 1,912.
   Fix: "15,000+ foods and 1,912 brand labels" (or recount at build from the DB, as PLAN section 11 says).

### MEDIUM

4. **Runner story is buried and gives a Strava user no reason to switch.** Runners section is 7th of 12, after
   analytics, one line. No Strava import or sync exists in the app (only GPX out), no watch recording at launch, and
   the line lists splits and grade-adjusted pace without saying they are Pro (home and /features hub). Fix: lead the
   runner block with the true wedge ("your runs and your lifts in one record, Zeno sees both"; free GPS + lock-screen
   stats; GPX out to Strava), put "(Pro)" on GAP/splits on home, and answer "Can I bring my Strava runs?" honestly in
   the FAQ.

5. **"Import from Hevy or Strong. Exercise names it does not know are matched for you."** (home Switch, step 2).
   Name matching exists only for Hevy (lib/import/hevy/ai/*; lib/import/strong has only parse.ts). /features/import
   words it correctly ("Hevy names"). Fix the home line to "Hevy names it does not know are matched for you."

6. **"Your units, any language" on the home fact row overclaims.** The app UI is English only (no i18n library or
   locale files); only Zeno answers in any language. /zeno scopes it correctly. Fix home: "Zeno speaks your language".

7. **"The 28 built-in plans: Included" on Free hides the cost.** Applying a plan on Free creates a split and uses one
   of 3 lifetime free splits (app/plans/[key].tsx accessibilityHint "On Free it uses a free split";
   FREE_CAPS.splits = 3, deletes never give one back). Home also says "Apply one in a tap." Fix: pricing row note
   "uses one of your 3 splits".

8. **"Food from real labels" is the food tagline (/features, /zeno more-in, features.ts 154).** 13,140 of 15,052 foods
   come from government nutrient databases (USDA FNDDS, CoFID, Ciqual, INDB), not labels. Fix: "Food from national
   databases and real labels" or "Food data you can trace".

9. **Hero headline is blurred until JS hydrates.** tokens.css hides `[data-reveal="heading"]` at opacity .15 +
   blur(8px) until RevealObserver adds data-in; in the 375x812 run the H1 and companion line were still blurred and
   invisible at 3 s after load (fine by 7 s). On a slow phone the 5-second window is spent on a blur, and it delays LCP.
   Fix: exempt the hero H1/line from the reveal, or reveal it in CSS without waiting on JS.

10. **Free Zeno described vaguely.** Pricing "Zeno questions every month" / "A set each month"; FAQ "a set of
    questions". The real number is 3. Vague limits read as a catch. Fix: "3 Zeno answers a month".

### LOW

11. **Support email contradicts the three-emails rule.** /support and /delete-account use areeb@awekn.com; footer
    Contact uses hello@. Rule: support@ for support, areeb@ personal. Fix /support (legal pages may stay per rule).
12. **Footage shows a green set-done tick** (hero tray, workout logging clip at 375 px, bottom-right check). Site law
    0.3 and the app's no-green law. Confirm the clip is the current app; re-record if the app has since gone platinum.
13. **Two Zeno sections back to back in story terms** (Statement "One coach reads all of it" with Zeno marquee, then
    Tracker, then "Zeno knows your training" with the same clips and the same prompt chips). Repetition costs scroll
    depth the runners and food need. Merge into one.
14. **Mobile hero glyph tiles are unlabeled** (dumbbell, A mark, runner, gold star). Without words they do not help
    the 5-second read; add a 1-2 word caption or drop them on mobile.
15. **"Try Zeno free" phrase** (home, /zeno) uses the exact pattern the app's paywall bans (`/try (it )?free/i` in
    paywallModel.ts) to avoid sounding like a trial. Consider "Zeno answers 3 questions a month on Free."

## What works
Order below the hero matches priority (tracker, Zeno, plans, other trackers, analytics); every price and plan number
checked is true; FAQ answers are short and confident; no em dashes, vendor names or slop words found in the copy read.
