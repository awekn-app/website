# Awekn marketing site v4: the plan of record

Date: 2026-12-06. Owner: the v4 creative director (this file). Repo: ~/awekn-website (Next 16.3, React 19, App Router).
Inputs read: docs/v4/study/00_FOUNDER_BRIEF.md (binding, wins over everything below where they differ),
01_RAW_VIDEO_LIBRARY.md, mobbin.md, mobbin-mcp.md, hevy.md, awekn.md (+ screenshots), docs/DESIGN_SKILLS.md,
~/awekn/relaunch-ultra/web-v2/SKILLS_RESEARCH.md (anti-slop list, section 7), the current site code, and the app
facts in ~/awekn (lib/plans/catalog.data.ts, lib/pr/e1rm.ts, lib/freemiumLimits.ts, constants/*).

The one-line idea: **Mobbin's page, translated to Awekn's black; Hevy's message order; the real app moving on every
screen; and footnotes, because the smartest app shows its sources.**

---

## 0. Laws (any miss fails a page)

1. Dark: ground `#000`, flat graphite surfaces. No gradients, glows, orbs, grain, glass on in-flow content, sheen or
   moving light.
2. One heat (`#FF5712`) and only on the primary CTA. At most one heat element visible in the viewport at a time
   (the nav pill hides while an in-page heat CTA is on screen).
3. Gold only inside record marks (the app's `RECORD_GOLD_DARK`), which in practice means inside product footage and
   the one record tile in the hero. No green anywhere on the site.
4. No em dashes. No emoji. No vendor names in user text (never Anthropic, Claude, OpenAI, Supabase, Vercel; legal
   pages excepted). Hevy and Strong are named only where the import feature is described, because the importer is
   the fact.
5. Zeno is "Zeno", a coach that knows your training. Never "AI coach", never "AI-powered", never a sparkle icon.
6. Every screen shown is the real current app (dark mode, default accent). No stock mockups, no fake testimonials,
   no invented numbers or studies. Every number on the site is listed in section 11 with its source in code.
7. No card entrance slides. Cards, lists and grids appear in place (opacity fade 150 ms at most). Only headings and
   video trays get the focus-in (section 4). No count-ups, no staggered fade-ups of cards, no draw-in charts.
8. Anti-slop list (SKILLS_RESEARCH.md section 7) applies in full. On this site specifically: no tracked-out caps
   eyebrows, no 01/02/03 section numbers, no middle-dot meta strings, no arrow after every link, no equal KPI tiles,
   no uniform three-up icon cards, no two-fragment slogans ("Train hard. Eat right."), no slop words (unlock,
   elevate, seamless, effortless, powerful, supercharge, journey, empower), no exclamation marks.
9. Never mention the admin site. app.awekn.com (the web companion) is a secondary feature.
10. Keep: /privacy, /terms, /support, /delete-account, /reset-password (+ RecoveryRedirect), robots, the itunes meta,
    the security headers and every redirect in next.config.ts, @vercel/analytics and speed-insights.
11. Not shown (not shipping at launch): Apple Watch app, widgets, Android store link (show "Android is coming").

---

## 1. The headline and its companion line (brief sections 6 and 7)

Headline, fixed: **The World's Smartest Gym and Fitness App**

Candidates for the one companion line, scored 1 to 5 on memorability (M), trust (T), truth to the app (Tr) and
rhythm with the headline (R):

| # | Line | M | T | Tr | R | Sum | Note |
|---|---|---|---|---|---|---|---|
| 1 | Smart enough to cite its sources. | 5 | 5 | 5 | 5 | **20** | Echoes "Smartest", answers "says who?" before it is asked. True: every built-in plan carries 4 references, the e1RM uses a named chart, food comes from labels. |
| 2 | Every number has a source. | 5 | 5 | 4 | 4 | 18 | Slight overclaim (your own logs are the source). |
| 3 | It shows its sources. | 4 | 5 | 5 | 4 | 18 | Weaker without "smart". |
| 4 | Sports science you can check. | 4 | 5 | 5 | 4 | 18 | Good; kept as the /science page title. |
| 5 | Footnotes included. | 5 | 4 | 5 | 3 | 17 | Clever but needs context; kept as the footnote signature idea. |
| 6 | Sports science, not guesswork. | 4 | 4 | 5 | 4 | 17 | Generic; many apps say it. |
| 7 | Every plan cites its sources. | 4 | 5 | 5 | 3 | 17 | True but narrows "smartest" to plans. Used as the Plans H2. |
| 8 | Built on the research. Proven under the bar. | 4 | 4 | 4 | 4 | 16 | Two-fragment slogan (slop tell). |
| 9 | Smart because it read the research first. | 4 | 4 | 4 | 4 | 16 | Long. |
| 10 | Coached by the research. Logged by you. | 4 | 4 | 4 | 4 | 16 | Two fragments. |
| 11 | Built on the meta-analyses. Proven on the bar. | 3 | 5 | 4 | 3 | 15 | Jargon. |
| 12 | The science is cited. The progress is yours. | 3 | 4 | 5 | 3 | 15 | Two fragments. |
| 13 | Training research in every rep range. | 3 | 4 | 4 | 3 | 14 | Flat. |
| 14 | Every set, rep and meal, backed by sports science. | 3 | 4 | 3 | 3 | 13 | "Every meal backed by science" is not true. |
| 15 | Peer-reviewed training science in your pocket. | 2 | 4 | 3 | 2 | 11 | Not all 25 plan sources are peer reviewed (RP, Helms, ACSM); cliché. |

**Pick: "Smart enough to cite its sources."** It travels with the headline in the hero, the closing CTA, the
`<title>`-adjacent meta description, every OG image and the store copy suggestion.

The signature that makes the line true on every page: **footnotes**. Wherever a claim rests on research or a
method, it carries a small superscript numeral (`<sup>` in `--text-3`, 0.6em, links to `/science#ref-N`). That is
the "Science-backed" mark the brief asks for: quiet, typographic, checkable, never a badge. Use only where true
(section 11 lists which claims may carry one).

---

## 2. Site map

| Route | Purpose | Lane |
|---|---|---|
| `/` | Home (section 3) | 1 (frame, hero) + 2 (sections) |
| `/zeno` | Zeno page | 3 |
| `/features` | Feature hub, priority order, one living card each | 3 |
| `/features/workout-tracker` | Deep page | 3 |
| `/features/analytics` | Deep page (e1RM, body map, consistency, recap, export) | 3 |
| `/features/nutrition` | Deep page (food engine, meal plans, observed maintenance) | 3 |
| `/features/runs` | Deep page (GPS, splits, GAP, best efforts, route replay, GPX) | 3 |
| `/features/steps` | Deep page | 3 |
| `/features/body` | Deep page (weight trend, measurements, photos, supplements, journal) | 3 |
| `/features/powerlifting` | Deep page | 3 |
| `/features/community` | Deep page | 3 |
| `/features/import` | Hevy and Strong import | 3 |
| `/plans` | The 28 built-in plans, by section | 3 |
| `/plans/[key]` | One static page per plan: days, lifts, sets, reps, rest, its 4 references (SEO) | 3 |
| `/science` | "Sports science you can check": every reference the app uses, numbered (the footnote target) | 3 |
| `/pricing` | Free vs Pro | 3 |
| `/web` | The web companion (app.awekn.com) | 3 |
| `/download` | Store routing + QR on desktop | 3 |
| `/privacy` `/terms` `/support` `/delete-account` `/reset-password` | Unchanged content; restyled shell only (lane 1 Prose tokens) | 1 |
| `/blog` | NOT now. Architecture only (section 9.4) | none |

Nav (desktop): A mark + "Awekn" | Features, Zeno, Plans, Pricing | Log in (app.awekn.com/sign-in) | heat pill
"Get Awekn" (appears after the hero CTA leaves the viewport). Nav (mobile): logo, heat pill "Get the app" (always,
the Hevy lesson: the mobile header CTA is the install), menu button.

---

## 3. Home: section order and exact copy

Word budget: under 300 words of body copy on the whole page. One sentence of support per section at most (two in
the statement). Headlines carry the message; footage carries the proof.

### 3.0 Nav
As section 2. Before scroll: transparent on `#000`, no hairline. After 8 px: `rgba(0,0,0,.82)` +
`backdrop-filter: blur(20px)` (the nav is a floating layer, the one place blur is allowed) + 1 px bottom hairline.

### 3.1 Hero
- H1 (display): `The World's Smartest [slot] Gym and Fitness [slot] App`
  - Two inline slots open between words after the title settles and hold 68 px graphite tiles (`#141416`, radius 30%,
    1 px hairline) with Awekn glyphs drawn in the app's stroke style: a barbell, the Zeno mark, a route line, and
    the record coin (the only gold in the chrome, because it is a record mark). Tiles cycle every 3.2 s (tracker,
    Zeno, runs, food, records) and each tile is a button ("Show the next feature").
  - Mobile: no slots (the line breaks badly); the tiles sit as one row of four under the companion line, static.
- Companion line (hero sub): `Smart enough to cite its sources.`
- Buttons: [Get Awekn] heat, links to the App Store. [Meet Zeno] secondary, links to /zeno.
- Caption (14 px, `--text-3`): `Free on iPhone. Android is coming.`
- Hero tray (1045 px wide, radius 32, `--tray`, bleeds off the bottom of the section): the centre is screen video
  **V01** (live logging) in a true-proportion screen (no hardware frame; radius 12.22% / 5.65%), 390 css px wide at
  1440. Left and right of it, partly cropped by the tray edge, two still posters (V06 Zeno reply, V05 finish) at 50%
  opacity on `#000` scrim. Only V01 moves.

### 3.2 Fact row (Mobbin's logo wall, with facts instead of logos)
One centred row of three 16 px facts in `--text-2`, separated by space (no dots). Every 3.5 s the row blur-swaps to
the next group, left to right, 60 ms apart (the only stagger on the site; it is text, not cards).
- Group A: `28 plans, every one cited` / `12,452 foods and 1,909 brand labels` / `Every set saved offline`
- Group B: `Imports from Hevy and Strong` / `Your units, any language` / `No ads, ever`

### 3.3 Statement + Zeno typing demo
- Two-tone, left-aligned at the content column, 44/48:
  - White: `One coach reads all of it.`
  - Grey (`--text-3`): `Your sets, meals, weigh-ins, steps and runs live in one record, so Zeno can tell you why the bar stopped moving.`
- Under it, a 690 px "Ask Zeno" field (radius 9999, `--tray-2`, Zeno mark at left) that types, holds 1.6 s, erases
  and types the next (caret blink 1.06 s, 0 to 40% on, 50 to 90% off):
  1. `Why has my bench stalled?`
  2. `Build me a 4-day split for my cut.`
  3. `Log 3 eggs and 2 slices of toast.`
  4. `What did you notice about my last 4 weeks?`
- Under the field, a full-bleed marquee (48 s linear, edge masks 8%) of real Zeno reply stills (posters of V06 to
  V09 plus 4 extra stills, cropped to the reply card, radius 24). Paused off screen, on hover, and under reduced motion.

### 3.4 Workout tracker (the Mobbin sticky scroller)
- Left column (cols 2 to 7), sticky at `top: 120px`:
  - H2: `The fastest way to log a set.`
  - Five headings; the active one is white 32/36, others `--text-4`; the active one opens its one line:
    1. `Last time, already filled in.` / `Your previous weights and reps wait in every row. Change one number and tap done.` (V01)
    2. `Rest that rings on time.` / `The timer rings with the phone locked, and the set sits on your lock screen.` (V03)
    3. `Records, caught live.` / `Beat your best and the gold mark lands on that set.` (V02)
    4. `Plates, worked out.` / `Type the weight. See what goes on each side.` (V04)
    5. `A finish worth reading.` / `Every session ends with what moved since last time.` (V05)
  - Bottom caption (14 px, `--text-3`): `Estimated maxes read your effort on the RPE chart coaches use.`<sup>1</sup>
- Right column (cols 9 to 15): five 601 x 640 trays (radius 24, `--tray`), each holding its screen video. The heading
  whose tray is most in view is active (IntersectionObserver, not scroll handlers). Clicking a heading scrolls to
  its tray (`scroll-margin-top: 120px`, native smooth scroll unless reduced motion).
- Mobile: stacked, tray then heading then line.

### 3.5 Zeno
- Split: copy left (cols 2 to 7), video tray right (cols 9 to 15, V06 then V07 then V08 as one sequenced player:
  when one clip ends the next starts, crossfade 300 ms).
  - H2: `Zeno knows your training.`
  - Line: `It reads every set, meal and weigh-in before it answers. It does the work, and asks before it writes anything.`
  - Button: [Meet Zeno] secondary.
- Below, full width, the prompt grid (Mobbin MCP "ask anything"), 3 x 2 text-only cards (no icons; hairline,
  radius 24, 24 px padding, 16/24 prompt text, a copy key bottom-left):
  1. `Why has my bench stalled for three weeks?`
  2. `My left shoulder hurts on incline press. What should I change?`
  3. `Build me a 4-day split. I can train Monday, Tuesday, Thursday and Friday.`
  4. `Log what I ate: a chicken rice bowl and a protein shake.`
  5. `Am I eating enough protein on training days?`
  6. `What did you notice about my last 4 weeks?`
  - Copy key swaps its glyph to a check for 1.5 s; a polite live region says `Copied. Ask it in the app.`
  - Caption: `Try Zeno free on your own data every month.`

### 3.6 Plans (the science section)
- H2: `28 plans. Every one cites its sources.`
- Line: `Push pull legs, upper lower, full body, bring up a muscle, glute focus, and plans for 45 minutes or two days a week. Apply one in a tap.`
- Layout: tray left with V14 (library, open a plan, "Why this works", apply); right, a reference card set like a
  page of footnotes: five numbered references in 14/20 `--text-2` (author, short title, journal, year), then a link
  `See all 25 sources` to /science. The five, from the catalog, by use count: Schoenfeld, Ogborn, Krieger (frequency,
  Sports Med 2016); Pelland et al. (dose response, volume and frequency); Remmert et al. (per-session volume);
  Schoenfeld, Grgic, Krieger (how many times per week, 2019); Roberts, Nuckols, Krieger (sex differences, JSCR 2020).
  Exact strings are generated from `src/content/plans.json` (lane 3), never typed by hand.
- Button: [Browse the plans] secondary, to /plans.

### 3.7 Everything else, in the same record (Mobbin's six living cards)
- H2 centred: `Everything else, in the same record.`
- 3 x 2 grid of 335 px trays (radius 32), one-word titles at the top (20/26, 600), media bleeding off the bottom
  edge, no body copy. Each card is a link to its deep page. Each plays its clip only while in view.
  `Food` (V15), `Runs` (V16), `Steps` (V19), `Body` (V20), `Supplements` (V21), `Powerlifting` (V22).
- These are not uniform icon cards: each is a different live screen, and that difference is the point.

### 3.8 Analytics
- H2: `What your logging turns into.`
- A calm carousel (scroll-snap, two round 44 px arrow keys, no autoplay, the centred slide plays, the others show
  posters). Each slide: tray with video + one 16 px caption under it:
  1. V10: `Every lift's estimated max, week by week.`
  2. V11: `Sets per muscle this week, front and back.`
  3. V13: `Your month, told back to you.`
  4. V12: `A streak that respects rest days.`
- Open loop under the carousel (20/26, white): `Ask Zeno what it noticed about your last 4 weeks.`

### 3.9 Runners (Mobbin's vertical upsell with fanned stacks)
- Centred, two tones at 44/48: grey `Run too?` then white `Your runs live next to your lifts.`
- Line: `GPS recording with splits, grade-adjusted pace and best efforts. Replay the route as a video. Export GPX.`
- Button: [See runs] secondary, to /features/runs.
- Flanks: two fanned stacks of three stills each (V16, V17, V18 posters), rotated -6, -2, 3 degrees, drifting up to
  24 px with scroll (transform only; off under reduced motion). On mobile the stacks sit above and below the copy,
  static.

### 3.10 Switch + web companion
- H2: `Bring your history with you.`
- Two steps in a 690 px column, each with an outlined step chip (`Step 1`, `Step 2`, radius 8, 1 px `--hairline-strong`):
  - `Download Awekn.`
  - `Import from Hevy or Strong. Exercise names it does not know are matched for you.` (V23 beside it)
- Then one hairline and one line with a link: `Planning on a big screen? Use the web app.` link text `Open the web app`, to /web.

### 3.11 Trust
- Two tones at 44/48, left aligned:
  - White: `Your data stays yours.`
  - Grey: `No ads and nothing sold. Stop paying and your history is hidden, never deleted, and export stays free.`

### 3.12 Pricing teaser
- H2: `Free to log, for as long as you lift.`
- Line: `Pro adds your full history, deeper analytics, route planning, powerlifting tools and more Zeno.`
- Buttons: [Get Awekn] heat, [See pricing] secondary.

### 3.13 FAQ (690 px column, wash rows radius 16, + FAQPage JSON-LD)
1. `Is Awekn free?` / `Yes. Logging is free with no limit on sets or workouts. Pro adds full history, deeper analytics and more.`
2. `What is Zeno?` / `Zeno is the coach inside Awekn. It reads your training, food and body data, answers questions about it, and can log, plan and adjust for you after you confirm.`
3. `Where do the plans come from?` / `Each built-in plan is written from training research and lists its references inside the app.`
4. `Can I bring my workouts from Hevy or Strong?` / `Yes. Export from either app and import the file. Your sets, dates and exercises come with you.`
5. `Does it work without signal?` / `Yes. Everything is saved on your phone first and syncs when you are back online.`
6. `Does it track runs?` / `Yes. Runs, walks and rides with GPS, splits, pace and elevation, next to your lifting.`
7. `Is it on Android?` / `Not yet. Awekn is on iPhone today, and Android is coming.`
8. `What happens to my data if I stop paying?` / `Nothing is deleted. Older history is hidden on the free plan and comes back when you return to Pro. Export is always free.`

### 3.14 Closing sheet + curtain footer
- The page ends on a `#000` sheet with a 32 px bottom radius (`min-height: 80vh`, 640 to 800 px) that scrolls up off a
  sticky graphite footer (the Mobbin curtain).
  - H2 (60/60): `The World's Smartest Gym and Fitness App`
  - Line: `Smart enough to cite its sources.`
  - Buttons: [Get Awekn] heat, [Meet Zeno] secondary.
- Footer (`#0B0B0C`): wordmark; columns `Product` (Workout tracker, Zeno, Plans, Analytics, Food, Runs, Pricing,
  Web app), `Company` (Support, Instagram, Contact), `Legal` (Privacy, Terms, Delete account); a 14 px legal row
  (`© 2026 Venex Labs`); a giant "Awekn" wordmark in `#161618` cropped by the bottom edge.
- Easter egg (P2, lane 1, CSS only, no physics library): clicking a giant letter drops five monochrome plates
  (20, 15, 10, 5, 2.5) that fall on a gravity curve (`cubic-bezier(.55,0,1,.45)` then a 2-bounce keyframe) and rest
  on the edge. Off under reduced motion.

### 3.15 Proof (dormant until real)
A review section exists as a component (store-review cards: stars in white, source, date) but renders nothing
while `src/content/reviews.json` is empty. No invented quotes, ever.

---

## 4. Secondary pages: structure and copy

### 4.1 Deep feature page template (`FeaturePage`)
1. H1 (2 to 6 words, display 60/60) + one line + [Get Awekn] heat + one hero tray with the page's lead clip.
2. A sticky scroller (same component as home 3.4) with 3 to 5 rows, each with a clip or a still.
3. Where true, a footnoted science line and a link to /science.
4. One "Ask Zeno" open loop specific to the page.
5. FAQ (3 to 5) with FAQPage JSON-LD.
6. "More in Awekn": a single row of 4 linked one-word tiles (the next features in priority order).
7. The closing sheet.

H1s and lines (exact):
- Workout tracker: `Log a set in one tap.` / `Last time filled in, rest that rings, records caught live, plates worked out.`
- Analytics: `See what is actually working.` / `Estimated maxes, sets per muscle, consistency and a monthly recap from what you logged.`
- Nutrition: `Food from real labels.` / `12,452 foods and 1,909 brand products, searched offline, in human portions.`
- Runs: `Your runs, next to your lifts.` / `GPS recording with splits, grade-adjusted pace, best efforts and route replay.`
- Steps: `Every step, every day of the year.` / `A daily goal, a year calendar and your best days, read from Apple Health.`
- Body: `Weight is a trend, not a number.` / `Weight, measurements, progress photos, supplements and a journal in one place.`
- Powerlifting: `Built for meet day.` / `Maxes, RPE, programs and blocks, attempts, DOTS and Wilks.`
- Community: `Train with people you know.` / `A feed, groups, a leaderboard and messages, with blocking and muting built in.`
- Import: `Bring your history with you.` / `Import from Hevy or Strong in a minute. Unknown exercise names are matched for you.`
  (Each line is checked against the app before it ships; section 11.)

### 4.2 /zeno
- H1: `Zeno`
- Line: `A coach that knows your training.`
- Buttons: [Get Awekn] heat. Caption: `Try it free on your own data every month.`
- Hero tray: V06.
- Five rows (sticky scroller):
  1. `It reads first.` / `Sets, meals, weigh-ins, steps and supplements, before it says a word.`
  2. `It does the work.` / `It logs sets and meals, builds and switches splits and sets goals. Every change has Undo.`
  3. `It asks before it writes.` / `Tell it what you ate and it asks to log it. Tell it to log and it does.`
  4. `It asks about the pain before it touches the plan.` / `Which lift, since when, how it feels. Then it changes the plan.`
  5. `It notices.` / `A stalled lift, a slipping protein average, a missed week. You hear about it once, calmly.`
- Prompt grid (same six prompts as home 3.5).
- `It remembers.` block: one line, `Your injuries, goals and preferences, kept in a memory you can read and edit.`
- `Your units, any language.` one line, `Ask in your language. Answers come back in your units.`
- FAQ: Is Zeno free? / What can Zeno change? / Can I see what Zeno remembers? / Does Zeno know my plan? (yes: it
  reads the applied built-in plan; lib/zeno/input/read.ts)
- Do NOT claim Zeno's answers are research-grounded or cite sources until the app shows that (open item O3).

### 4.3 /plans and /plans/[key]
- /plans H1: `28 plans. Every one cites its sources.` Sections as in the app: `Popular splits`, `Bring up a body part`,
  `For women: glutes and shape`, `Short on time`. Each plan row: name, days per week, minutes, one-line pitch.
- /plans/[key]: H1 the plan name; line the pitch; a static week strip (rest days as hollow rings); each day's lifts
  with sets, rep range and rest; "Why this works" text from the catalog; the 4 references in full with DOI links;
  [Get Awekn] heat with `Apply it in a tap in the app.` Generated statically from `src/content/plans.json`.

### 4.4 /science
- H1: `Sports science you can check.`
- Line: `The research behind Awekn's plans and maths, in full.`
- Numbered list (the footnote targets, stable ids `ref-1` ...): first the method notes (1: the RTS RPE chart used for
  estimated maxes, lib/pr/e1rm.ts; 2: food data from product labels and the bundled food database; 3: the WHO 150
  minutes a week activity line used by the weekly cardio view), then all 25 plan references, each with the plans
  that use it.

### 4.5 /pricing
- H1: `Free to log, for as long as you lift.`
- Segmented toggle `Monthly` / `Yearly` (radius 9999, 160 ms indicator travel). Prices swap instantly (no odometer:
  the anti-slop list bans rolling digits).
- Two plans side by side (335 px each, not three):
  - Free, outline card: `Unlimited logging`, `The last 60 days of history`, `3 splits`, `7 custom exercises`,
    `1 meal plan`, `Zeno showcase prompts every month`, `Export, always`.
  - Pro, filled graphite tray with the heat CTA: `US$7.99 a month` / `US$39.99 a year`, `Your full history`,
    `Deeper analytics`, `Route planning and run analysis`, `Powerlifting tools`, `Copy splits from the community`,
    `More Zeno every month`.
  - Note under: `Prices shown in US dollars. The App Store shows the price in your currency.`
- Comparison table with sticky group headers (Training, Zeno, Analytics, Food, Runs, Community, Data) under the nav.
- FAQ: Is there a free trial? (No.) Can I cancel any time? What happens to my data if I cancel? Is there a family plan? (No.)
- All caps and prices read from the app at build (section 11); if a value changes in the app, the page changes.

### 4.6 /web
- H1: `Awekn on a big screen.` / Line: `Plan splits, edit meals and review your progress at app.awekn.com. Changes reach your phone.`
- Tray: V24 (desktop recording, 16:10). Button: [Open the web app] secondary (the heat stays on Get Awekn).

### 4.7 /download
- H1: `Get Awekn.` iPhone: immediate App Store link (and a meta refresh is NOT used; a big heat key). Desktop: a QR
  (SVG generated at build by a script, no runtime library) + the App Store key. Android: `Android is coming.`

### 4.8 /features hub
- H1: `Everything in Awekn.` Then the features in priority order (tracker, Zeno, plans, analytics, food, runs, steps,
  body, powerlifting, community, import, web), each a row with a title, one line and a still; links to deep pages.

---

## 5. Design system (exact values)

### 5.1 Type
- One family: **Hanken Grotesk** (the app's face), `next/font/google`, variable weight axis, `display: swap`,
  `adjustFontFallback` on (metric-matched fallback, zero CLS). Remove Lexend.
- `-webkit-font-smoothing: antialiased`; `font-variant-numeric: tabular-nums lining-nums` on every number;
  `text-wrap: balance` on headings, `pretty` on lines.

| Token | lg (>=1200) | md (768 to 1199) | sm (<768) | Weight | Tracking |
|---|---|---|---|---|---|
| `display` (hero H1) | 80/80 | 60/60 | 44/46 | 650 | -0.03em (sm -0.025em) |
| `close` (closing H2, deep H1) | 60/60 | 48/50 | 36/38 | 650 | -0.025em |
| `h2` (sections, statements) | 44/48 | 40/44 | 32/36 | 650 | -0.02em |
| `h3` (scroller active, card headline) | 32/36 | 28/32 | 24/30 | 620 | -0.015em |
| `title` (card titles, open loops) | 20/26 | 20/26 | 20/26 | 600 | 0 |
| `lead` (hero sub, section line) | 20/28 | 20/28 | 18/26 | 440 | 0 |
| `body` | 16/24 | 16/24 | 16/24 | 450 | +0.01em |
| `caption` | 14/20 | 14/20 | 14/20 | 460 | +0.01em |
| `fine` | 12/16 | 12/16 | 12/16 | 460 | +0.015em |
| `button` | 16/22 | 16/22 | 16/22 | 600 | +0.01em |

At most four sizes per viewport. More space above a heading than below it.

### 5.2 Colour (CSS custom properties in `src/app/v4/ui/tokens.css`)
```
--ground: #000000;            /* page, closing sheet */
--tray: #0B0B0C;              /* big surfaces, video trays (solid, so video edges stay clean) */
--tray-2: #141416;            /* secondary button, field, hero tiles */
--tray-2-hover: #1C1C1F;
--card: #0F0F11;              /* the app's surface, prompt cards */
--hairline: rgba(255,255,255,.08);
--hairline-strong: rgba(255,255,255,.14);
--text: #FFFFFF;
--text-2: #A1A1A8;            /* AA on every surface above (app GR_DARK.text2) */
--text-3: #8A8A92;            /* AA; second tone of statements, captions */
--text-4: #5C5C63;            /* inactive scroller headings at 32 px only (large text, 3:1) and decoration */
--heat: #FF5712;              /* primary CTA only */
--heat-hover: #FF6A2C;
--heat-press: #E64A0A;
--on-heat: #0A0A0A;           /* 6.8:1 on the heat; white fails AA at 16 px */
--focus: #FFFFFF;
--footer: #0B0B0C;
--footer-giant: #161618;
--gold-*: the app's RECORD_GOLD_DARK values, used only by the RecordCoin component.
::selection { background: rgba(255,255,255,.24); color: #fff }  caret-color: #fff; color-scheme: dark;
theme-color: #000000; thin scrollbar rgba(255,255,255,.14).
```

### 5.3 Grid, space, radius, elevation
- Grid: max-width 1728, 16 columns, 20 px gutters, 20 px outer padding (sm 20, md 32, lg 20 inside the 1728 frame).
  Content = 12 columns (1045 px at 1440). Reading column = 690 px. Breakpoints 768 / 1200 / 1440 / 1728.
- Section padding (top and bottom): 160 lg / 120 md / 80 sm. Hero top: 200 / 160 / 128 (nav included). Heading to
  content: 80 / 64 / 40. Grid gap 20. Card padding 40 / 32 / 24.
- Radius: tray 32; card and video tray 24; inner tile, FAQ row 16; tooltip 12; step chip 8; pill 9999 (only buttons,
  the Zeno field and the segmented toggle); phone screens 12.22% / 5.65%; hero tiles 30%.
- Elevation: borders do the work (`box-shadow: 0 0 0 1px var(--hairline)`). Shadows only on floating layers (nav
  menu, dropdown, toast): `0 16px 48px rgba(0,0,0,.6)` + hairline. No in-flow shadows.

### 5.4 Buttons
- 44 px tall (48 on touch), padding 0 18 px, radius 9999, `button` type.
- Primary: `--heat` fill, `--on-heat` text, label `Get Awekn` (mobile nav: `Get the app`). Hover `--heat-hover`.
- Secondary: `--tray-2` fill, white text. Hover `--tray-2-hover`.
- No outlined buttons, no icon-in-circle buttons, no trailing arrows except on the App Store key (a small A mark
  leading glyph, never Apple's logo). Two buttons per block at most.
- Hover 150 ms `cubic-bezier(0,0,.2,1)`, colour only, behind `@media (hover:hover) and (pointer:fine)`. Press
  `scale(.97)` 100 ms `--ease-out`, release 160 ms. Focus-visible: 2 px white outline, 2 px offset.

---

## 6. Motion rules

Tokens (`tokens.css`):
```
--ease-reveal: cubic-bezier(.19,1,.22,1);   /* expo-out, headings and trays */
--ease-out: cubic-bezier(.23,1,.32,1);      /* UI: menus, presses */
--ease-in-out: cubic-bezier(.77,0,.175,1);  /* indicator travel */
--ease-drawer: cubic-bezier(.32,.72,0,1);   /* mobile menu sheet */
--ease-height: cubic-bezier(.33,1,.68,1);   /* FAQ */
--ease-micro: cubic-bezier(0,0,.2,1);       /* hover */
```

1. **One entrance language, for headings and trays only.** Headings: `opacity .15 -> 1, filter blur(8px) -> 0,
   translateY(.25em) -> 0`, 700 ms `--ease-reveal`, once, when 20% visible; their line follows 120 ms later
   (`blur 8, 12 px`). Video trays: `opacity 0 -> 1, blur(8px) -> 0`, 800 ms, no translate. Nothing else arrives:
   cards, grids, lists, chips and prompt cards are simply there (opacity 150 ms at most).
2. **One moving thing per viewport.** A `VideoDirector` (one IntersectionObserver for the page) plays at most two
   videos at once, picks the most visible, and pauses the rest. Marquee, typing demo and hero tiles pause when off
   screen and when the tab is hidden.
3. **Videos:** hero V01 `autoplay muted loop playsinline preload="auto"` with `poster`. Every other video: `muted
   loop playsinline preload="none"` with `poster`, no `autoplay` attribute, started by the director at 35% visibility,
   paused below 10%. Start at `#t=0.05` to skip a blank first frame. Sequenced players (Zeno) cross-fade 300 ms.
4. **Reduced motion (`prefers-reduced-motion: reduce`) or Save-Data or `effectiveType` 2g/slow-2g:** no video ever
   plays (posters only, with a play key on each tray that the visitor can press), no reveals (end state), no
   marquee, no typing (the four prompts shown as a static list), no tile cycling, no parallax, instant scroll.
5. **Pause control (WCAG 2.2.2):** every looping video tray has a 32 px pause/play key (bottom right, visible on
   hover, focus and always on touch). The marquee and typing demo pause on hover and focus.
6. **Scroll is calm:** native scrolling only. No scroll-jacking, no smooth-scroll library, no pinning beyond CSS
   `position: sticky`. Parallax exists only on the runners' fanned stacks (transform, max 24 px, rAF, passive).
7. **Small motion values:** hero slot open 260 ms `cubic-bezier(.16,1,.3,1)`; tile pop 440 ms keyframe (scale .72,
   blur 7 px -> 1.02 at 45% -> .995 -> 1.001 -> 1); tile cycle 3.2 s; fact row swap 3.5 s (each slot blur 6 px out
   200 ms, in 400 ms); caret 1.06 s; marquee 48 s linear; FAQ height 300 ms `--ease-height`; menu in 420 ms
   `cubic-bezier(.25,1,.5,1)`, out 100 ms `cubic-bezier(.4,0,1,1)`; segmented indicator 160 ms `--ease-in-out`.
8. **Never:** count-ups, rolling digits, draw-in charts, staggered card fade-ups, hover lifts or growing shadows,
   cursor-following anything, shimmer, spinners in content, `transition: all`.

---

## 7. Video shot list (lane 4)

Source first: use clips in `docs/v4/raw-video/` (INDEX.md) from the parallel recorder; record only what is missing.

Capture setup:
- iPhone 17 Pro simulator (402 x 874 pt, 1206 x 2622 px), dark appearance, default accent, kg units, English.
  `xcrun simctl status_bar booted override --time 9:41 --batteryState charged --batteryLevel 100 --cellularBars 4 --wifiBars 3`.
- Record: `xcrun simctl io booted recordVideo --codec=h264 --force raw.mp4`; drive with simctl + idb (never the
  Claude simulator tool, house rule). Close the sim when done.
- Account: the QA account (credentials from the project's QA reference, never pasted in chat or docs) seeded as a
  believable demo lifter: 14 weeks of an Upper / Lower 4x plan (applied from the built-in library), bench 95 to
  102.5 kg, squat 130 to 142.5 kg, food logs on most days, 3 weeks of runs (5 to 10 km), weight trend 84 to 81.5 kg,
  steps history. Display name "Sam", no real person's name or photo. The finish and record shots need one set
  that really beats the e1RM.
- Every clip 4 to 8 s, 30 fps, starts and ends on matching frames where possible (else a 300 ms tail-to-head
  crossfade in the encode). No taps shown as dots; no keyboard flashes unless the shot is about typing.

| Id | Screen and action | Length | Used in | Priority |
|---|---|---|---|---|
| V01 | Active workout, Bench Press set 3: last time (100 kg x 6) prefilled, keypad 102.5, tap done, rest timer starts | 7 s | Home hero, tracker 1, tracker page hero | P0 |
| V02 | A set that beats the e1RM: the gold record mark lands on the row | 5 s | Tracker 3 | P0 |
| V03 | Rest timer running, then the lock screen Live Activity with set and rest | 6 s | Tracker 2 | P0 |
| V04 | Plate math for 142.5 kg, plates per side | 4 s | Tracker 4 | P1 |
| V05 | Finish film into the session report, "vs last time" | 8 s | Tracker 5, hero side still | P0 |
| V06 | Zeno: type "Why has my bench stalled?", the reply that cites the last weeks | 8 s | Zeno section, /zeno hero, marquee | P0 |
| V07 | Zeno: "Log 3 eggs and 2 slices of toast", the "log it?" card, Yes, logged with Undo | 7 s | Zeno sequence | P0 |
| V08 | Zeno: "Build me a 4-day split...", the proposed split with phases, confirm | 8 s | Zeno sequence | P0 |
| V09 | Zeno: a food question answered with numbers in the user's units | 6 s | Marquee, /zeno | P1 |
| V10 | Tracker, Bench Press e1RM trend, range 3M to 1Y | 6 s | Analytics 1, analytics page | P0 |
| V11 | Body map, sets per muscle this week, front then back | 5 s | Analytics 2 | P0 |
| V12 | Consistency matrix and streak | 4 s | Analytics 4 | P1 |
| V13 | Monthly recap, first three panes | 6 s | Analytics 3 | P1 |
| V14 | Plans library scroll, open Upper / Lower 4x, "Why this works" with references, Apply | 8 s | Plans section, /plans | P0 |
| V15 | Food search "greek yogurt", pick a brand label, portion, macros update | 7 s | Food card, nutrition page | P0 |
| V16 | Live run recording screen (simulated GPS route via `simctl location`) | 6 s | Runs card, runners stack | P0 |
| V17 | Activity page: route map, splits, grade-adjusted pace, best efforts | 6 s | Runners stack, runs page | P0 |
| V18 | Route replay video | 6 s | Runners stack, runs page | P1 |
| V19 | Steps: goal ring and year calendar | 4 s | Steps card | P1 |
| V20 | Weight trend, then progress photo compare | 5 s | Body card | P1 |
| V21 | Supplements capsule tray, log a dose | 4 s | Supplements card | P2 |
| V22 | Powerlifting attempt board / meet day | 5 s | Powerlifting card | P2 |
| V23 | Hevy import: pick file, names matched, done | 6 s | Switch section, import page | P1 |
| V24 | app.awekn.com split editor (desktop, 1440 x 900 browser, dark) | 6 s | /web | P1 |
| V25 | Community feed and a group | 5 s | Community page | P2 |

Every clip gets alt text in the manifest (one sentence describing what happens, for the figure's hidden caption).

---

## 8. Asset pipeline

- Raw: `docs/v4/raw-video/` (gitignored). Scripts: `scripts/video/encode.sh <id> <in> <start> <end>` and
  `scripts/video/manifest.mjs` (both lane 4).
- Encode per clip (no audio):
  - Trim, scale to **720 x 1566** for phone clips (1280 x 800 for V24), 30 fps, optional 300 ms `xfade` tail onto head.
  - H.264: `-c:v libx264 -profile:v high -pix_fmt yuv420p -preset slow -crf 26 -movflags +faststart -an`; raise
    CRF until under budget.
  - WebM: `-c:v libvpx-vp9 -b:v 0 -crf 36 -row-mt 1 -deadline good -an`.
  - Budget: **under 1.5 MB per file**, target 0.6 to 1.0 MB; hero V01 under 1.0 MB.
  - Poster: frame at 0.05 s -> `cwebp -q 80`, same size, under 60 KB (hero poster under 45 KB). Also a 360 px wide
    poster for the marquee and fanned stacks.
- Output: `public/v4/video/{id}.webm`, `public/v4/video/{id}.mp4`, `public/v4/poster/{id}.webp`,
  `public/v4/poster/{id}-360.webp`.
- Markup order: `<source type="video/webm; codecs=vp9">` then `<source type="video/mp4">`; width/height attributes
  always set (CLS 0).
- Manifest `src/app/v4/media.generated.ts` (lane 4 writes it, everyone reads it):
  ```ts
  export type MediaId = 'V01' | ... | 'V25';
  export type Media = { id: MediaId; w: number; h: number; dur: number; ready: boolean;
    webm: string; mp4: string; poster: string; poster360: string; alt: string; bytes: { webm: number; mp4: number } };
  export const MEDIA: Record<MediaId, Media>;
  ```
  Lane 4's first commit ships the manifest with every id, `ready: false`, so lanes 1 to 3 can build; `ScreenVideo`
  renders a `--card` box of the right aspect for a clip that is not ready.
- A check script (`npm run media:check`) fails if any file is over budget or any id lacks a poster or alt.
- Remove from public/: `screens/` (unused), `statue-*` (unused), and the stale `app/*.webp` once nothing imports them
  (keep `bodymap/` only if a lane uses it; keep `brand/`).

---

## 9. Performance, SEO, accessibility, architecture

### 9.1 Performance budget (home, mobile, Lighthouse "Slow 4G" profile unless stated)
- LCP < 1.5 s on fast 4G (and < 2.5 s on Slow 4G). The LCP element is the hero H1 text (self-hosted font, swap,
  metric fallback); the hero poster is preloaded (`fetchpriority="high"`, under 45 KB).
- CLS = 0 (every media box has an aspect ratio; fonts metric-matched; nav is fixed height; no late banners).
- INP < 100 ms. TBT < 100 ms.
- JS: page client JS under 20 KB gz on top of the Next runtime; total first-load JS under 110 KB gz. Client
  components only for: VideoDirector, hero tiles, typing demo, fact row, sticky scroller, carousel, prompt copy,
  FAQ (use `<details>` where possible), nav menu, pricing toggle. Everything else is a server component.
- Remove `three`, `@types/three`, `gsap`, the arc precompute scripts and every v1 to v3 section under
  `src/app/site/` (keep `site/brand/` until the OG image moves to `v4/ui/brand`). No Lottie, no canvas, no WebGL.
- First view transfer under 500 KB (HTML, CSS, JS, font, hero poster; V01 streams after). Whole page scrolled under
  12 MB.
- Images through `next/image` (AVIF/WebP) for stills; videos native.

### 9.2 SEO
- Home title: `Awekn: The World's Smartest Gym and Fitness App`. Description: `The World's Smartest Gym and Fitness
  App. Smart enough to cite its sources. Log every set in a tap, ask Zeno about your training, run research-backed
  plans and track food, runs and steps in one place.` Template for other pages: `%s | Awekn`.
- OG images (`opengraph-image.tsx` per route group): black, A mark, the headline in display type and the companion
  line under it (home); the page H1 + companion line elsewhere. Twitter `summary_large_image`.
- JSON-LD: `SoftwareApplication` (iOS, HealthApplication, offers price 0 + Pro offers, no AggregateRating until real
  ratings exist), `Organization` (Awekn, Instagram sameAs), `WebSite`, `FAQPage` on home, pricing, Zeno and deep
  pages, `BreadcrumbList` on deep pages and plan pages.
- `sitemap.ts` reads a route registry (`src/app/v4/routes.ts`) that includes the 28 plan pages and, later, blog posts.
- Canonicals on every page. Keep the `itunes` app id meta (Safari's banner). Keep `robots.ts` (disallow /reset-password).
- Page-level keywords to target: workout tracker, gym log, workout plans (PPL, upper lower, full body, glute),
  e1RM, calorie and macro tracker, running tracker for lifters, Hevy import.

### 9.3 Accessibility (WCAG 2.2 AA)
- Contrast: all text tokens meet AA on their surface (`--text-4` only for 32 px+ inactive headings and decoration).
- Skip link, landmarks (`header`, `nav`, `main`, `footer`), one H1 per page, ordered headings.
- Videos are `aria-hidden` inside a `<figure>` with a visually hidden `<figcaption>` (the manifest alt). Pause keys
  labelled `Pause video` / `Play video`.
- Hero tiles: buttons with labels; auto-cycle pauses on hover and focus. Typing demo: `aria-hidden`, with the four
  prompts as a hidden list for screen readers.
- Sticky scroller headings are buttons with `aria-controls` and `aria-current`; the content is in the DOM for all items.
- Mobile menu: modal dialog, focus trap, Esc closes, focus returns to the trigger.
- Hit targets 44 px on touch, 24 px minimum on desktop. Focus ring white, 2 px, 2 px offset, never removed.

### 9.4 Architecture
```
src/app/
  layout.tsx            lane 1 (font, metadata, JSON-LD, Analytics, SpeedInsights, RecoveryRedirect)
  globals.css           lane 1 (imports v4/ui/tokens.css; resets; browser surfaces)
  page.tsx              lane 1 (Nav, Hero, FactRow, <HomeSections/>, Closing, Footer)
  opengraph-image.tsx   lane 1
  sitemap.ts, robots.ts lane 3 (robots unchanged)
  v4/ui/                lane 1: tokens.css, Nav, Footer, Closing, Section, Heading, Lead, Button, StoreCTA,
                        Tray, ScreenVideo, VideoDirector, Reveal, Footnote, RecordCoin, Prose.module.css, brand/
  v4/home/Hero*, FactRow*   lane 1
  v4/home/sections/     lane 2 (Statement, ZenoTyping, Tracker, Zeno, Plans, Library, Analytics, Runners,
                        Switch, Trust, PricingTeaser, Faq, index.ts exporting <HomeSections/>)
  v4/patterns/          lane 2 (StickyScroller, Carousel, Marquee, PromptGrid, FaqList, TwoTone) used by lane 3
  v4/routes.ts          lane 3
  v4/pages/FeaturePage.tsx  lane 3
  features/**, zeno/, plans/, plans/[key]/, science/, pricing/, web/, download/   lane 3
  v4/media.generated.ts lane 4
src/content/plans.json, src/content/references.json, src/content/reviews.json ([])   lane 3
scripts/sync-plans.mjs  lane 3 (reads ~/awekn/lib/plans/catalog.data.ts; the website never imports the app repo at build)
scripts/video/*, public/v4/**   lane 4
privacy/ terms/ support/ delete-account/ reset-password/: lane 1 swaps their shell to Prose tokens, content untouched
```
- Blog later: `Prose.module.css` already defines article tokens (body 18/30, measure 690, h2 32/36, h3 24/30, figure
  and code styles). `routes.ts` has a `blog` group that is empty; `sitemap.ts` maps over it. Adding `/blog` later is
  `@next/mdx` + `src/content/blog/*.mdx` + one layout. No nav link now.
- Analytics: keep Vercel Analytics; add `track('store_click', { placement })` on every Get Awekn key (placement ids:
  nav, hero, pricing-teaser, closing, page:<route>). No other trackers, no cookie banner needed.
- CSP: already allows `media-src 'self'`; no change.
- Next 16: read `node_modules/next/dist/docs/` before using any API (AGENTS.md).

---

## 10. Build lanes (file-disjoint)

Order: lane 4 starts at once (it is the long pole). Lane 1's first commit (within its first hour) ships
`v4/ui/*` with the final component APIs (bodies may be simple) so lanes 2 and 3 build on them. Lane 2's first commit
ships `v4/patterns/*` APIs for lane 3. Each lane: tsc + `next build` + its own shots at 390, 768, 1440 before
every commit; every user string grepped for em dashes, vendor names, "AI coach" and the slop words.

### Lane 1: design system, layout, nav, footer, home hero
Owns: `layout.tsx`, `globals.css`, `page.tsx`, `opengraph-image.tsx`, `icon.tsx`, `apple-icon.tsx`, `v4/ui/**`,
`v4/home/Hero*`, `v4/home/FactRow*`, legal page shells, package.json (removing three/gsap at the end), deletion of
`src/app/site/**` and dead `public/` files after lanes 2 and 3 no longer import them.
Done when: tokens and components match section 5 exactly; nav (scroll state, heat pill visibility rule, mobile
sheet); hero with slots, tiles, companion line, tray with V01 (or its placeholder); fact row; closing sheet and
curtain footer; reduced-motion and pause keys; Lighthouse mobile perf >= 95 on a build with only the hero; legal
pages unchanged in content.

### Lane 2: home feature sections
Owns: `v4/home/sections/**`, `v4/patterns/**`.
Done when: sections 3.3 to 3.13 (and the dormant 3.15) exist with the exact copy above, footnotes linked, every
clip wired through `ScreenVideo` and the director, sticky scroller and carousel keyboard-complete, the FAQ emits
FAQPage JSON-LD, and the page passes the laws at 390 / 768 / 1440.

### Lane 3: secondary pages
Owns: `features/**`, `zeno/`, `plans/**`, `science/`, `pricing/`, `web/`, `download/`, `v4/pages/**`,
`v4/routes.ts`, `sitemap.ts`, `src/content/**`, `scripts/sync-plans.mjs`, the QR script.
Done when: every page in section 4 is statically generated with its metadata, OG, JSON-LD and canonical; the 28
plan pages and /science come from the synced catalog; pricing values and free caps are read from the app's code
(section 11); sitemap lists every route.

### Lane 4: app screen video capture
Owns: `docs/v4/raw-video/**` (local), `scripts/video/**`, `public/v4/**`, `src/app/v4/media.generated.ts`,
the `media:check` npm script entry (lane 1 merges the one package.json line).
Done when: P0 clips (V01, V02, V03, V05, V06, V07, V08, V10, V11, V14, V15, V16, V17) are encoded under budget with
posters and alt text, loops are seamless, every frame is the current app (no old tab bar, no green, gold only on
records, 9:41 status bar), then P1, then P2. Sims and Metro closed after.

Merge: one lead merges lane branches in the order 4 (manifest), 1, 2, 3, then 4 again (clips), and runs the full
check (build, laws grep, Lighthouse, 390/768/1440 shots, reduced-motion pass) before anything ships.

---

## 11. Facts the copy uses (each must stay true; re-verify before ship)

| Claim | Source |
|---|---|
| 28 built-in plans, 4 sections, 4 references each, 25 distinct sources | `~/awekn/lib/plans/catalog.data.ts` (CATALOG_VERSION 1, 2026-12-05) |
| Estimated max from the RTS RPE-10 chart at effective reps | `~/awekn/lib/pr/e1rm.ts` |
| 12,452 foods + 1,909 label-sourced brand products, offline search | awekn.md study, `assets/food/awekn-foods.db` (recount at build) |
| Free window 60 days; 3 splits; 7 custom exercises; 1 meal plan | `~/awekn/lib/freemiumLimits.ts` (`FREE_WINDOW_DAYS_ALL = 60`) and freemium constants (recheck splits/meal plan) |
| Pro US$7.99 a month, US$39.99 a year, no trial, no lifetime | memory pricing (applied 2026-10-05); confirm in ASC before pricing ships |
| Imports from Hevy and Strong, names matched | `~/awekn/app/import`, Hevy import-assist |
| Zeno logs, builds splits, sets goals, asks before writing, Undo, memory editable, reads applied plan | `~/awekn/lib/zeno/*` (capabilities, memory, input/read.ts) |
| Rest timer rings when locked; Live Activity | `modules/awekn-exact-alarm`, `modules/awekn-live-activity` |
| GPS splits, grade-adjusted pace, best efforts, route replay video, GPX | `lib/cardio/gps`, `lib/cardio/bestEfforts.ts`, `modules/awekn-route-video` |
| Data never deleted on downgrade, export free, no ads, never sold | free-tier law, privacy page |
| WHO 150 minutes line | `lib/cardio` weekly engine |

Footnote-eligible claims: the plans (references), the e1RM method, the food data source, the WHO line. Nothing else
gets a footnote.

## 12. Open items for the founder (decisions taken meanwhile)

- O1 Prices on the site: earlier rule was "no prices" (2026-09-28); this plan shows them on /pricing because the brief
  asks for a pricing page. Meanwhile: shown, in USD, with the local-currency note.
- O2 Contact address: links.ts still uses areeb@; the email law says hello@ default and support@ for support. Meanwhile:
  footer Contact = hello@awekn.com, Support page keeps its address until the founder confirms.
- O3 Zeno and research: no claim that Zeno cites research until the app shows sources in replies.
- O4 Naming Strava: not named anywhere (runners are addressed as "Run too?"). Hevy and Strong are named only as import sources.
- O5 Unit default in footage: kg. A lb set of the hero clip (V01-lb) for US visitors is a P2 option.
