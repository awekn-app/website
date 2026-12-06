# Judge panel: Mobbin parity (v4 at 898e474, 2026-12-06)

Lens: compared side by side with docs/v4/study/mobbin (home, pricing, customers, motion sheets) for type scale, spacing rhythm, composition, restraint, how alive the videos feel, and transitions, adapted to dark.
Method: I built a detached worktree of `v4` (`npm run build`, `next start` on :3442). I captured every route at 390, 768 and 1440, scrolling in 85% viewport steps with 1.4 s settles. At each step I logged every visible video's paused state and currentTime, timed the hero motion frames, tested card hover, and read computed type and section padding. I also checked loop seams with ffmpeg SSIM between each clip's first and last frame. Home lane 2 sections were reviewed via `next dev` on the dev-only preview route, because they are not on the home page.
Code was not edited. The worktree has been removed.

## Verdict

The parts that are wired match Mobbin's craft closely: the type scale, the hero slot motion, the trays, the sticky scroller and the curtain footer. The site still cannot ship, because the merge was not finished:
- the home page is the hero plus the closing sheet only;
- lane 2's sections still render stand-in grey boxes;
- three clips are missing, so whole trays on /web, /features and /features/import are empty.

## P0 (founder would reject)

1. **Home is missing PLAN 3.3 to 3.13.** `src/app/page.tsx` renders only `<Hero/>` and `<FactRow/>`; `<HomeSections/>` is never mounted. The home page is 3,023 px tall at 1440 (Mobbin's is 8,524). The hero goes straight from the fact row into about 400 px of black, then the closing sheet. There is no tracker scroller, no Zeno, no plans or science, no FAQ.
   Fix: import `HomeSections` from `./v4/home/sections` and render it between `<FactRow/>` and the closing sheet.
2. **Lane 2 sections still use stand-ins.** `src/app/v4/home/sections/ui.ts` re-exports `standins/*` (Static, Reveal, ScreenVideo, media), and `standins/media.ts` marks every clip `ready:false`. Even once mounted, every tray in Statement, Tracker, Zeno, Plans, Library, Analytics, Runners and Switch is an empty `--card` phone outline. In the preview at 1440, zero `<video>` elements are in view across 18 scroll steps.
   Fix: do what the file header says. Point `ui.ts` at `../../ui/*` and `../../media.generated`, set `TOKENS_SCOPE` to `""`, delete `standins/` and the `preview/` route. Then re-shoot.
3. **Missing clips leave empty trays.** In `media.generated.ts`, V18, V23 and V24 are `ready:false`:
   - /web hero tray (1440, 768 and 390) is a blank graphite rectangle;
   - /features "Import" and "Web app" cards are empty;
   - /features/import hero is empty;
   - the runners stack is a poster short.

   An empty tray in the hero of a page is worse than no tray.
   Fix: record V23 and V24 (and V18). Until then, hide the tray and use a still that is already in the library.
4. **/zeno hero at first paint is an empty chat.** At 1440 the fold shows the Zeno header ("your training companion", "48 left") over about 300 px of pure black. In V06 the conversation happens in the bottom 40% of the screen, below the tray crop, and frames 1 to 4 of V06 are mostly empty. Mobbin's hero window is dense from frame 0.
   Fix: anchor the tray crop to the bottom of the screen (`object-position: bottom`), or trim V06 to start when the reply streams. Use the payoff frame as the poster.

## P1

5. **Loops cut hard.** First-to-last-frame SSIM is under 0.8 on V05, V06, V07, V09, V14, V15, V17, V19, V20 and V25; V14 is 0.51. Each loop visibly resets: the chat empties, the plan library jumps back. Mobbin plays its below-fold clips once, holds, then cross-fades to the next clip.
   Fix: for every clip except V01, V03, V16 and V22 (which loop cleanly), either drop `loop` and hold the last frame, or add a 300 ms opacity dip at the seam. Re-cut V14 to end on the library state.
6. **The nav blur reads as a glow.** At 1440 and 768, when the hero's orange Finish button or the heat CTA scrolls under the nav, `backdrop-filter: blur(20px)` turns it into a soft orange blob. That is the "accent glow" tell, and it puts two heat elements on screen.
   Fix: make the nav background opaque enough (`rgba(0,0,0,.94)`) or lower the blur to 8 px, so colour does not bloom through.
7. **No install CTA at 768.** The tablet nav is logo plus hamburger only; "Get the app" never appears, even after scroll. Mobbin shows its pill at every breakpoint after scroll.
   Fix: show the mobile heat pill from 768 to 1199.
8. **Two heat elements at 390.** On the home closing sheet, "Get the app" (nav) and "Get Awekn" (sheet) are both visible. On /zeno the nav pill correctly hides. This breaks law 2.
   Fix: use the same hide observer on home at the sm breakpoint.
9. **Zeno replies are unreadable at 390.** The phone renders about 230 px wide, so chat text is about 5 to 6 px (zeno-390, home Zeno).
   Fix: on sm, zoom the crop to the reply region (scale 1.6, crop to the bubble area) or swap to a tighter mobile cut.
10. **Grids show more phones, smaller, than Mobbin's 3 x 2.** "Everything else, in the same record" on /features is a 4-column grid of eight 180 px phones. Mobbin's grid has 335 px trays with media bleeding off the bottom; here the screen content is too small to read. The Steps card's footage is titled "Cardio".
    Fix: use 3 columns at 1440 and show a single living tray per feature. Pick a Steps clip that opens on the Steps screen.
11. **"More in Awekn" is a row of four empty text cards.** It appears on every deep page, /plans/[key] and /web: a title top-left, a 12 px caption bottom-left, and about 70% empty card. This is the uniform-card tell, and it sits on about 250 px of dead black before the closing sheet.
    Fix: make it one row of links with a poster thumbnail each, or remove it and let the closing sheet follow the FAQ.
12. **Deep-page science and Zeno blocks are composed loosely** (/features/workout-tracker at 1440, and other deep pages):
    - the "See every source" link floats mid-row at x=816, on no grid line;
    - "Ask Zeno what your next session should be." has "Meet Zeno" as a tiny underline at the far right;
    - about 200 px of empty space surrounds each block.

    Fix: put the link directly under the text on the content column. Make the Zeno open loop the Mobbin two-tone statement with a secondary pill under it.
13. **App footage contains "Zeno is an AI."** The line "Zeno is an AI. It reads your logs and tells you the truth." appears in V06, V07 and V08 on /zeno and home. The brief says Zeno is a coach, never "AI". This is real app UI, so flag it to the app lane.
    Fix: either change the app string or crop it out of the clips.
14. **The hero side posters are ghosted and cropped mid-word** (home at 1440 and 768): "ng companion", "12,54". At 50% opacity they read as filler.
    Fix: crop to whole UI blocks (the record card, the 4/4 lifts block) and use 35% opacity, or drop them and widen the tray around V01 as Mobbin does with its oversized window.
15. **Footnote links are tiny.** In the lane 2 sections the `<sup>` link computes to 8.4 px with line-height 0, which is not a usable tap target.
    Fix: set the sup to 0.75em with a minimum of 12 px, and add padding to make a 24 px target.

## P2

16. **/pricing H1 breaks badly.** It reads "Free to log, for as / long as you lift."
    Fix: insert a manual break after "log," or use `max-width` 12ch. The price unit stack ("a year / US$3.33 a / month") also wraps to three lines; set it on two lines: "a year" and "US$3.33 a month".
17. **The /download QR is off-centre** inside its card: the QR centre is at x=711 while the card centre is at x=720.
    Fix: centre the QR, or give the card equal padding.
18. **/plans/[key] lists references as 4, 13, 7, 5.** The numbers are global /science ids.
    Fix: list them in ascending order or number them locally with an anchor to the global id.
19. **Two copies of the Zeno prompt-card grid.** The 3 x 2 grid on /zeno (and the home preview) is fine as text-only cards. On mobile, each card spends about 120 px on the "Copy" chip.
    Fix: use a smaller copy key, inline at the right.
20. **The preview route ships.** `/v4/home/sections/preview` is in the production route table (it 404s at runtime).
    Fix: delete the folder at merge.

## What already matches or beats Mobbin (keep)

- **Type system matches the study exactly.** Measured values: H1 80/80 w650 −0.03em; closing 60/60; H2 44/48; H3 32/36; lead 20/28 w440; body 16/24 w450; caption 14/20. At 390, H1 is 44/46. Hanken Grotesk is used throughout.
- **Section rhythm** is 160 px at lg and 80 px at sm; the hero top is 200 px at lg and 128 px at sm, as in Mobbin.
- **Hero slot motion** is faithful: blur-focus title, then the slots open, then the tiles pop with the overshoot, then they cycle (route, A, barbell).
- **Live workout hero.** V01 shows the keypad entry, ticks, the gold record card and the rest ring, and it loops cleanly (SSIM 0.96).
- **The sticky scroller** on /zeno and the deep pages swaps the active heading in step with its tray. This is the most Mobbin-grade piece on the site.
- **The curtain footer** has a rounded sheet over a graphite footer with the giant wordmark.
- **Restraint.** No gradients (other than the marquee edge masks), no caps eyebrows, no `transition: all`, no em dashes. Card hover changes background colour only, 300 ms.
- **The pricing page** has a two-plan layout, a segmented toggle, sticky group headers in the comparison table, and the Mobbin FAQ rows.
- **/science** is a strong, honest reference page, and nothing on Mobbin's site matches it.
