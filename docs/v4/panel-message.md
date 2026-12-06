# v4 judge panel: message and conversion

Judge: message and conversion lens (one of five). Date 2026-12-06.
Build judged: `v4` at 898e474 (merges of v4-video, v4-system, v4-home, v4-pages), production build (`next build`, `next start`), headless Chrome at 390, 768 and 1440.
Read first: 00_FOUNDER_BRIEF.md, PLAN.md, hevy.md, mobbin.md, and the anti-slop list in SKILLS_RESEARCH.md section 7.
Truth checks against the app: lib/freemiumLimits.ts, lib/zeno/taste/questions.ts, lib/zeno/protocol.ts, lib/experience/paywallModel.ts, eas.json, and docs/ANDROID_FOUNDER_ACTIONS.md for prices.

## Verdict

**Not shippable.** The home page, which is the whole conversion story, is not wired in. Production `/` renders only the hero, the fact row and the closing sheet. Lane 2's `<HomeSections />` (statement, Ask Zeno typing, tracker scroller, Zeno, plans and sources, library, analytics, runners, switch, trust, pricing teaser, FAQ) is never rendered. The only place it shows up is a dev preview route, and that route 404s in production. The sections also still import lane 2's stand-ins (`sections/ui.ts` points at `./standins`, where every clip has `ready: false`), so wiring `page.tsx` on its own would show empty grey phones.

What is good, and should be kept:
- The headline is exact and bold everywhere, including the title, the OG image and the meta description.
- The companion line "Smart enough to cite its sources." is the best line on the shortlist.
- /science and the 28 plan pages are a real moat that Hevy cannot match.
- Prices and free caps are true to the app.
- The App Store id is right.
- No slop words, em dashes or vendor names appear anywhere.

## Findings

### P0: the founder would reject

1. **The home page body is missing.**
   - Where: `/`, every viewport. The page is 3,000 px tall: hero, facts, closing sheet.
   - What breaks: a lifter sees one video and three facts. A runner sees nothing for runners. Zeno appears only as a dim cropped side still and a "Meet Zeno" button. There is no Zeno hook, no plans, no sources on home, no pricing teaser and no FAQ (so no FAQPage JSON-LD either).
   - Fix:
     - Render `<HomeSections />` between `<FactRow />` and the closing sheet in `src/app/page.tsx`.
     - Repoint `src/app/v4/home/sections/ui.ts` at `../../ui/*` and `../../media.generated`, and set `TOKENS_SCOPE` to "".
     - Delete `sections/standins` and `sections/preview`.
     - Re-shoot 390, 768 and 1440.

2. **Empty grey phone boxes ship as hero media.**
   - Where:
     - `/web` hero (V24);
     - `/features/import` hero and the "Switching takes a minute" tray (V23);
     - the `/features/runs` "Replay the route" row (V18);
     - the Import and Web app tiles on `/features`.
   - Why it matters: a blank device is the opposite of "every screen is the real app". The Hevy switcher is the warmest buyer on the site, and the import page shows them nothing.
   - Fix:
     - Record V23 (Hevy import), V24 (web split editor) and V18 (route replay) before launch.
     - Until then, use a real still poster, or hide the tray and row whenever `ready` is false. Never render a placeholder in production.

### P1

3. **The live workout, media #1, starts below the fold at 1440 x 900.**
   - Where: `/` hero, 1440. The tray starts at y=645, and only the status bar and the timer header show. The ticked sets and the gold record are under the fold.
   - Fix: cut the hero top padding (200 to about 140) and the gap before the tray, or overlap the tray up into the hero, so the set rows and the record toast are visible on first paint at 1440 x 900. At 390 and 768 it is fine.

4. **Zeno has no hook in the hero, so there is no curiosity in the first 5 seconds.**
   - Where: `/` hero, all viewports. The brief asks for "a hero hook".
   - Fix: once item 1 lands, the Ask Zeno typing field sits right under the fact row, which is acceptable. Better: put one Zeno open loop in the hero caption row, for example `Ask Zeno why your bench stalled.` linking to /zeno, or make the left hero still a moving Zeno reply instead of a 50% dimmed crop.

5. **The Zeno hero clip (V06) is the weakest exchange.**
   - Where: `/zeno` hero (1440 and 390), the `/features` Zeno row, and the left hero still on `/`.
   - Problems:
     - The question is lowercase "why is my barbell row stuck".
     - The answer opens with "The audit doesn't find a single main cause" and uses jargon ("most-hit stimulus factor").
     - The clip's first frames show the app line "Zeno is an AI." That is right inside the app, but it is the first thing a visitor reads on the Zeno page.
     - The "48 left" quota chip is visible.
   - Fix: re-record V06 as the plan specified: "Why has my bench stalled?" with a reply that names a concrete cause from the lifter's own weeks and a concrete change. Trim the clip to start after the intro line. Lead the /zeno page with V08 (split change) or V07 (log with Undo) until then.

6. **The prompt grid promises something free users cannot do.**
   - Where: the `/zeno` "Ask it anything about your training." grid and home 3.5 (once wired). The copy says "Copy one, open the app, and ask it about your own data." and "Try Zeno free on your own data every month."
   - What the app does: the free taste is curated questions by id with nothing typed (protocol.ts "nothing a person typed"; questions.ts). Pricing correctly says free gets "None" for "Ask anything, in your own words". So a free user who copies "Build me a 4-day split..." cannot paste it. That is a broken promise at the moment of install.
   - Fix, either of:
     - mark the grid as Pro questions (`Ask these with Pro.`) and add a true free row from questions.ts: `What's holding back my bench?`, `How did my last 7 days go, honestly?`, `What should my next session be?`, `Is my eating matching my goal?`;
     - or change the caption to `Free every month: a set of questions about your own data. Ask anything with Pro.`
   - Either way, drop "Copy one" for free users.

