# v4 judge panel: AI-slop hunter

Judge: slop lens (one of five). Date: 2026-12-06. Read-only review, no code edited.

## What was judged
- Committed `v4` HEAD `898e474` (merges of v4-home, v4-pages, v4-system, v4-video all present).
- At that commit the home page renders only `<Hero />` and `<FactRow />`. The home sections still import `./standins` (every clip `ready: false`), and `/v4/home/sections/preview` is a public route.
- The integration that wires the sections in was sitting uncommitted in `.claude/worktrees/v4` (40 files). I mirrored that diff into my own detached worktree and judged the integrated site. It was built with `npm run build`, served with `next start` on port 3441, and driven in headless Chrome at 390, 768 and 1440. I scrolled slowly, let videos play, hovered cards and keys, and opened the mobile menu.
- Pages covered: `/`, `/zeno`, `/features`, all 9 `/features/*`, `/plans`, `/plans/upper-lower-4`, `/science`, `/pricing`, `/web`, `/download`, and the OG images.

## Clean (passes the slop lens)
- **Copy and words:** no em dashes, no slop words, no exclamation marks, and no emoji in user text.
- **AI wording and vendors:** no "AI coach", "AI-powered" or sparkle icons in site copy. No vendor names in the UI (Supabase appears only in reset-password code).
- **Visual chrome:** no gradients or glows on the chrome; the only gradient is the gold record coin, which is a record mark. No tracked-out caps eyebrows, no `transition: all`, Hanken Grotesk only.
- **Proof:** no fake testimonials; Proof stays dormant with no reviews.
- **Plan detail and science:** both pages are real craft (week strip, tabular set tables, full references with DOIs).
- **Shell:** footer, the curtain, the mobile menu and the QR on /download are clean.

## Findings

### P0 (founder would reject)

1. **The committed v4 is not the site.**
   - Where: all viewports, `/` at `898e474`.
   - Problem: home shows only the hero and the fact row. The sections use stand-in media (`ready: false`, empty boxes), and `/v4/home/sections/preview` ships publicly. The real integration exists only uncommitted in `.claude/worktrees/v4`.
   - Fix: commit the integration (repoint `sections/ui.ts`, delete `standins/` and `preview/`) before any deploy. Re-run this panel on the committed SHA.

2. **Import is "proved" with unrelated footage.**
   - Where: home 3.10 Switch tray; `/features` Import card; `/features/import` hero tray and scroller row. All viewports.
   - Problem: all of these show the Tracker journal heatmap ("29 of the last 30 days"), not an import. The copy says "Import from Hevy or Strong" over a screen that has nothing to do with importing. That reads as filler or stock, which the brief bans ("every screen shown is the REAL app").
   - Fix: record V23 (pick file, names matched, done). Until then, show the real import screen still, or no media at all (text plus the two steps).

3. **Run footage looks simulated.**
   - Where: `/features/runs` scroller rows 2 and 3; home 3.9 fanned stacks; `/features` Runs card.
   - Problem: the "Sunday long run" route is a perfect geometric ellipse over central London, with 21 m climb and 197 spm cadence. Any runner will read it as fake data, which is exactly the fake-data tell.
   - Fix: re-record V16 and V17 with a real street-following GPX fed through `simctl location`, for example a real Hyde Park plus Embankment loop. Stats must be consistent and the route organic.

4. **Zeno, media #2, shows an empty chat and the word "AI".**
   - Where: home 3.3 marquee and 3.5 Zeno tray; `/zeno` hero and all three sequenced trays. 1440 and 390.
   - Problem, empty frames: every Zeno clip opens on an 80% empty black chat holding only "Today", the line "Zeno is an AI. It reads your logs and tells you the truth.", one user bubble, and then the "Thinking" or "Bringing back your chats" loading states.
   - Problem, paused videos: a paused video sits on frame 0.05, which hides the good payoff poster. At 1440, /zeno shows three stacked trays of near-empty chat, and the home marquee's third still is an empty chat.
   - Problem, "AI": the site carefully never says "AI", yet the #2 hero media prints it on every frame.
   - Fix, clips: trim every Zeno clip to start at the reply streaming in (cut the first 1.5 to 2 s).
   - Fix, paused state: when paused or not yet started, show the payoff poster, not frame 0. Use `preload="none"` plus the poster, or seek to the payoff time on pause.
   - Fix, crop: crop the tray above the disclaimer line.
   - Founder call: whether the in-app disclaimer string should be reworded, for example "Zeno reads your logs and tells you the truth."

### P1

5. **Runners fanned stacks show the wrong screens.**
   - Where: home 3.9, 1440.
   - Problem: each "Run too?" stack includes the Steps or Cardio screen (22,575 steps), not a run. The left and right stacks are the same three screens mirrored, which looks templated.
   - Fix: use V16, V17 and V18 only (or V16 plus two different V17 frames: map, splits). Make the left and right sets different.

