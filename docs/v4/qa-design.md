# v4 design QA (brutal pass), 2026-12-06

Build: branch v4, worktree `.claude/worktrees/v4` at 57ae5ef, `next start --port 3421`. Shot at 390, 768, 1024, 1440 with Playwright (Chrome), plus a video probe, a hover probe, a section gap probe and law greps over every route in the sitemap (49 URLs, all 200).
Evidence (scratch): /private/tmp/claude-501/-Users-areeb-Desktop-VenexLabs-awekn-all/844ef4e2-8044-458c-bcfa-969de416c301/scratchpad/v4qa/ (shots/, sheets/, ix/, report.json).

Clean: no em dash, vendor name, "AI coach", admin URL, gradient, green UI colour, sheen or ALL CAPS eyebrow anywhere outside the legal pages. No horizontal overflow at any width. No broken images. Reduced motion plays 0 videos. Hero icon slots, plate drop, mobile menu, pricing toggle and FAQ all work.

## Critical

C1. **At 390 the sticky scroller and the split section stay in two columns, so headings break one word per line.** Repro: open `/` at 390 and scroll to "The fastest way to log a set." It shows one word per line in a ~95 px column, and the RPE footnote shows the same. "Zeno knows your training." does the same. It also happens on `/zeno` ("Watch it coach."), `/features/workout-tracker`, `/features/runs` and `/features/analytics`. Cause: `.grid12 { display: grid }` in `patterns/type.module.css` loads after `.scroller` / `.split` (`display: flex` under 767 px), and both rules have the same specificity, so the grid wins. Fix: raise the specificity of the mobile rule (`.grid12.scroller`) or put the mobile override in type.module.css.

## High

H1. **At 1024+, at most two videos play at once (`VideoDirector` MAX_PLAYING = 2), so 4 of 6 "Everything else" cards are frozen posters.** Repro: home at 1440, scroll the Food/Runs/Steps/Body/Supplements/Powerlifting grid into view. V19, V20, V21 and V22 keep readyState 0 and are never fetched. On `/features`, V19, V20 and V12 do the same. Mobbin's grid has every card alive. Either sequence the cards (one plays, then hands off to the next) or raise the cap for a grid in view.

H2. **The `/zeno` hero phone is an empty black chat above the fold.** Repro: `/zeno` at 1440. The first frame shows only the header ("Zeno, Got it, 48 left"), and the messages sit below the fold. The home "Zeno knows your training." tray (V06 poster) is also mostly empty. Pick a poster or start offset that has the answer on screen.

H3. **Priority order is off for the stated targets.** Home order is: hero, facts, Zeno statement, tracker, a second Zeno block, plans, "Everything else", analytics, runs, import. Analytics (a top selling point) comes after the catch-all grid. Runs (the Strava audience, the second target) is the 9th section. Zeno gets two separate sections around the tracker. Suggest: tracker, Zeno (one section), analytics, runs, then plans and everything else.

H4. **The Runners section sells steps, not runs.** Both fanned stacks show the same three stills: route map, 22,575 steps card, cardio bars. The left and right stacks are near mirrors. A Strava runner should see pace, splits, the route replay and best efforts.

## Medium

M1. **Section spacing has no rhythm at 1440:** 384, 306, 320, 254, 226, 403, 416, 265, 320, 320, 295 px. Mobbin is a fixed 320. At 390, analytics gets 77 px while every other section gets 160.

M2. **The analytics carousel ("What your logging turns into.") starts at x=510** instead of the 198 content edge. That leaves a dead 312 px on the left, and the heading is centred while the neighbouring sections are left-aligned. At 768 the second slide caption is clipped ("Sets per muscle this w").

M3. **The glass nav (`blur(20px)`, 0.82 black) smears the orange CTA into a glow** when a heat button scrolls under it. Repro: home at 1440, scroll the closing CTA under the nav, and there is an orange glow at x 560-830. Seen on `/zeno` at 390 too. The law bans glow. Make the nav opaque #000 like Mobbin's solid bar.

M4. **The support email breaks the three-emails law.** `/support`, `/delete-account`, privacy and terms use `areeb@awekn.com` (28 mailto links). Support should be `support@`.

M5. **There is more than one heat element per viewport.** The orange in-app Finish, Share and bar elements in the footage sit beside the orange nav or CTA pill (hero, Runners stacks). It is app footage, but it breaks "exactly one heat". Consider desaturating the trays or picking frames without big orange blocks near a CTA.

M6. **The same footage repeats.** On home, V01 plays in the hero and again in the tracker. V06 appears in the Zeno marquee and the Zeno split. The Zeno marquee renders each of its 4 cards 4 times in the DOM (16 copies, each with its own alt text, which screen readers hear 4x).

M7. **Captions crowd the edges:**
   - On `/zeno` hero, "Try it free on your own data every month." sits 8 px above the tray.
   - On home, "Try Zeno free on your own data every month." sits 10 px under the prompt grid.
   - "See all 25 sources" sits 10 px under the last hairline.

M8. **The citation numbers on the home plans block run 4, 5, 7, 13, 10.** The out-of-order footnote numbers read as a bug.

M9. **The Zeno marquee crops hard.** At 1440 the phone cards are cut flat at y 670 with no fade, then 230 px of empty black follows.

M10. **The "Bring your history with you." import section shows the Tracker journal screen**, not the import flow.

## Low / nits

L1. **The footer giant wordmark looks like the "w" is cut flat on its right edge before the "e"** (1440, x 715). Check it against the brand artwork at this scale.

L2. **Some actionable rows and links have no hover state**, against the law that every key gets hover. Missing on: FAQ summary rows (home, /pricing, /zeno), "See all 25 sources", "See the workout tracker" (/features) and the pricing segmented "Monthly" option.

L3. **The six "Copy" keys on Zeno prompt cards copy text that a visitor has nowhere to paste** on a marketing page. "Open in app" or nothing would make more sense.

L4. **Pricing:**
   - "US$3.33 a / month" wraps mid-phrase. Keep it on one line or use "US$3.33/mo".
   - "US$0" reads as filler. Consider "Free".

L5. **Some tap targets under 24 px at 390/768:** footnote "1" (7x11), "See all 25 sources" (18 px tall), and science/plan DOI links (18 px).

L6. **Footer:**
   - The Product column lists Pricing among features.
   - Steps, Body, Powerlifting, Community and Import have no footer links.
   - The left half of the footer is empty at 1440.

L7. **`/_vercel/insights` and `/_vercel/speed-insights` give 404 plus a MIME error on every page** under `next start`. This is expected off Vercel, but it pollutes the console. Gate them on `process.env.VERCEL`.

L8. **Legal pages have 5 em dashes** (privacy 3, terms 2), and privacy mentions "our internal admin". These are probably older legal copy, but the no-em-dash law covers every page.

L9. **The footage shows the "48 left" Zeno quota chip** in every Zeno frame. That advertises a cap on the page that sells Zeno.