7. **No Apple "Download on the App Store" badge anywhere.**
   - Where: every page. The only store key is the heat pill "Get Awekn" or "Get Awekn on the App Store" with the A mark.
   - Why it matters: Hevy's study shows official badges above the fold, and the badge is the trust mark a cold visitor scans for. The lens asks for store badges.
   - Fix:
     - Keep the heat pill as the hero CTA.
     - Add Apple's official black badge (monochrome, per Apple's guidelines) on /download beside the QR, in the closing sheet under the buttons, and in the footer.
     - Add a plain "Android is coming" text next to it, not a Play badge.

8. **The runner, the second target, is not addressed on any shipped surface of home.**
   - Where: `/`, all viewports. The hero says Gym, the only video is a bench session, and the Runners section (3.9) is not wired.
   - Fix:
     - Item 1 restores "Run too? Your runs live next to your lifts."
     - Make sure the hero tile cycle starts on the route glyph often enough to register.
     - Add `Runs` to the desktop nav or the fact row (e.g. `GPS runs with splits and best efforts`).
     - On `/features/runs`, say what a runner gains over a run-only app in one line: the same record as your lifts, so Zeno can tell whether running is eating into leg day (that line exists as the open loop; promote it to the H2 line).

9. **The science line is clever but unproven where it lands.**
   - Where: `/` hero at all viewports.
   - Problem: "Smart enough to cite its sources." appears with no footnote, no source and no link anywhere on the shipped home. The plans section with five references and the footnoted tracker caption (`<sup>1</sup>`) are in the unwired sections. A visitor can also read it as "Zeno cites sources", which O3 forbids claiming.
   - Fix:
     - Once item 1 lands, confirm that the plans reference card and the footnote under the tracker are visible within the first three sections.
     - Consider making the companion line itself a quiet link to /science (underline on hover only), so the claim is checkable in one tap from the hero.

### P2

10. **Analytics headlines lead with Pro-only features and do not say so.**
    - Where: `/features/analytics` H1 line and home 3.8 slide 1 ("Every lift's estimated max, week by week").
    - What the app does: e1RM trend charts and the consistency year view are Pro (`PRO_FEATURES.e1rmTrends`, `consistencyYear`). The pricing table is honest, but the feature page is not.
    - Fix: add a quiet `Pro` caption on those rows, or lead with the free item (sets per muscle this week).

11. **The import page's Zeno loop overpromises.**
    - Where: `/features/import`. "Then ask Zeno what it sees in your last year of training."
    - Problem: free sees 60 days and only curated taste prompts.
    - Fix: `Then ask Zeno how your last 7 days went.` (a real free prompt), or mark it Pro.

12. **"Try it free..." echoes trial wording the app bans.**
    - Where: the `/zeno` hero caption and the grid caption "Try it free on your own data every month." paywallModel.ts bans `/try (it )?free/i` because the founder ruled out trials.
    - Fix: `Free every month, on your own data.`

13. **Desktop "Get Awekn" goes straight to apps.apple.com.**
    - Where: every page at 1440 and 768. A desktop visitor lands on the web App Store page with no way to their phone.
    - Fix: on pointer-fine or non-iOS, route the nav, hero and closing keys to `/download` (QR). Keep the direct link on iPhone.

14. **The OG image is text only.**
    - Where: the `/opengraph-image` home card (1200 x 630).
    - Problem: headline and line on black, with no product. In a feed it reads like any startup card.
    - Fix: add a cropped V01 poster (set rows plus the gold record) on the right third. Keep the headline and line on the left.

15. **No "Awekn vs Hevy" page.**
    - Problem: Hevy wins SEO with /compare and 50+ feature pages. Awekn has the sharper facts but no comparison surface: Zeno, 28 cited plans, food from labels, GPS runs and steps in one record, and Hevy import.
    - Fix: one factual, calm `/compare/hevy` table, with no claims about Hevy beyond its public feature list. Do it after launch day if time is short.

16. **Plan list copy oddities on `/plans`.**
    - Where: the `/plans` list and the plan page "Push Pull Legs rolling (3 on, 1 off)".
    - Problem: "5.2 days a week" reads like a bug.
    - Fix: `About 5 days a week (3 on, 1 off)`.

17. **`/science` duplicate short labels.**
    - Where: refs 4 and 22 both read "Schoenfeld et al., 2016", and 18 and 25 both read "Schoenfeld et al., 2017". Each method item also shows its title twice in the text layer ("Estimated maxes / Estimated maxes").
    - Fix: add a/b suffixes or a short topic ("frequency", "rest intervals"), and hide the duplicate heading from the accessibility tree.

18. **The mobile header shows no install key until the hero CTA scrolls away.**
    - Where: `/` at 390, first viewport. Plan section 2 said the mobile header CTA is always there (the Hevy lesson).
    - Note: this is acceptable because the hero key is visible. Accept as a deliberate one-heat rule, or restore the always-on pill. The founder should decide; low risk either way.

## Five-second test (as shipped)

- **Gym lifter:** gets "smartest gym app", a real bench session with a gold record (scrolled into view at 390 and 768, half hidden at 1440), and a Get Awekn key. They do not get why it is smart (no Zeno, no plans, no sources) or what it costs. 6/10.
- **Strava runner:** gets "Gym and Fitness" and a bench video. Nothing says runs until the footer link. 2/10.
- **After item 1 and items 3 to 9 are fixed,** this should be at or above Hevy on message and clearly above it on proof and craft.