6. **The mobile hero adds a uniform icon-tile row.**
   - Where: `/` at 390.
   - Problem: four identical rounded graphite squares (barbell, A mark, runner, gold coin) sit in a row under the companion line. They have no labels and no function, which is the uniform-icon-tile tell. The gold coin also puts gold in the chrome.
   - Fix: drop the row at sm (the plan's inline slots are a desktop-only device), or make it one real live element.

7. **The feature grids read as a bento template, and the phones are unreadable.**
   - Where: home 3.7 "Everything else, in the same record." (3x2); `/features` hub (4x2, title plus a centred one-liner plus a phone). All viewports.
   - Problem: every card is the same box, same centred title, same tiny phone (about 150 px wide at 1440), so no content is legible. The plan for /features (4.8) asked for rows, not a grid.
   - Fix, home: crop each clip to its meaningful region at 1.6 to 2x, bleeding off the card edge, so each card shows one legible thing (the macro numbers, the route, the step count).
   - Fix, /features: switch to the planned alternating rows (title, one line, still), or vary card sizes by priority.
   - Fix, web app tile: it overflows its card on the right at 1440.

8. **Tracker scroller posters show friction, not payoff.**
   - Where: home 3.4 and `/features/workout-tracker`, 1440.
   - Problem by tray:
     - Tray 1: iOS blue text-selection handles on "110" (raw simulator artifact).
     - Tray 4, "Plates, worked out.": a blurred action sheet with a red "Remove from workout" row.
     - Tray 5, "A finish worth reading.": the warning dialog "Finish with 9 sets not ticked?".
   - Fix: re-cut posters and loop starts on the payoff frames (the plate bar drawn; the session report "4/4 lifts held"). Clear the text selection before recording.

9. **Template and stock copy lines.**
   - Problem lines:
     - "Questions, answered." (home FAQ heading, a stock template line)
     - "Your gym, in your pocket." (/features/community, a cliché in the family of "at your fingertips")
     - "Not guessed, not crowd-sourced." (/features/nutrition, a negation run, tell #20)
     - "Run too? It is all here." (/features/runs scroller heading, filler)
     - "Everything your body tells you." (/features/body, vague)
   - Fix: replace each with concrete facts. For example "Questions" or "What lifters ask", "A feed of real sessions from people you follow", "Every brand product is typed from its printed label.", "Record, read, replay.", "Weight, tape and photos, side by side."

10. **Green and extra heat inside the footage.**
    - Problem, green: the /web hero tray (and the /features Web app card) shows a green "New" pill in "Recent records", which breaks the no-green law (the set tick is the only allowed green).
    - Problem, heat: the app's orange Finish button sits in the same viewport as the hero "Get Awekn" CTA at every width. Orange bars and buttons also appear in the Steps, Body and Supplements cards.
    - Fix: re-shoot the web home with no "New" badge, or crop it out. Pick hero and card frames where app orange is minimal (keypad open, Finish cropped or dimmed), so the CTA stays the one heat element.

11. **OG images are a bare text template, and subpages drop the headline.**
    - Where: `/zeno/opengraph-image` and all subpage OG images.
    - Problem: the images are logo plus title plus one grey line on black, with no product. Subpage OG titles do not carry "The World's Smartest Gym and Fitness App" plus "Smart enough to cite its sources." (brief sections 6 and 7).
    - Fix: put the headline and science line on every OG image (page title as a small kicker line), and add one real app screen crop on the right.

12. **The runs page shows the same clip twice.**
    - Where: `/features/runs`.
    - Problem: V17 plays in both the "Splits, pace and best efforts" row and the "Replay the route" row, because V18 is not ready. "Replay the route" therefore has no proof.
    - Fix: record V18 or remove the replay row until it exists.

13. **The Zeno marquee is not cropped to the reply cards.**
    - Where: home 3.3.
    - Problem: the stills show full phone tops (status bar, header, the "48 left" quota chip, the disclaimer) instead of the reply cards the plan specifies. V06 also appears at both ends of the visible strip.
    - Fix: crop to the reply bubble region (radius 24), use 8 distinct stills, and offset the loop so no still repeats on screen.

### P2

14. **The plans reference list is numbered 4, 5, 7, 13, 10.**
    - Where: home 3.6.
    - Problem: the numbers look random.
    - Fix: keep the /science numbers but sort by number, or label the list "Most cited" so the gaps read as intentional.

15. **The typing demo and footage disagree.**
    - Problem: the typing demo asks "Why has my bench stalled?", but the footage answers about the barbell row.
    - Fix: change prompt 1 to "Why is my barbell row stuck?" so the loop closes on screen.

16. **Run footage shows the Apple Maps logo and "Legal".**
    - Where: run clips.
    - Problem: the map attribution logo and "Legal" link sit inside the frames.
    - Fix: acceptable attribution, but crop where possible.

17. **The community page is thin.**
    - Where: `/features/community`.
    - Problem: the sticky scroller has a single row. Its open loop, "Ask Zeno how your volume compares with your last block.", is unrelated to community.
    - Fix: add the groups and leaderboard rows, and write a community-relevant open loop.

18. **Pricing uses the standard SaaS check list.**
    - Where: `/pricing` cards.
    - Problem: check-in-circle bullet lists are the stock SaaS pattern.
    - Fix: plain rows with hairlines (the Hevy and Mobbin restraint).

19. **Large blank stretches at 1440.**
    - Where: home, about 400 px empty between the analytics open loop and "Run too?", and between Trust and the pricing teaser.
    - Fix: tighten to the 160 px section padding, or bring the next section's media up.

20. **The analytics carousel starts off-centre.**
    - Where: home 3.8, 1440.
    - Problem: the first slide is offset right, leaving the left third empty.
    - Fix: centre the first slide or start the track at the content edge.

## Verdict
Fail on the slop lens until P0 1 to 4 are fixed.
- **Already passing:** the chrome, type, copy discipline and science pages are genuinely un-AI.
- **What fails:** the tells are all in the footage. Unrelated screens stand in for features, a geometric fake route plays as a real run, and the Zeno clips open on empty chats that print "AI".
- **Next step:** fix the media, commit the integration, then re-judge on the committed SHA.
