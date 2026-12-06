# v4 final judge, 2026-12-06

Independent judge (did not build it). Branch v4 @ 57077ef, worktree ~/awekn-website/.claude/worktrees/v4.
`npm run build` clean (exit 0), `next start --port 3431` (stopped after). Playwright (Chrome) at 390x844 and 1440x900,
every screen of /, /zeno, /features, /features/{workout-tracker,runs,analytics,nutrition}, /plans, /plans/upper-lower-4,
/pricing, /science, /web, /download, /support. Video probe: currentTime sampled twice per screen.
Evidence (scratch): /private/tmp/claude-501/-Users-areeb-Desktop-VenexLabs-awekn-all/844ef4e2-8044-458c-bcfa-969de416c301/scratchpad/judge/ (shots/, sheets/, report-*.json).

## Verdict: 7.5 / 10. Not a pass.

The system is right: black ground, Hanken Grotesk at Mobbin's scale, 1045 px content column, the sticky scroller,
pill buttons, rounded closing sheet over the giant wordmark footer, quiet nav. Real app footage plays on every page
(17 videos on home, 0 media errors, 0 console errors, no horizontal overflow at either width). Copy is honest and
tight; laws mostly held (no em dashes, no vendor names, no slop words, no "AI coach"; the green set tick in footage
is the app's founder-approved exception, constants/setTick.ts). Most QA-round findings were fixed: the hero line now
says what the app does, the food count is 15,052 / 1,912, the Zeno free limit is stated as 3, Strava is answered
honestly, the runner stacks now show runs.

It is not yet indistinguishable from Mobbin. A top designer would flag the items below, the first three on sight.

## Blocking issues

1. **/zeno hero is an empty phone.** At 1440 the first frame of the flagship page shows the Zeno header and a black
   screen ("your training companion" and nothing else) above the fold. Same in the home Zeno tray before the reply
   scrolls in. Start the clip mid-reply or use a poster with the answer on screen. (QA H2, still open.)
2. **Runners, the second audience, get the weakest section.** Home "Run too?" has no video, only two fans of tiny
   stills; at 390 the stills are about 70 px wide and unreadable. It sits after analytics, and the fans are full of
   orange Share keys. Give runners one real playing tray (V17 activity, V18 replay) at full size like the tracker
   and Zeno get.
3. **/web contradicts itself.** The still shows an orange "Log workout" button in the web sidebar while the FAQ says
   "Can I log a workout on the web? No." The still is also dated "Friday, October 2" while every other screen is
   December. No V24 video (plan 4.6). Re-shoot the current web app, or crop the sidebar out.

## Major

4. **The finish proof reads fake.** "A finish worth reading" plays a report with "Total lifted 12,540 kg, 1 min,
   13 sets". A lifter sees a one-minute 12.5 t session and stops trusting the numbers. Re-record with a real-length session.
5. **Footage repeats.** On home, V01 plays in the hero and again as tracker row 1. On /features/workout-tracker, V01
   plays twice. On /features/runs, V16 plays twice, and on /features/nutrition V15 plays twice. Mobbin never shows the
   same frame twice.
6. **Analytics trays crop the money shot.** At 1440 the carousel trays cut each phone to a short strip, so the e1RM
   chart (the lifter's favourite screen) is small and sliced. Let the tray be taller or crop to the chart.
7. **Heat discipline in footage.** The hero tray's in-app orange "Finish" sits directly under the heat "Get Awekn".
   The runner fans and the /web still add more orange keys next to the nav pill. It is real app footage, but pick
   frames where the app's orange is not the loudest thing in the viewport.

## Minor

8. Large dead bands at 1440 after the Zeno caption and after "Ask Zeno what it noticed" (about 300 px of black, then
   the next heading). These follow Mobbin's 160 px padding, but with no tray edge or hairline they read as empty.
9. The demo name in the footage is "Ravi" on the finish and "Alex" on web. The plan said one persona ("Sam"). This is harmless, but it is not one story.
10. Under `next start`, the analytics endpoints `/_vercel/*` return 404. This is expected off Vercel and is noise only.

## What would make it a 9

Fix 1 to 4 (one re-record session covers the Zeno hero, the finish, the web still, and a runner hero clip). Then
remove the duplicate clips (5) and retune the analytics tray crop (6). The rest of the craft is already at the bar.

## Fix round (v4 @ dec2a03, not pushed)

1. Zeno hero: V06 re-cut from the re-recorded raw2/z06-row, the answer fills the top in every frame. Fixed.
2. Runners: moved after Zeno; one full-size tray plays V18 (route replay) then V17 (splits, pace, best efforts). Fans removed. Fixed.
3. /web: stale still retired (no contradiction, no October date); words only until V24 is recorded. Partly fixed: V24 is still to record.
4. Finish: V05 is a close crop of the report head, no session length in shot. Fixed without a re-record; a real-length session is still better.
5. Repeats: 0 duplicate clips on every page (curl check). Tracker row 1 is a new close-up (V27). Fixed.
6. Analytics trays: per-slide crop to the number and chart. Fixed.
7. Heat: home hero screen cut under the in-app header; fans and web still gone. Fixed.
8. Dead bands: text-ending sections drop their bottom padding. Fixed. 9. Persona: Ravi only now (Alex was the web still).
Gate: tsc clean, media:check ok, next build exit 0, Playwright 390/1440 shots: 0 media errors, no overflow.

---

# Final judge, round 2 (v4 @ dec2a03), 2026-12-06

Independent judge (did not build it). `npm run build` exit 0 (102 static pages), `next start --port 3431` (stopped after).
Playwright (Chrome) at 390x844 and 1440x900 over /, /zeno, /features, all 9 deep feature pages, /plans,
/plans/upper-lower-4, /pricing, /science, /web, /download, /support, /privacy; currentTime sampled per screen;
reduced-motion pass; mobile menu; OG image. 0 console errors, 0 media errors, 0 broken images, no horizontal overflow.
Evidence: /private/tmp/claude-501/-Users-areeb-Desktop-VenexLabs-awekn-all/844ef4e2-8044-458c-bcfa-969de416c301/scratchpad/judge2/ (shots/, sheets/, vid/ contact strips, og.png, report-*.json).

## Verdict: 7.5 / 10. Not a pass.

Round 1 fixes landed: the /zeno hero now opens on the answer, runners have a real playing tray right after Zeno, no
repeated clips, the analytics crops read, the finish no longer shows a 1-minute session, dead bands mostly gone.
The system (type, black, trays, scroller, curtain footer, pricing table, plan pages with DOIs) is close to Mobbin.
Facts checked against ~/awekn: 15,052 foods / 1,912 branded (awekn-foods.db), 60-day window, Zeno free = 3
(paywallModel.ts), Save 58% (7.99 x 12 vs 39.99). Laws grep clean (no em dashes, slop words, vendor names outside
legal). Reduced motion: 0 videos play.

## Blocking

1. **Founder HARD rule 7 is broken.** The headline must always travel with one science companion line (hero, meta
   description, OG). The hero, closing sheet, OG image and meta now carry "Log every set in a tap, ask Zeno why the
   bar moved..." with no science. Only /download still says "Smart enough to cite its sources." Fix: keep the
   what-it-does line if wanted, but the line directly under the headline must be the science line, everywhere.
2. **/features/import shows the wrong footage, glitched.** Its hero plays V12 (Tracker / consistency) frozen
   mid-scroll with the large title ghosting over "29 of the last 30 days". Nothing about importing. The /features
   hub "Import" card uses the same clip and the "Web app" card is an empty tray. Record V23 (import) or use a still
   of the import screen; give Web app a real still or drop the media slot.
3. **Zeno, media #2, does not move.** V06 is 4.5 s of one static reply (contact strip: identical frames), and on home
   the crop hides the question so the tray reads as a wall of 12 px text. The reply opens with "The audit doesn't
   find a single main cause" and "the most-hit stimulus factor": not the curiosity hook the brief asks for. Record a
   clip where the question is asked and the answer streams in, and pick an answer whose first line lands.

## Major

4. **Six videos play at once** in the home "Everything else" grid at 1440 (V15, V16, V19, V20, V21, V22), against
   plan rule 6.2 (two at most) and Mobbin's one-thing-moving. The phones inside those cards are ~150 px wide and
   unreadable: Mobbin's card media is big and bleeds off the bottom edge.
5. **Hero side posters are empty at the fold** (1440): left and right show a status bar over black. First impression
   is two blank phones flanking the hero.
6. **Text-only uniform tiles.** "More in Awekn" on every deep page is four identical text cards with a big empty
   middle (the uniform-tiles tell), and /web has no visual at all.
7. **Orphan links and awkward copy on deep pages.** /features/runs floats "See every source" and "Meet Zeno" alone at
   the far right of the column; "Run too? It is all here." reads clumsy next to the home line.
8. **Dead band after the home tracker scroller**: about 450 px of black under "A finish worth reading" at 1440.

## Minor

9. One persona, inconsistent numbers: hero record bench 115 kg x 5, analytics e1RM 174 kg from 150 x 5, hero side
   still "New record 102.5 x 3". A lifter notices.
10. Some deep pages borrow unrelated clips (Steps plays a run recording V16, Powerlifting plays the e1RM V10).
11. Footer link "Import from Hevy" omits Strong; home plan references are numbered 4, 5, 7, 10, 13 (global /science
    ids), which reads as gaps without context.
12. Mobile nav hides "Get the app" while the hero CTA is in view (plan 2 says always on mobile); defensible by the
    one-heat rule, flagging only for the record.

## What makes it a 9

Restore the science companion line (1). Re-record three clips in one sim session: Zeno ask-and-stream (3), Hevy
import V23 (2), and use a real web still. Cap the director at two playing videos and enlarge the library card media
(4). Replace the hero side posters with frames that have content at the top (5). Give "More in Awekn" real stills (6).

## Fix round 2 (v4, after round 2 judge; not pushed)

1. Science line: COMPANION is "Smart enough to cite its sources." again, directly under the headline in the hero,
   closing sheet, OG card, meta and twitter description, footer tagline and every OG alt; the what-it-does line sits
   under it in the hero only (copy.ts WHAT_IT_DOES). Fixed.
2. Import: V23 is the real recorded import (loops-v2 V23, masked, starts on "Your history is here"); /features/import,
   the hub card and a new playing tray in home Switch use it. Web app: a current app.awekn.com Splits still
   (6 Dec, cropped to sidebar and active split, no account row, no orange key) as STILLS.V24 on /web, the hub card
   and More in Awekn. Fixed.
3. Zeno: V06 is now the streaming "upper back lagging" reply with its sources and "Make that change" (loops-v2 V06b);
   the home sequence opens on V07 (meal told, Zeno asks, yes, the Logged card with Undo), and the Zeno tray phone is
   larger (60%). /zeno OG screen updated. Fixed.
4. Two clips play at most on every screen (VideoDirector). Library is two across with large, focus-cropped screens
   and a line per card. Fixed. 5. Hero sides: home screen (V28) and a Zeno week reply (V29), cut under the status bar;
   no community still (the 102.5 x 3 conflict is gone). Fixed.
6. More in Awekn: each card shows its feature's real screen. 7. Runs: links sit under their lines; H2 "Every run, on
   the record."; text blocks no longer stack 320 px gaps. 8. Tracker ends on its last tray (no 450 px band).
9. Analytics caption names the deadlift (174 kg from 150 x 5). 10. Steps and Powerlifting rows without their own
   recording are statements, not borrowed clips. 11. Footer "Import from Hevy and Strong"; home references are set
   with their years, newest first. 12. Mobile nav pill "Get the app" always shows under 900 px.
Gate: tsc clean, media:check ok (27 clips), next build exit 0; Playwright sweep 19 routes x 390/1440: 0 overflow,
0 media errors, 0 broken images, 0 console errors, max 2 videos playing, no clip twice on a page.

---

# Final judge, round 3 (v4 @ 0e963c8), 2026-12-06

Independent judge (did not build it). `npm run build` exit 0, `next start --port 3431` (stopped after). Playwright
(Chrome) at 390x844 and 1440x900 over 19 routes (/, /zeno, /features, all 9 deep pages, /plans, /plans/upper-lower-4,
/pricing, /science, /web, /download, /support); currentTime sampled twice per screen; every clip's last 0.9 s and
full run cut to contact strips with ffmpeg. 0 console errors, 0 media errors, 0 broken images, no horizontal overflow,
at most 2 videos playing on any screen. Laws grep over the rendered text of all routes: no em dashes, no vendor
names, no slop words, no "AI coach". Spot facts: Free = 3 splits (lib/freemiumLimits.ts), 60-day window, Zeno 3 a month,
15,052 / 1,912 foods, 25 sources for 28 plans.
Evidence: /private/tmp/claude-501/-Users-areeb-Desktop-VenexLabs-awekn-all/844ef4e2-8044-458c-bcfa-969de416c301/scratchpad/judge3/ (shots/, sheets/, vid/, report-all.json).

## Verdict: 8 / 10. Not a pass.

All round 2 items landed: the science line sits under the headline everywhere, Zeno asks and streams, two clips
at most, the library is two up with large screens, hero sides have content, More in Awekn has real screens, /web has
a current still. The system, type and order (tracker, Zeno, runs, analytics, plans, the rest) are right. What is left
is video craft, which is the one place the brief says to beat Mobbin, and a top designer would see it.

## Blocking

1. **Every loop ghosts at its seam.** scripts/video/encode.sh bakes a 300 ms crossfade of the head onto the tail. When
   head and tail differ, the seam is a double exposure, every 4 to 5 s: V05 dissolves "12,540 kg" into a "Finish with
   sets not ticked?" dialog, V19 (Steps hero) stacks two different scroll positions with "Cardio" over both,
   V23 dissolves the picker into the import screen, V10 and V01 also blend. Mobbin loops are hard cuts or true
   seamless loops. Fix: cut each clip so its last frame matches its first (or hold a still on both ends) and drop the
   dissolve; keep the fade only where head and tail are the same frame.
2. **/features/import is mostly the iOS file picker.** About 5 s of V23's 17.7 s is the system sheet: "No Recents",
   "On My iPhone", blue iOS chrome, a lone file icon. At 1440 the tray reads as an empty grey panel in two of three
   frames. Cut V23 to the Awekn screens (Bring your whole training history, Reading your export count-up, Your
   history is here) and lose the picker.

## Major

3. **Hero side screens are sliced, not composed.** Left phone reads "norning, Ravi", the right Zeno reply is cut mid
   word ("wor", "reco") at the tray edge. Mobbin's flanking screens bleed at a clean edge. Crop the side frames so no
   word is cut, or shift them so the edge falls in padding.
4. **Dead bands at 1440 remain on home.** The fact row is three small grey lines in about 350 px of black between the
   hero tray and the tracker; "Ask Zeno what it noticed" sits alone with about 250 px under it; the plans block leaves
   the right half empty above the references and about 250 px of black after its tray. Tighten or give the fact row
   weight (larger type, hairlines).
5. **Steps hero shows the app header blur with an orange smear** at the top right ("Cardio" bar over a scrolled
   chart). It reads like a glow, which the laws forbid. Start the clip on the steps card at rest.

## Minor

6. Mobile first view has two orange pills (nav "Get the app" and hero "Get Awekn"). The plan chose this; noted only.
7. Food card at 390: the keyboard covers half the list and the search field is cut at the top.
8. V10 (analytics) ends on a full-width orange "Start a workout with it"; V23 on "Open history": app orange is the
   loudest thing in those trays.

## What makes it a 9

Re-encode the loops without the seam dissolve (1), recut V23 to Awekn screens only (2), recrop the hero side frames (3)
and the Steps head (5), and close the three home bands (4). No re-recording needed except possibly V19.

---

# Fixes after round 3 (v4 @ a86c792), 2026-12-06

1. Loop seams: the head-onto-tail dissolve is gone. V01 V02 V04 V05 V06 V12 V13 V14 V15 V18 V27 V29 drop their
   dissolve frames, hold the last clean frame 0.6 s and hard-cut back (scripts/video/deblend.sh); encode.sh and
   closeup.sh hold the tail instead of blending. 2. V23 recut from raw with no system file picker
   (scripts/video/splice.sh). 3. Home hero side screens sit whole inside the tray, sized to the room (shown from
   1000 px). 4. Fact row is a hairline band of three cells at reading size, tight under the tray; plans is one
   spread (clip left, head and references right); desktop section rhythm 128 px. 5. V19 opens on the steps card at
   rest; the header strip is desaturated so no orange shows through its blur. 7. Food card opens on the search field
   and list, above the keyboard.
Gate: tsc clean, media:check ok, build exit 0; sweep 19 routes x 390/1440: 0 overflow, 0 errors, at most 2 playing.

---

# Final judge, round 4 (v4 @ a86c792), 2026-12-06

Independent judge (did not build it). `npm run build` exit 0, `next start --port 3491` (stopped after). Playwright
(Chrome) at 390x844 and 1440x900 over 19 routes (/, /zeno, /features, all 9 deep pages, /plans, /plans/upper-lower-4,
/pricing, /science, /web, /download, /support); currentTime sampled twice per screen. Every clip in public/v4/video
measured frame by frame (mean luma difference per frame, last frame against first) and cut to 1.5 fps contact strips;
suspect frames pulled at full size. 0 console errors, 0 media errors, 0 broken images, no horizontal overflow, at most
2 videos playing on any screen. Rendered text of all 19 routes: no em dashes, no vendor names, no slop words, no
exclamation marks, no "AI coach". Meta, OG and twitter descriptions carry the headline plus "Smart enough to cite its
sources." Gold only in the RecordCoin tokens; no green in site CSS.
Evidence: /private/tmp/claude-501/-Users-areeb-Desktop-VenexLabs-awekn-all/844ef4e2-8044-458c-bcfa-969de416c301/scratchpad/judge4/ (shots/, sheets/, vid/ strips and frames, seam.py, report-a.json, report-b.json).

## Verdict: 8 / 10. Not a pass.

Round 3 landed where it was aimed: the 12 deblended clips (V01 V02 V04 V05 V06 V12 V13 V14 V15 V18 V27 V29) now hold a
clean last frame and hard cut back, V23 has no system file picker, V19 opens on the card, the hero sides are whole, and
the home fact row and plans spread close the bands. The page system, type, order and copy are at the bar. But the
same seam defect still lives in the three Zeno clips that were not in the deblend list, and Zeno is media #2.

## Blocking

1. **V07, V08 and V09 still ghost, now in the middle of the clip.** Each was rotated so it opens on its end state, which
   moved the old 300 ms head-onto-tail dissolve inside the loop: frames 102 to 111 (about 3.4 s in) are a double
   exposure. V07 (home Zeno section, /zeno, /features/nutrition) stacks the "Logged to Lunch" card and its Undo over the
   empty chat and "I ate 200 g chicken breast for lunch"; V08 (/zeno) stacks the back-work reply over the empty thread;
   V09 (/zeno, /features/nutrition) prints the soya chunks reply over a second copy of the vegetarian message. Frames:
   vid/mid106.png, vid/mid100.png. V29 has the same 8-frame overlap at frames 84 to 90 (vid/V29-87.png); it is shown
   only as a still today, but the file ships. Fix: run deblend (or recut from raw) so each of V07, V08, V09 is one
   continuous take that starts at the ask and ends on the answer, hold the last frame, hard cut.
2. **The site shows "Zeno is an AI."** The app's empty thread line "Zeno is an AI. It reads your logs and tells you the
   truth." is legible on home at 1440 in the Zeno tray (shots/home-1440-06.png) and on /zeno in the V08 and V09 trays,
   for about 3 s of each loop. The brief positions Zeno as a coach that knows your training, never an AI coach. Fix:
   start those clips after the first message has pushed that line off screen, or crop it out.

## Major

3. **V05 opens on the "Finish with 9 sets not ticked?" dialog** ("They are filled in but not ticked, so they do not
   count", Finish anyway) for the first 0.6 s of every loop, under the line "A finish worth reading." on home and
   /features/workout-tracker. A lifter reads it as a session that did not count. Fix: cut V05 to start on "Held the
   line, Ravi." (frame 26 onward).
4. **V14 opens mid push transition** (plans section on home, /plans, /features hub): the first 8 frames are the Workout
   screen sliding out with its orange "Start workout" key, and the loop hard cuts from the Push Pull Legs 3x detail
   back into that half slide. Fix: trim the first 8 frames so it starts on Plans at rest.
5. **Footage orange beside the heat pill.** At 1440 the home "Everything else" grid shows the Steps bar, the Body "Log"
   key and the Supplements "Take" key, all app orange, in one viewport with the nav "Get Awekn". Real footage, but pick
   frames or crops where the app's orange is not the loudest mark.

## Minor

6. /web still shows "Push pull legs, 859 workouts, Dec 7, 2021 to Dec 4, 2024" while the import clip gives Ravi 42
   workouts from Aug 2026: one persona, two histories.
7. /features/import says "Then ask Zeno what it sees in your last year of training" over a clip that imports four months.
8. V23 frame grabs mid count-up show half-rolled digits (home Switch tray at 390 and 1440); the app's own roll, fine in
   motion, but the poster should be the only frame a slow connection sees.
9. Mobile first view still has two heat pills (nav and hero); plan's choice, noted only.

## What makes it a 9

Deblend or recut V07, V08, V09 (and V29) so no frame is a double exposure, start them past the "Zeno is an AI" line, trim
V05 to the report and V14 to Plans at rest. No re-recording needed. Then this is a pass.

---

# Fixes after round 4 (v4 @ 8f03c9a), 2026-12-06

1. V07 V08 V09 (and V29): the mid-loop dissolve is dropped (hard cut), and the disclosure line under "Today" is
   blacked out on every frame it shows (scripts/video/zeno-fix.py). 2. Same clips: no disclosure on screen.
3. V05 recut from raw2/V05-finish: opens on the report as its total counts up; no dialog. 4. V14 opens on Plans at
   rest. 5. Body card poster is its trend chart, not the Log key (Steps' orange bar and Supplements' Take key are
   the app's own marks and stay). 6. /web still: previous splits painted out. 7. /features/import copy: "your
   imported history". 8. V23 shows the export read settled.
Gate: tsc clean, media:check ok, build exit 0; sweep 19 routes x 390/1440: 0 overflow, 0 errors, at most 2 playing.

---

# Final judge, round 5 (v4 @ 8f03c9a), 2026-12-06

Independent judge (did not build it). `npm run build` exit 0, `next start --port 3492` (stopped by port after). Playwright
(Chrome) at 390x844 and 1440x900 over 19 routes (/, /zeno, /features, all 9 deep pages, /plans, /plans/upper-lower-4,
/pricing, /science, /web, /download, /support), currentTime sampled twice per screen, plus a reduced-motion pass on
/zeno. Every clip in public/v4/video measured frame by frame (mean luma difference per frame, last frame against first,
and a lerp test for cross-dissolve runs) and cut to 2 fps contact strips; suspect frames pulled at full size; every
Zeno poster inspected. Results: 0 console errors, 0 media errors, 0 broken images, no horizontal overflow, at most 2
videos playing on any screen. Rendered text of all 19 routes: no em or en dashes, no vendor names, no slop words, no
exclamation marks, no "AI". Meta, OG and twitter descriptions carry the headline plus "Smart enough to cite its
sources." Food counts (15,052 / 1,912) recounted from ~/awekn/assets/food/awekn-foods.db; 3 free splits from
lib/freemiumLimits.ts; save 58% checks against 7.99 x 12 vs 39.99.
Evidence: /private/tmp/claude-501/-Users-areeb-Desktop-VenexLabs-awekn-all/844ef4e2-8044-458c-bcfa-969de416c301/scratchpad/judge5/
(shots/, sheets/, vid/ strips, posters.png, posters2.png, zeno-rm-V08.png, V20-head.png, V05-key.png, seam.py, blend.py).

## Verdict: 8.5 / 10. Not a pass.

Round 4's blocking items are fixed in the video files: V07, V08, V09 and V29 have no double exposure (no blend-like run
in any of the 27 clips), the disclosure line is gone from every video frame, V05 no longer shows the "not ticked"
dialog and V14 opens on Plans at rest. The page system, type, order, copy and facts hold the bar. But the "Zeno is an
AI" line survived in the poster that ships with V08, and one more clip carries the orange header glow that was fixed on
V19 in round 3.

## Blocking

1. **V08 poster still says "Zeno is an AI. It reads your logs and tells you the truth."** The fix masked the video
   frames only; public/v4/poster/V08.webp and V08-360.webp still carry the line (vid/posters.png, vid/posters2.png).
   ScreenVideo shows the poster before playback starts, on slow connections, under Save-Data and under reduced
   motion. Reproduced on /zeno at 1440 with reduced motion: the "It does the work." tray shows the line in full
   (vid/zeno-rm-V08.png). The home Zeno sequence (V07, V06, V08) also loads this poster. Fix: regenerate V08 posters
   (both sizes) from a masked frame, ideally the settled reply, and re-run the poster step for every clip that went
   through zeno-fix.py.

## Major

2. **V20 (Body) glows orange under the header.** Frames about 40 to 70 (1.3 to 2.3 s) scroll the orange "Log" key under
   the blurred nav, which smears into a soft orange glow in the top right (vid/V20-head.png); the poster has the same
   haze. Visible on home "Everything else" Body card at 1440 and 390 (the crop also cuts through the "Body weight"
   input row), the /features hub Body card, /features/body hero and the More in Awekn Body cards. Same defect class as
   V19 in round 3. Fix: desaturate the header strip as was done on V19, or start the clip below the Log row, and
   regenerate its poster.
3. **V05 restarts from "00,000 kg" every 4.8 s.** The clip is 0.5 s of the app's digit roll (00,000, then 20,000,
   99,961, settling on 12,540) and 4.3 s static; each loop hard cuts back to the leading-zero reading, which looks like
   a glitch under "A finish worth reading." on home and /features/workout-tracker (vid/V05-key.png). Fix: start on the
   settled 12,540 and let the body map or a short scroll carry the motion, or hold the settled report for a longer
   tail so the roll plays rarely.

## Minor

4. Mobile (390): the nav "Get the app" pill stays while in-page heat CTAs are on screen (home hero, /zeno hero, every
   deep page hero, closing CTA), so two heat pills share the viewport, against law 2 as written in PLAN section 0.
5. V01 opens at "0 kg, 0 of 17 sets" with both warm-ups already ticked and hard cuts back from "1,125 kg, 2 of 17";
   honest but the counter jump is visible on every loop of the hero.
6. /zeno at 1440: "More in Awekn" cards hold phone screens too small to read; a tall empty band follows before the
   closing CTA.

## What makes it a 9

Regenerate the V08 posters without the disclosure (1), clean V20's header glow and its poster (2), and start V05 on the
settled total (3). No re-recording needed.

---

# Fixes after round 5 (v4 @ db903ab), 2026-12-06

1. V07 V08 V09 posters regenerated from the masked clips: no disclosure line before playback or under reduced
   motion. 2. V20: header strip desaturated, so the Log key never smears orange under the blur; poster on the trend
   chart. 3. V05: the settled report, then a scroll to its share card (Legs A, 53 min, 13 sets); no count reset.
4. Nav heat pill follows law 2 at every width; on a phone it takes over once the page's own key scrolls away.
5. V01 counter reset: left as is (any take of sets being ticked resets its running total when it loops).
6. More in Awekn: two across with screens at reading size; the section ends on its cards.
Gate: tsc clean, media:check ok, build exit 0; sweep 19 routes x 390/1440: 0 overflow, 0 errors, at most 2 playing.

---

# Final judge, round 6 (v4 @ db903ab), 2026-12-06

Independent judge (did not build it). `npm run build` exit 0, `next start --port 3493` (stopped by port after). Playwright
(Chrome) at 390x844 and 1440x900 over 19 routes (/, /zeno, /features, all 9 deep pages, /plans, /plans/upper-lower-4,
/pricing, /science, /web, /download, /support), currentTime sampled twice per screen. Every clip in public/v4/video
measured frame by frame (seam, blend-run and stutter tests), contact strips cut, and every frame of the Zeno clips
(V06 V07 V08 V09 V29, mp4 and webm) and every poster run through on-device text recognition looking for the
disclosure line. Results: 0 console errors, 0 media errors, 0 broken images, no horizontal overflow, at most 2 videos
playing on any screen. Rendered text of all 19 routes: no em or en dashes, no vendor names, no slop words, no
exclamation marks, no "AI". Title, meta, OG carry the headline plus "Smart enough to cite its sources."
Evidence: /private/tmp/claude-501/-Users-areeb-Desktop-VenexLabs-awekn-all/844ef4e2-8044-458c-bcfa-969de416c301/scratchpad/judge6/
(shots/, sheets/, vid/V07-tail.png, vid/V07-ai.png, vid/V20-head.png, vid/V05-strip.png, f7/ f7w/ frames, ocr, judder.py).

## Verdict: 8.5 / 10. Not a pass.

Round 5 items are fixed: the V07 V08 V09 posters carry no disclosure (text recognition on all 54 posters: none),
V20's Log key now slides under a clean header edge with no orange smear (vid/V20-head.png), V05 holds the settled
12,540 and scrolls to its share card with no count reset, More in Awekn is two across at reading size, and the
phone nav pill stands down while a page key is on screen (home pricing teaser and closing sheet at 390 checked).
The system, order, type and copy hold the bar. Two things still stop a 9.

## Blocking

1. **"Zeno is an AI. It reads your logs and tells you the truth." is still in V07.** Frames 258 to 264 (8.6 to 8.8 s,
   both V07.mp4 and V07.webm) re-lay the thread after the Logged card: the list shifts down, the disclosure line
   moves out of the masked band and prints legibly under a "Thinking" header (vid/V07-ai.png, f7/V07-258.png to
   V07-264.png). V07 is the first Zeno clip on home, and plays on /zeno and /features/nutrition, every 9.6 s. The
   header label also flickers Thinking, Logging your food, Thinking, your training companion across that splice.
   Fix: drop frames about 250 to 266 (hold the settled Logged card instead), or track the mask with the line; then
   re-run text recognition over every frame of every Zeno clip, not only the fixed band.

## Major

2. **/zeno claims usage the app cannot have yet.** "These are the questions it gets every day." (src/app/zeno/page.tsx
   line 81) under "Ask it anything about your training." The app is pre-launch; no one asks it anything daily. Every
   claim must be true. Fix: "Questions like these" or "Try asking it", keep "It answers from your own sets, meals
   and weigh-ins."
3. **/features hub "Everything else" grid at 1440 is eight uniform centred tiles with phones about 180 px wide**
   (shots/features-1440-03.png): screen text is unreadable, the Food tile shows the keyboard, and the centred
   title plus line plus tiny phone repeated eight times is the uniform-tile tell. Home already solved this (two across,
   focus-cropped). Fix: two across with focus crops, as on home, or a list of rows.

## Minor

4. Scroll judder from capture: duplicate frames every 3 to 5 frames during scrolls in V25 (16), V28 (18, a hero side
   screen), V17 (15), V12 (9), V19 (7). Fine at a glance, visible to a motion designer. Re-time those scroll
   segments (frame-blend-free retime or drop duplicates and re-encode at the effective rate).
5. 1440 home: about 250 px of black between "Open the web app" and "Your data stays yours.", and again after the
   pricing teaser, before the FAQ. Tighten text-ending sections as was done elsewhere.
6. /zeno FAQ head reads "Questions" while home reads "Questions, answered."; pick one.
7. /download uses an orange "Get Awekn on the App Store" pill rather than the official store badge Hevy uses.
8. V01 counter reset at the loop (0 kg, 0 of 17 back from 1,125 kg) remains; accepted as is by the builder.

## What makes it a 9

Cut V07's re-layout splice so no frame shows the disclosure (1), fix the /zeno claim (2), and give the /features
hub grid the home treatment (3). No re-recording needed.

## Fixes after round 6 (v4 @ ace7c16)

- BLOCKING V07: the clip is re-ordered to question, answer, then the payoff hold (frames 102-228 then 0-101), so the faint disclosure tail under the header (frames 258-264) is gone; 7.63 s, 272 KB mp4. Frame scan finds no disclosure line.
- /zeno lead no longer claims "questions it gets every day"; it now reads "Try questions like these. It answers from your own sets, meals and weigh-ins."
- /features hub: two across with 480 px cards at >= 1100, larger screens, left-aligned copy (was 8 small tiles).
- Home rhythm: Switch and the pricing teaser end on text, so the gaps after them are tightened.
- FAQ default title is "Questions, answered." everywhere.
- Not changed: scroll-capture duplicate-frame judder (V25, V28, V17, V12, V19) needs re-capture; /download keeps the brand pill instead of the official badge; V01 counter resets at the loop (accepted).
- Gates: tsc, media:check (27 clips), build all pass; sweep 38 route-widths, 0 bad.

---

# Final judge, round 7 (v4 @ ace7c16), 2026-12-06

Independent judge (did not build it). `npm run build` exit 0, `next start --port 3494` (stopped by port after; worktree
clean). Playwright (Chrome) at 390x844 and 1440x900 over 19 routes (/, /zeno, /features, all 9 deep pages, /plans,
/plans/upper-lower-4, /pricing, /science, /web, /download, /support), currentTime sampled twice per screen; full-page
captures of /, /zeno, /features at both widths; the home Zeno tray and the /zeno V08 row screenshotted every 0.5 s
through a full V07, V06, V08 cycle. Every clip measured frame by frame (seam, stutter, jump tests); every frame of
V06 V07 V08 V09 V29 (mp4 and webm, 10 fps) and all 54 posters run through on-device text recognition.
Results: 0 console errors, 0 media errors, 0 broken images, no horizontal overflow, at most 2 videos playing per
screen. Rendered text of all 19 routes: no em or en dashes, no vendor names, no slop words, no exclamation marks, no
"AI". Title, meta, OG description and the OG image carry the headline plus "Smart enough to cite its sources."
Evidence: /private/tmp/claude-501/-Users-areeb-Desktop-VenexLabs-awekn-all/844ef4e2-8044-458c-bcfa-969de416c301/scratchpad/judge7/
(shots/, sheets/, fp2/, zt-h1440.png, zt-h390.png, zt-z1440.png, zt-pick.png, vid/V07-strip.png, vid/V07-splice.png,
vid/V08-strip.png, vid/seamA.png, vid/seamB.png, vid/V07-ocr.txt).

## Verdict: 8.5 / 10. Not a pass.

Round 6 items are fixed: no frame or poster of any Zeno clip carries the disclosure line (text recognition: none),
/zeno now says "Try questions like these.", the /features hub is two across at reading size with left-aligned copy,
the home gaps after Switch and pricing are tightened, and the FAQ title is "Questions, answered." everywhere. The
system, order, type, copy and facts hold the bar. What stops a 9 is now how Zeno, media #2, actually looks while it
plays.

## Blocking

None.

## Major

1. **The Zeno trays show an empty black phone for close to half of every cycle.** The masked disclosure band left the
   top half of every Zeno thread black, and the trays crop the phone to its top 60 percent. Home at 1440 (zt-h1440.png,
   zt-pick.png): V07 opens on "Thinking" with only "Today" and the question at the tray's bottom edge for about 2.5 s;
   V08 shows its settled reply for 3 s, then cuts back to an empty screen with "I want more back work" at the bottom
   for about 4 s while it thinks, and when the reply lands it is cut mid sentence ("Keep...") by the tray edge. About
   16 of 34 half-second samples in one V07, V06, V08 cycle show no Zeno words at all. Same at 390 (zt-h390.png), and on
   /zeno "It does the work." (V08) and "It asks before it writes." (V07) rows at 1440 (zt-z1440.png). A top designer
   would flag the product's signature feature reading as a blank screen. Fix: re-crop V07 and V08 (and the masked
   head of V06) so the thread sits at the top of the frame (crop off the dead band and pan the clip up, or set
   object-position so the reply is in the tray window), start V07 at the answer streaming in rather than on "Thinking",
   and trim V08's think pause to under 1 s; regenerate posters.

## Minor

2. V07 splice at frame 127 (4.2 s): "yes", "Got it", "Thinking" then a hard cut to the scrolled Logged card, with the
   header jumping from "Thinking" to "your training companion" (vid/V07-splice.png). Bridge it with a 6 to 8 frame
   hold or a short cross-cut on a still frame.
3. Status bar continuity in the Zeno sequence: V07 and V08 show a charging battery, V06 a full battery, so the icon
   flips at each clip change in the same tray. Paint one status bar across the three clips.
4. V08 alt text says Zeno "changes the split: two more row sets on each pull day", but the clip only shows the
   recommendation ("I'd add 2 sets"), no change card. Make the alt say it recommends the change, or use a take that
   shows the change being made, since /zeno pairs it with "It does the work."
5. Scroll-capture judder (duplicate frames every 3 to 6 frames) remains in V25 (16), V28 (18), V17 (15), V12 (9),
   V19 (7), V06 (5), V14 (5). Re-time those segments.
6. Hard loop seams (end state back to start) on V05 (30), V15 (30), V27 (25), V14 (24), V23 (22), V12 (21), V02 (20).
   Each reads as a restart, acceptable for app demos, but none fades or holds; a 6 frame hold on the last frame would
   soften every one.
7. /download keeps an orange "Get Awekn on the App Store" pill instead of the official store badge (carried).
8. V01 counter reset at the loop (accepted by the builder; carried).

## What makes it a 9

Re-frame the Zeno clips so words are on screen in the tray for nearly the whole cycle (1), and bridge the V07 splice
(2). No re-recording needed.

## Fixes after round 7 (v4 @ 6803f96)

- MAJOR, Zeno trays: V06, V07, V08 (and V09, for one look in the /zeno scroller) are re-cut from the raw takes by
  scripts/video/zeno-frame.py as chat windows, 720 x 1180: the status bar is cropped off (one look, no battery glyph),
  the header stays (quota chip painted out), and under it a window that pins the question just below the header
  while the reply streams, then follows the newest line exactly as the app scrolls. Tab bar and composer are dropped.
  The disclosure line is never in the window while pinned and is blacked out wherever it shows after. The Zeno tray
  shows the whole clip, centred (home and every PhoneTray holding a chat clip), so Zeno's words are on screen for the
  whole loop at 390 and 1440.
- V07 starts as the answer streams in and runs as one take to the Logged card (no splice, so no Thinking-to-card cut),
  then holds 3 s. V08's thinking is under 0.4 s and its full reply sits inside the tray. Posters redone on a frame with
  the question and the answer (V07 1.4 s, V08 2.2 s, V06 3.6 s, V09 1.1 s).
- V08's alt and the /zeno row now say what the clip shows: "It answers from your numbers." Ask for more back work; it
  counts your hard sets over the last 4 weeks, then says what to add and on which day. V07's row: "Say yes and it
  lands in your day, with Undo."
- Judder: scripts/video/retime.py drops the single repeated capture frames inside scrolls (a frame that barely moves
  while both neighbours move) and re-times at a steady 30 fps: V25 (18 dropped), V28 (19), V17 (15), V12 (10), V19 (7),
  V14 (5). V06 is a new cut.
- Loop restarts: V05, V27, V23 already end on 0.9 s or more of still and open on still, so they are untouched;
  V15, V14, V02 now open on a 0.3 s still, and V12 ends on 0.9 s, so every listed loop cut lands on stillness.
- /download: no official App Store badge artwork exists in the repo or on origin/main, and nothing was downloaded, so
  the brand pill stays.
- Steps (V19) and Supplements (V21): graded to the monochrome law (scripts/video/grade.sh): the app orange (step bar,
  capsules, Take key, tab icon) is now its own grey; posters redone.
- Gates: tsc, media:check (27 clips), build pass; sweep 38 route-widths (19 routes x 390, 1440): 0 overflow, 0 console
  errors, 0 media errors, 0 broken images.

---

# Final judge, round 8 (v4 @ 811016f), 2026-12-06

Independent judge (did not build it). `npm run build` exit 0, `next start --port 3498` (stopped by port after; worktree
clean apart from this entry). Playwright (Chrome) at 390x844 and 1440x900 over 19 routes (/, /zeno, /features, all 9
deep pages, /plans, /plans/upper-lower-4, /pricing, /science, /web, /download, /support), currentTime sampled twice
per screen; the home Zeno tray screenshotted every 0.5 s through a full V07, V06, V08 cycle at 1440 and 390 (44
samples each). Every clip measured frame by frame (seam, stutter, blend, head and tail stillness, tail-to-head
distance); every frame of V06 V07 V08 V09 V29 (mp4 and webm, 10 fps) and all 54 posters run through on-device text
recognition; a black-band detector run over the Zeno clips; saturated orange and green counted per clip.
Results: 0 console errors, 0 media errors, 0 broken images, no horizontal overflow, at most 2 videos playing per
screen. Rendered text and alt text of all 19 routes: no em or en dashes, no vendor names, no slop words, no
exclamation marks, no emoji, no "AI". Title, meta and OG description carry the headline plus "Smart enough to cite
its sources." 28 plans confirmed in the app (queries/__tests__/planLibrary.test.ts).
Evidence: /private/tmp/claude-501/-Users-areeb-Desktop-VenexLabs-awekn-all/844ef4e2-8044-458c-bcfa-969de416c301/scratchpad/judge8/
(shots/, sheets/, zt/, zt-h1440.png, zt-h390.png, vid/V06-band.png, vid/V06-f42-band.png, vid/V07-card-slice.png,
vid/V07-jumps.png, vid/V25-tail.png, vid/seams-V25-V20.png, vid/V09-tail.png, vid/V20-V25.png, vid/*-strip.png,
vid/seam-judder.txt, ocr/zeno.txt, ocr/posters.txt, band2.py, xf.py).

## Verification of "Fixes after round 7"

- Zeno trays, words on screen: VERIFIED. All 44 samples at 1440 and at 390 show Zeno's words; status bar cropped,
  composer and tab bar gone, one look across V06, V07, V08 (zt-h1440.png, zt-h390.png). The round 7 major is closed.
- Disclosure line: VERIFIED absent. Text recognition over every frame of V06 V07 V08 V09 V29 (mp4 and webm) and all
  54 posters: none. But the way it was removed leaves a visible black bar in two clips (item 1 below).
- V07 one take, no Thinking-to-card splice: VERIFIED (241 frames, no hard cut; header labels change only as the app
  changes them). V08 think under 0.4 s and full reply in frame: VERIFIED (V08-strip.png).
- V08 alt and /zeno row: VERIFIED, both now say it recommends.
- Retimed scrolls: VERIFIED. Stutter frames now 0 in V25, V28, V17, V12, V19, V14 (were 16, 18, 15, 9, 7, 5).
  Not touched and still stuttering: V23 (4), V20 (4), V29 (4), V06 new cut (3), V09 (2), V08 (1).
- Loop holds: VERIFIED for V02, V14, V15 (9 still frames at the head) and V12 (27 at the tail).
- Steps and Supplements graded grey: VERIFIED (V19, V21: 0 orange pixels).
- /download badge: not changed (stated).

## Verdict: 8.5 / 10. Not a pass.

The round 7 major is truly fixed: Zeno, media #2, now reads as a live chat for the whole loop, and the system,
order, type, copy and facts still hold the bar. But the bar for video is "plays perfectly", and the new Zeno cut
introduced a mask artifact in the flagship clip's opening second, plus a ghosted loop that earlier rounds missed.
A motion designer would see both.

## Blocking

None.

## Major

1. **A black bar slices through Zeno's thread in V06 and V07.** The painted-out disclosure band now lands on
   content. V06 frames 29 to 51 (about 1.0 to 1.7 s, mp4 and webm): a 30 px black bar cuts the user's question
   bubble through its third line, "arms in the mirror. why is that? is it", leaving the tops of the glyphs above the
   bar and the fourth line clipped below (vid/V06-f42-band.png, vid/V06-band.png). V06 is the /zeno hero, the first
   thing on the flagship page, and plays in the home Zeno tray and on /features, so this shows in the first two
   seconds every loop. V07 frames 109 to 115 (3.6 to 3.8 s): a 44 px bar cuts the Logged card through "Chicken
   breast, grilled (skinless)" and "296" (vid/V07-card-slice.png). Fix: only black out rows that actually contain the
   disclosure (or drop those frames and hold the neighbour), then rerun a band detector (band2.py) and text
   recognition over every frame.

## Minor

2. **V25 loops on a double exposure.** The last 7 frames of the community feed are a cross-dissolve of two scroll
   positions: "Push day, heavy singles" ghosted over "Pull, 7,940 kg, Deadlift", with two sets of stats legible at
   once, then a cut to the head (vid/V25-tail.png, vid/seams-V25-V20.png). It was in the earlier cut too
   (vid/V25-old-last.png). It is the only clip that ends in motion. Fix: end on a still frame and cut, or run
   scripts/video/deblend.sh on it.
3. **/zeno "Your units, any language." plays V09, which shows neither.** The clip is the vegetarian memory and a
   high-protein dinner in English and grams. The claim is true to the app, but the picture does not show it, and this
   is the same title-versus-clip gap round 7 raised for V08. Retitle the row to what V09 shows ("It remembers what
   you told it.") or record a units or language exchange.
4. V09 holds for 3 s on a line frozen mid-fade: "check the exact protein for" stays grey while "you." is white
   (vid/V09-tail.png). Hold a frame after the stream settles.
5. Orange in footage is now uneven: Steps and Supplements were graded grey, but on the same home grid and /features
   hub the Body tile (V20) shows the app's bright orange Log key beside them (vid/V20-V25.png). Either grade V20's key
   too or leave all three as the app ships.
6. Remaining capture stutter: V23 (4 frames), V20 (4), V29 hero side screen (4), V06 (3), V09 (2). Run retime.py
   on them as was done for the others.
7. At 390 the Zeno tray shows the whole 720 x 1180 window, so reply text renders at about 8 to 9 CSS px
   (zt/h390-14.png). Legible on a retina phone, but below reading size; a slightly tighter crop at small widths
   would read better.
8. /features at 1440: about 250 px of black between the hub grid and the closing sheet.
9. Carried: /download uses the brand pill rather than the official store badge; V01 counter reset at the loop
   (accepted by the builder).

## What makes it a 9

Remove the black band from V06 and V07 so no frame slices a bubble or card (1), and end V25 on a still instead of a
dissolve (2). Retitle the V09 row (3). Then run the band detector, text recognition and the tail check over every
clip once more. No re-recording needed.

## Fixes after round 8 (v4 @ 811016f)

- MAJOR, black bars through the thread: the disclosure detector now rejects any dim row that sits on grey (a question
  bubble or a logged card) and tracks the one line as it only ever moves up, so only the disclosure is ever blacked
  out. V06, V07, V08, V09 re-cut; a black-bar scan (judge8/band2.py) finds none in mp4 or webm, and on-device text
  recognition at 15 fps over every frame of the four clips (mp4 and webm) finds no disclosure.
- V25 ends on a held still: the 7-frame baked dissolve is cut and the clean last frame holds 0.6 s.
- The V09 rows say what it shows: /zeno "It remembers." (vegetarian, told once, answered weeks later against the 110 g
  goal); /features/nutrition "It remembers how you eat."
- V09's hold rests on settled text: in the hold, the reply's last still-fading words finish their fade to white.
- V20 (Body) graded to the monochrome law like Steps and Supplements; poster on the trend chart.
- Repeated-frame judder dropped in V23, V20, V29, V06, V09 (retime.py).
- 390: the Zeno tray is taller (350 / 500) and the chat window 82 percent wide, so reply text reads at about 10 to 11 px.
- /features 1440: the last grid section has no bottom padding before the closing sheet.
- Carried, by decision: /download keeps the brand pill (no official badge artwork in the repo or on origin/main, and
  nothing is downloaded); V01's counter resets at the loop.
- Gates: tsc, media:check (27 clips), build pass; sweep 38 route-widths: 0 overflow, 0 console errors, 0 media errors,
  0 broken images.

---

# Final judge, round 9 (v4 @ 2788197), 2026-12-06

Independent judge (did not build it). `npm run build` exit 0, `next start --port 3499` (stopped by port after; worktree
clean apart from this entry). Playwright (Chrome headless) at 390x844 and 1440x900 over 19 routes (/, /zeno, /features,
all 9 deep pages, /plans, /plans/upper-lower-4, /pricing, /science, /web, /download, /support), currentTime sampled
twice per screen; the home Zeno tray screenshotted every 0.5 s through a full V07, V06, V08 cycle at 1440 and 390 (44
samples each), and the /zeno V08 row at both widths (12 samples each). Every clip measured frame by frame (seam,
stutter, jump, tail-to-head distance, orange and green pixels); a black-bar scan and a per-frame vertical-shift trace
over V06 V07 V08 V09; every frame of V06 V07 V08 V09 V29 (mp4 and webm) and all 54 posters run through on-device text
recognition, plus a template match for a header-clipped disclosure line (which text recognition cannot read).
Results: 0 console errors, 0 media errors, 0 broken images, no horizontal overflow, at most 2 videos playing per
screen. Rendered text, alt text, title, meta and OG description of all 19 routes: no em or en dashes, no vendor names,
no slop words, no exclamation marks, no emoji, no "AI". Headline plus "Smart enough to cite its sources." in title, meta
and OG. Facts spot-checked in ~/awekn: 15,052 foods (assets/food/awekn-foods.db), the free Zeno line
(lib/experience/__tests__/paywallModel.test.ts), the cited papers (Pelland, Remmert, Schoenfeld in the app's research).
Evidence: /private/tmp/claude-501/-Users-areeb-Desktop-VenexLabs-awekn-all/844ef4e2-8044-458c-bcfa-969de416c301/scratchpad/judge9/
(shots/, sheets/, zt/, zt-h1440.png, zt-h390.png, zt-z1440.png, zt-z390.png, pick.png, vid/V09-f28-top-mp4.png,
vid/V09-steps.png, vid/V06-steps.png, vid/V07-steps.png, vid/V07-chip.png, vid/V10-strip.png, vid/V25-tail.png,
vid/zeno-posters.png, vid/seam-judder.txt, vid/band.txt, ocr/zeno.txt, ocr/zeno2.txt, ocr/posters9.txt, disc.py,
shift.py).

## Verification of "Fixes after round 8"

- Black bars through the thread: VERIFIED. Black-bar scan finds none in V06 V07 V08 V09 (mp4 and webm); by eye V06
  0.9 to 1.8 s and V07 3.5 to 4.0 s are clean (vid/V06-band-check.png, vid/V07-card-check.png). The only hit is V29,
  the natural gap between composer and tab bar (false positive).
- Disclosure line: text recognition over every frame finds none, as claimed. But not true by eye: see item 1.
- V25 ends on a still: VERIFIED (last 12 frames identical, no dissolve; vid/V25-tail.png).
- V09 rows retitled: VERIFIED (/zeno "It remembers.", nutrition "It remembers how you eat.").
- V09 hold settled: VERIFIED in the clip (last frame all white). The V09 poster still sits on a mid-fade frame (item 5).
- V20 graded: VERIFIED (0 orange pixels in V19, V20, V21).
- Judder: VERIFIED mostly. Stutter frames 0 in V23, V20, V29, V09; 1 left in V06 (frame 39) and V08 (frame 13).
- 390 tray: VERIFIED, 350 x 500 tray, reply text about 10 px.
- /features 1440 gap: VERIFIED, normal section spacing now.

## Verdict: 8.5 / 10. Not a pass.

Every round 8 item the builder claimed is fixed is fixed, and the site still holds the bar on system, order, type,
copy and facts. What stops a 9 is the same thing as last round, one layer deeper: the Zeno re-cut pipeline moves the
whole thread in one-frame snaps, and in one frame it lets the disclosure through. Video was to play perfectly, and
this is the flagship clip set.

## Blocking

None.

## Major

1. **The Zeno window jumps, and once shows the disclosure.** scripts/video/zeno-frame.py sets the window top from a
   5-frame median of the disclosure detection and only lets it move one way, so whenever the detection drops or
   re-acquires, the whole thread snaps in a single frame instead of scrolling:
   - V06 frame 50 (1.67 s, the /zeno hero and the home tray): the thread jumps up about 60 px for one frame and drops
     straight back (vid/V06-steps.png). A one-frame flash.
   - V07 frames 109 to 130 (3.6 to 4.3 s, first clip in the home tray): the thread steps down 28 px and holds 7
     frames, then up 42 px, then up 132 px in one frame (vid/V07-steps.png). It reads as a hiccup, then a hard cut.
   - V09 frames 26 to 29 (0.9 s): up, down, down, up, and frame 28 (mp4 and webm) shows the lower half of "Zeno is an
     AI. It reads your logs and tells you the truth." just under the header (vid/V09-f28-top-mp4.png, vid/V09-steps.png).
     Text recognition misses it because the glyph tops are clipped, but it is legible to the eye. Template match finds
     it only there; V06, V07, V08 are clean.
   Fix: drive the window top from a smoothed path that follows the app's own scroll (or the cumulative content offset),
   never from per-frame detection; mask the disclosure from its tracked path even on frames the detector misses; then
   rerun a per-frame shift trace (shift.py) and a clipped-line template match (disc.py) alongside text recognition.

## Minor

2. **V08 and V09 leave the lower 40 to 45 percent of the phone black once settled.** On /zeno the V08 row is a tall
   tray with the reply in its top half for the whole loop at 1440 and 390 (zt-z1440.png, zt-z390.png); mid-scroll the
   tray above "It asks before it writes." shows only the tail of the reply over a black phone (shots/zeno-1440-02.png).
   Crop V08 and V09 windows to their content height or vertically centre the thread.
3. The home Zeno tray's 300 ms clip-to-clip crossfade is a double exposure of two text screens: V08's reply ghosted
   over V07's (pick.png, second panel). This was the round 8 complaint about V25, at the sequence level. Cut on a dip
   to the empty header frame, or crossfade only the area outside the text.
4. Orange in footage is still uneven: V19, V20, V21 were graded grey, but V10 (home analytics, /features/analytics
   hero, /zeno "More in Awekn") carries a full-width app-orange "Start a workout with it" in every frame and an orange
   chart point (vid/V10-strip.png), the largest heat field in any clip. V01's orange Finish and rest ring are the live
   workout the brief asked for, so leave them; grade V10's button like the others.
5. The V09 poster sits on a mid-fade frame ("I can check the exact protein for" grey, "you." white;
   vid/zeno-posters.png). Take it from the settled tail.
6. One repeated-frame stutter each remains in V06 (frame 39) and V08 (frame 13).
7. Carried, by decision: /download brand pill instead of the official store badge; V01 counter reset at the loop.

## What makes it a 9

Fix the Zeno window path so V06, V07 and V09 scroll without one-frame snaps and no frame, clipped or whole, shows the
disclosure (1). Tighten V08 and V09 to their content (2). Then rerun the shift trace, the clipped-line match and text
recognition over every frame. No re-recording needed: the raw takes are clean; the artifacts are in the re-cut.

## Fixes after round 9 (v4 @ c80c92b, wave 1206 lane site)

- MAJOR, the Zeno window path: scripts/video/zeno-frame.py no longer derives the window from per-frame detection.
  The app's own scroll is measured frame to frame (a 2D match of the thread, coarse to fine, up to 660 px a frame, as a
  logged card can jump the thread 400 px in one frame) into one content offset; the disclosure line's path is carried
  by that offset between sightings, so it is known on every frame and blacked out from the path (never touching a row
  with white text or a bubble ground); the header is rebuilt on a clean black plate (title, status line, menu key
  only), so nothing the app scrolls under its faded header shows. The window path is eased in content space over
  12 frames, looking ahead for an upward snap and behind for a downward one, so the app's whole-line snaps glide and
  the window only ever gives way onto empty ground, never into the header; a 36-row fade at the window's top edge
  reads a cut line as passing under the header. Checks over every frame of V06 V07 V08 V09 (mp4 and webm): per-frame
  shift trace, no one-frame snap and no reversal (largest step 42 px inside V06's eased scroll to its sources); a
  clipped-line template match (whole line, top half, bottom half, contrast boosted x3): none (it finds the round 9
  frame 28 at 0.99 on the old V09); on-device text recognition, plain and gamma-boosted: see status.
- V06 ends before the reply folds to "Show more" (the app's own one-frame relayout), on the full reply, its sources
  and "Make that change". V07's wait while "yes" is typed is cut to 0.5 s. V08's status line finishes its crossfade.
- V08 is cut to its thread (720 x 630): no black band under the reply. V09 was already full once settled. A sequence
  of clips of different heights now gives each clip its own screen frame, centred in the tray (home Zeno tray).
- Home Zeno tray: the 300 ms crossfade is a dip (150 ms out, then 150 ms in): never two screens of text at once.
- V09 poster from the settled hold (3.0 s). Lone repeated frames: dropped inside zeno-frame.py; stutter 0 everywhere.
- Every Zeno clip opens on a 0.3 s still; V20 opens on 0.3 s and ends on 0.6 s; every loop cut lands on stillness.
- Orange: scripts/video/finish.py --orange grades the app orange to grey, hue-selective (gold records and the green
  tick kept), on V10 (the full-width "Start a workout with it" and the chart point), V12, V14, V15, V16, V17, V18,
  V23, V25, V28, V29. Only the live workout (V01 to V04) keeps the app's orange. V19, V20, V21 were graded before.
- Battery: finish.py --battery draws the full battery on the ten clips recorded on charge (V01 V02 V10 V11 V12 V14
  V15 V19 V22 V25), so the icon no longer changes between clips.
- Copy true to the app's confirm rule (a statement asks "log it?", a command writes with Undo): home Zeno line and
  the /features hub now say "shows which numbers it used, and anything it changes comes with Undo" (was "does the
  work, and asks before it writes anything"); /zeno meta drops "asks before it writes"; the V07 row is "It asks before
  it logs a meal."
- /download: AppStoreBadge renders Apple's official badge artwork, unaltered, 56 px tall with quarter-height clear
  space, as soon as Apple's file is at public/v4/brand/app-store-badge.svg; it is not downloaded here (Apple's
  artwork comes from Apple's marketing tools by hand), so until then the brand pill stays.

# Final judge, round 10 (v4 @ afd7c0f), 2026-12-06

Independent judge (did not build it). `npm run build` exit 0, `next start --port 3620` (stopped by port after; worktree
clean apart from this entry). Playwright (Chrome headless) at 390x844 and 1440x900 over 19 routes (/, /zeno, /features,
all 9 deep pages, /plans, /plans/upper-lower-4, /pricing, /science, /web, /download, /support), currentTime sampled
twice per screen; the home Zeno tray screenshotted every ~0.2 to 0.5 s through five V07, V06, V08 handovers at 1440
and 390 (90 samples each); the first V07 to V06 handover captured densely on localhost and again under a throttled
network (6 Mbps, 150 ms latency); the /zeno rows (V06, V08, V07, V09) at both widths. Every clip (mp4, and webm for the
Zeno set) measured frame by frame with fresh numpy scripts (seam, head and tail holds, motion stutter, jumps, orange,
gold, green and blue pixel counts); a 2D per-frame vertical-shift trace over V06 V07 V08 V09; the clipped-line
disclosure template match (tools/zcheck.py, whole, top half, bottom half, contrast x3) over every frame of V06 V07 V08
V09 mp4 and webm; on-device text recognition (plain and gamma-boosted) over every frame of V06 V07 V08 V09 V29 (mp4 and
webm, 3,464 frames) and all 54 posters; battery strip across 21 status-bar clips; poster versus opening frame for all
27 clips. Results: 0 console errors, 0 media errors, 0 broken images, no horizontal overflow, at most 2 videos playing
per screen. Rendered text, alt text, title, meta and OG description of all 19 routes: no em or en dashes, no vendor
names, no slop words, no exclamation marks, no emoji, no "AI", no "AI coach". Headline plus "Smart enough to cite its
sources." in title, meta and OG.
Evidence: /private/tmp/w1206-site/judge10/ (build.log, report-a.json, report-b.json, text.json, shots/, zt/,
zt-h1440-a.png, zt-h390-a.png, hand/, hand-throttled.png, hand-throttled2.png, zeno1440.png, zeno390.png,
home1440-sheet.png, download.png, vid/stats.jsonl, vid/shift.txt, vid/zcheck.jsonl, vid/sheet-V06..V09.png,
vid/V08-hdr-38-47.png, vid/V09-head.png, vid/V07-last-top.png, vid/V01-select.png, vid/V15-blue.png,
vid/battery.png, vid/posters.png, ocr/, vstats.py, shift2.py, hand.cjs, single.cjs).

## Verification of "Fixes after round 9"

- Zeno window path: VERIFIED. 2D shift trace: V06 moves in two eased glides (frames 50 to 62, about 176 px; frames
  68 to 79, about 228 px; steps rise 2, 4, 10 ... 42 and fall back to 2), V07 one eased glide (frames 95 to 105, about
  130 px), V08 and V09 never move. No one-frame snap, no reversal (zcheck: reversals none in all eight files). By eye
  (vid/sheet-V06.png, vid/sheet-V07.png) lines pass under the header through the fade, never cut hard.
- Disclosure: VERIFIED. Template match (whole, top half, bottom half, contrast x3): no hit in V06 V07 V08 V09, mp4 or
  webm. Text recognition over every frame and every poster: no "AI", "reads your logs" or "truth".
- V06 ends before "Show more", on the full reply with sources and "Make that change": VERIFIED. V07 "yes" wait cut:
  VERIFIED. V08 status line finishes its crossfade: VERIFIED, but the crossfade itself is a 6-frame double exposure
  (item 3).
- V08 cut to its thread (720 x 630): VERIFIED; no black band. It creates a new shape problem in the tray (item 2).
- Home tray dip (150 ms out, 150 ms in): VERIFIED on localhost (outgoing opacity 0.67, 0.06, 0; incoming 0.32, 0.87,
  1; never two screens at once). Under a real network the incoming clip fades in as its poster (item 1).
- V09 poster from the settled hold: VERIFIED (vid/posters.png).
- Stutter: VERIFIED. Motion-stutter test (a held frame between moving frames): 0 in all 27 clips. zcheck's "lone
  repeats" (V06 40, V07 90, V08 20, V09 19, 22) are pauses between streamed words, not motion holds.
- Zeno clips open on a 0.3 s still and every loop cut lands on stillness: VERIFIED (head holds 9 to 13 frames, tail
  holds 91 to 105). V09's opening still is a mid-animation frame (item 4).
- Orange: VERIFIED. App-orange pixels are 0 on every frame of every clip except the live workout (V01 to V04). V10's
  "Start a workout with it" is grey.
- Battery: VERIFIED. One full battery glyph on all 21 status-bar clips (vid/battery.png).
- Copy: VERIFIED ("shows which numbers it used, and anything it changes comes with Undo"; V07 row "It asks before it
  logs a meal."; /zeno meta without "asks before it writes").
- /download badge: the code path exists, but public/v4/brand/app-store-badge.svg is absent, so the brand pill still
  shows (carried).

## Verdict: 8.5 / 10. Not a pass.

The round 9 Major is fixed properly: the Zeno thread now scrolls in eased glides, never snaps, and no frame (whole or
clipped) shows the disclosure, by template match, text recognition and eye. Laws, copy, facts, order and system all
hold. What still stops a 9 is in the player, not the footage: the new dip hands over to a clip that is not loaded, so
on a real connection the flagship tray shows the incoming answer before the question, then snaps.

## Blocking

None.

## Major

1. **Home Zeno tray hands over to the next clip's poster, then snaps to its opening.** ScreenVideo's sequence keeps
   every clip at preload="none"; onEnded sets preload, seeks to 0.05 and plays, and the dip fades the incoming frame in
   after 150 ms whether or not it has decoded. Every Zeno poster is the clip's settled end state (poster vs opening
   frame difference: V06 18.9, V08 15.1, V09 14.6, V29 16.1; near 0 is a match). Throttled to 6 Mbps / 150 ms, the first
   V07 to V06 handover fades in V06's finished reply with its sources (readyState 1, opacity 0.87), holds it about
   0.3 s, then snaps to the empty thread with "Thinking it through" (hand-throttled.png, hand-throttled2.png panels 5
   to 9). The answer is shown before the question, then a hard cut: the exact thing the dip was built to avoid. The
   same applies at V06 to V08 on the first cycle. On localhost it does not show (readyState 4 within one sample).
   Fix: when a sequence starts, set preload="auto" on the next clip (or all three; they total about 1.4 MB webm) and
   gate the fade-in on the incoming clip's `seeked`/`canplay` after the seek, holding the dip until then; and give the
   non-first clips of a sequence a poster of their own opening frame (0.05 s), keeping the settled poster only for
   still and reduced-motion use.

## Minor

2. **The tray changes shape mid-sequence.** V08 (720 x 630) sits centred in a box sized for V06/V07 (720 x 1180), so
   every cycle the phone window shrinks to a floating card with about a quarter of the tray empty above and below
   (zt/h1440-025.png), then grows back. On /zeno the V08 row is a short card in a tall tray (zeno1440.png). Fix: size
   the tray to the active clip with an eased height change during the dip, or give V08 the same window height with the
   thread anchored at the top and the composer at the bottom.
3. **V08 header status double-exposes.** Frames 40 to 45 (1.33 to 1.5 s) draw "Thinking it through" and "your training
   companion" on top of each other (vid/V08-hdr-38-47.png). The header is rebuilt on a plate, so cut it: switch the
   status line on one frame, or fade out then in.
4. **V09 opens on a ghost.** The 0.3 s opening still (frames 0 to 9) is a mid-send frame: the "What's a good high
   protein dinner" bubble half transparent, 120 px below its resting place, then it slides up (vid/V09-head.png). Every
   loop returns to that ghost. Start on the settled bubble, or before it appears.
5. **V07 rests with the reply's first line in the header fade.** For the 3.5 s hold (frames 105 to 210) "Chicken
   breast at 200 g is about 296 kcal and 64" sits dimmed under the fade (vid/V07-last-top.png). End the glide 30 to 40 px
   lower so the settled screen is fully legible.
6. **Blue iOS chrome in footage.** V01 (the hero, media #1) frames 8 to 46 and V27 frames 118 to 158: blue text-selection
   handles around "110" (vid/V01-select.png); V15 frames 0 to 126: the blue keyboard Search key and an "EN HI" language
   label (vid/V15-blue.png). Real, but the only saturated colour outside the heat accent, gold and the tick, and "EN HI"
   reads as one market. Grade the blue to grey like the orange, and recrop or regrade the language label.
7. Single clips share item 1's cause: V04 V14 V15 V18 V20 V23 also have an end-state poster (difference 10 to 30), so a
   first play cuts from the end screen to the opening. It was not visible in my /zeno capture (the director starts
   clips early), but the same opening-frame poster rule removes the risk.
8. Carried, by decision: /download brand pill until Apple's badge file is added; V01 counter reset at the loop; hard
   loop cuts on stillness.

## What makes it a 9

Preload the next clip in a sequence and fade it in only once it has seeked, with opening-frame posters for sequence
clips (1); match the tray to each clip's height or give V08 the full window (2). Then rerun the throttled handover
capture (hand.cjs with throttle) at both widths. Items 3 to 6 are small re-cuts in zeno-frame.py and finish.py; the
footage and the window path are now right.

## Fixes after round 10 (v4 @ 629f404, wave 1206 lane site)

1. Handover (Major 1): a sequence parks the next clip (preload auto, seeked to 0.05 s) as soon as the current one starts;
   onEnded holds the dip until the incoming clip has readyState >= 2 and has finished seeking to 0.05 s (seeked,
   loadeddata, canplay), then fades it in. Every clip's first play starts at its posterAt, so the poster and the first
   moving frame are the same frame. Throttled capture (6 Mbps, 60 ms, cache off) at 1440 and 390: every handover goes
   end hold, dip, opening still; no end-state frame of the incoming clip is ever shown.
2. Tray shape (Minor 2): one frame for the whole sequence, sized to the tallest clip; when V08 (720 x 630) is active
   the frame eases its height over 300 ms during the dip (V08 stays centred in the tray).
3. V08 status (Minor 3): zeno-frame.py --rest-status switches the header line on one frame (from the start of the last
   status change), rest status from raw 3.3 s.
4. V09 (Minor 4): starts at raw 5.36 s, after the send settles; the opening still is the resting bubble.
5. V07 / V06 rest (Minor 5): end alignment moves the final rest so the fade lands in a line gap (V07 36 px, V06 2 px).
6. Blue (Minor 6): finish.py --blue grades iOS system blue to grey on V01, V27 and V15; --paint removes the language
   label on V15's space bar.
7. Single clips (Minor 7): first play starts at posterAt; posters re-cut.

# Final judge, round 11 (v4 @ 629f404), 2026-12-06

Independent judge (did not build it). `npm run build` exit 0, `next start --port 3620` (stopped by port after; worktree
unchanged apart from this entry). Playwright (Chrome headless) at 390x844 and 1440x900 over 19 routes (/, /zeno,
/features, all 9 deep pages, /plans, /plans/upper-lower-4, /pricing, /science, /web, /download, /support), currentTime
sampled twice per screen. Home Zeno tray under a throttled network (6 Mbps, 60 ms, cache disabled) at both widths,
three ways: a requestAnimationFrame trace inside the page (frame top and height, every video's time, readyState,
paused and computed opacity on every changed frame, 40 s, two full V07 > V06 > V08 cycles), a CDP screencast of the
same run (829 and 960 frames, cropped to the tray), and element screenshots with a state log. Every clip measured with
fresh numpy stats (seam, head and tail holds, stutter, jumps, orange, gold, green, blue); poster versus the frame at
posterAt and at 0.05 s for all 27 clips; the clipped-line disclosure match (tools/zcheck.py) over V06 V07 V08 V09 mp4
and webm; on-device text recognition, plain and gamma-boosted, over every frame of V06 V07 V08 V09 V29 (mp4 and webm,
1,726 frames each pass) plus header crops; frame strips of V07, V08, V09 headers; V06 r10 versus r11 end frame.
Results: 0 console errors, 0 media errors, 0 broken images, no horizontal overflow, at most 2 videos playing per
screen. Rendered text, alt, title, meta and OG description of all 19 routes: no em or en dashes, no vendor names, no
slop words, no exclamation marks, no emoji, no "AI", no "AI coach", no disclosure line.
Evidence: /private/tmp/w1206-site/judge11/ (build.log, report-a.json, report-b.json, text.json, shots/,
sheets/route-*.png, raf1440.txt, raf390.txt, rec/ (screencast frames + logs), sheets/h1440-*.png, sheets/h390-*.png,
sheets/v06-rest-bottom-390.png, hand/, vid/stats.jsonl, vid/poster.txt, vid/zcheck.txt, vid/V07-status-zoom.png,
vid/V07-hdr-45-110.png, vid/V08-hdr-25-70.png, vid/V09-head.png, vid/V06-bottom-r10-vs-r11.png, vid/V07-last.png,
vid/V15-kb.png, ocr/, raf.cjs, rec.cjs, hand.cjs, sheet.py, poster.py).

## Verification of "Fixes after round 10"

1. Handover (Major 1): VERIFIED at 1440 and 390, throttled, cache off. The rAF trace over four handovers per width
   shows the outgoing clip reaching opacity 0.00 before the incoming one leaves 0 (0 frames with two clips visible),
   the incoming clip already at readyState 4 and seeked to 0.05 s (V06 parked while V07 plays; V08 parked by 6.4 s,
   needed at 11.8 s), and the incoming clip shown from t = 0.23 to 0.36 s, inside its 0.3 to 0.43 s opening still. The
   screencast never shows an end-state frame of the incoming clip and never a snap: V07 end hold > black > V06 opening
   ("Thinking it through", question bubble). The round 10 failure (poster at readyState 1, then a cut) is gone.
2. Tray shape (Minor 2): PARTLY. On home the frame now eases height over 300 ms (591 > 316 px at 1440, 470 > 251 at
   390, smooth ease-out, no jump), so the snap is gone. But "V08 sits at the top, nothing floats" is not what renders:
   `.frame` is `top: 50%; translateY(-50%)`, so V08 is a short card floating in the middle of the tall tray with 138 px
   (1440) or 110 px (390) of empty tray above and below, and during the fade-out V06's text slides down about 120 px
   with the shrinking frame (V08 slides up on the way out). On /zeno the V08 row is unchanged: a short card centred in
   a full-height tray (shots/zeno-1440-02.png). Item 2 below.
3. V08 status (Minor 3): VERIFIED. "Thinking it through" switches to "your training companion" on one frame (frame
   40); no double exposure (vid/V08-hdr-25-70.png). The same defect remains in V07 and V09, which were not given the
   treatment (item 1 below).
4. V09 (Minor 4): VERIFIED. Frames 0 to 9 are the settled "What's a good high protein dinner" bubble; no ghost.
5. V07 / V06 rest (Minor 5): VERIFIED for V07 (the top line of the 3.5 s hold is fully legible, vid/V07-last.png).
   V06's rest exposes a different, pre-existing flaw at its bottom edge (item 3 below).
6. Blue (Minor 6): VERIFIED. Blue pixels 0 on every frame of V01, V15, V27 (was 109, n/a, 113); V15's space bar is
   blank, Search key grey (vid/V15-kb.png).
7. Single clips (Minor 7): VERIFIED. Poster versus the frame at posterAt: 0.2 to 0.8 mean difference on all 27 clips
   (V21 and V25 at posterAt 0 match the 0.05 s start the player uses, 1.6 and 0.3).
- Also re-checked: disclosure 0 hits (template match whole, top half, bottom half, contrast x3, V06 V07 V08 V09 mp4
  and webm; text recognition plain and boosted over every frame of V06 V07 V08 V09 V29); window path no reversal,
  largest step 42 px inside V06's eased glide; stutter 0 on all 27 clips; app orange 0 outside V01 to V04.

## Verdict: 9 / 10. Pass.

The round 10 Major is properly fixed: on a throttled connection the flagship Zeno tray now hands over end hold, dip,
opening still, every time, at both widths, with no end-state frame, no snap and never two screens at once. Laws, copy,
facts, order and system hold across 19 routes and 27 clips. What is left is footage-level polish a studio would still
clean before a launch film, but none of it reads as AI-made or broken: the app's own status crossfades in V07 and V09,
V06's cramped last frame, and V08's short window floating in a tall tray.

## Blocking

None.

## Major

None.

## Minor

1. **V07 and V09 header status double-exposes (same as round 10 item 3, fixed only in V08).** V07 frames 56 to 77:
   "your t..." truncated, "Got it" over "your t...", "Logging your food" over "Thinking it through", "Loggi..." over
   "Got it", "Got it" with a ghost "ng" (vid/V07-status-zoom.png). V09 frame 10: "Got it" with "ng" in the header and
   "Thinking" over "Got it" in the thread (vid/V09-head.png; text recognition reads "Got iting"). Fix: run
   zeno-frame.py --rest-status style one-frame switches on V07 (each status change) and V09, like V08.
2. **V08 floats.** Home: the frame is centred (`.frame { top: 50%; transform: translateY(-50%) }`), so V08 is a short
   card with a quarter of the tray empty above and below, and the outgoing clip slides with the shrinking frame.
   /zeno: the V08 row is a short card in a tall tray. Fix: give V08 the same 720 x 1180 window (thread at the top,
   empty composer ground below, as the app shows it), so every Zeno window is one height and the frame never resizes;
   or at least anchor `.frame` at `top: 0` and size the /zeno V08 tray to its clip.
3. **V06 rests cramped and clipped at the bottom.** The 2.6 s end hold (home tray and the /zeno hero) has "How Zeno
   decided" touching the top of the "Make that change" and "Full review" pills, and the pills about 4 px from the
   window's bottom edge, so the rounded corner cuts the "Make that change" pill (sheets/v06-rest-bottom-390.png,
   shots/zeno-1440-01.png). Pre-existing (identical in r10, vid/V06-bottom-r10-vs-r11.png). Fix: end the window path
   about 40 px lower (thread scrolled up) so the pills sit 24 px or more above the bottom edge, or end before the app's
   "How Zeno decided" row expands onto the pills.
4. **The first cycle of the home tray starts V07 at 1.7 s.** The first play starts at posterAt, so a first-time visitor
   meets the answer already written and never sees Zeno stream it until the second cycle (17 s later). Fix: for the
   first clip of a sequence, use a poster of its 0.05 s opening still (the question sent, "Thinking it through") and
   start there, keeping posterAt only for single clips.
5. In-thread app crossfades ("Chicken" over "Thinking it through", V07 2 frames after the opening) are the app's real
   animation; acceptable, noted only.
6. Carried, by decision (outside the builder's control): /download brand pill until Apple's badge file is added at
   public/v4/brand/app-store-badge.svg (founder consent for the download); V28 play glyph on "Start workout" needs an
   app recapture; V01 counter reset at the loop; hard loop cuts on stillness (V18's first play is its 0.6 s end hold,
   then the loop cut).

## What makes it a 9

It is a 9 now. To make it a 9.5: one-frame status switches on V07 and V09 (1), one window height for every Zeno clip
so nothing floats or resizes (2), and V06 ending with clear ground under its pills (3). All three are re-cuts in
zeno-frame.py and one CSS line; no recapture.
