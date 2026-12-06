# v4 judge panel: Motion and video

Judge: motion and video lens (independent, did not build). Date: 2026-12-06.
Build judged: `v4` at `898e474` (merges of v4-home, v4-pages, v4-system, v4-video). It was built in a detached
worktree and served with `next start` on port 3444. Tested at 390 (touch), 768 and 1440, with and without
`prefers-reduced-motion`. Measurements: a scripted slow scroll (wheel and 120 px steps), rAF frame timing,
long-animation-frame entries, media network requests, `requestVideoFrameCallback` at the loop wrap, and
ffmpeg SSIM checks of every clip's head, tail and poster.

Note: the lead's integration worktree (`.claude/worktrees/v4`) has about 20 uncommitted files that repoint the home
sections. This review covers the committed merge only. Re-check P0-1 once that work lands.

## Verdict

The parts that exist are mostly good. Scrolling is native and smooth: 0 long frames on a wheel scroll at 4x CPU
throttle on /, /zeno and /features. The director keeps at most 2 clips playing. Only played clips are downloaded.
Reduced motion stops every clip, reveal and tile. The sticky scroller on /features/workout-tracker tracks the
right heading.

The founder would still reject it, for two reasons:
- the home page has none of its moving story;
- the clips flash where the poster hands over to playback and inside several loops.

## P0 (founder would reject)

**P0-1. The home page is only Hero + FactRow + Closing.** Where: `/`, every viewport.
- `src/app/page.tsx` never mounts `<HomeSections />`. The page is 3023 px tall and has 1 video.
- Missing: the tracker sticky scroller, the Zeno sequence, the typing demo, the marquee, the living cards and the
  runners stack.
- The lane 2 sections also still import `./standins` (`home/sections/ui.ts`). Their stand-in `MEDIA` sets every id
  to `ready: false`, so once mounted they would draw empty `--card` boxes.
- They also run a second, separate video director, so the "2 at most" rule would break across the two directors.
- Fix:
  - mount `<HomeSections />` between FactRow and the closing sheet;
  - repoint `home/sections/ui.ts` to `../../ui/*` and `../../media.generated`, then delete `./standins`;
  - re-run this check.

**P0-2. Posters do not match the first played frame, so a visible jump happens when a clip starts.**
- Where:
  - /zeno hero (V06);
  - /zeno "Watch it coach" (V07, V09);
  - /features Zeno card (V06), Plans card (V14), Food card (V15);
  - anywhere V05 appears.
- Cause: `scripts/video/poster.sh` re-cut these posters mid-clip (for example V06 shows the full reply), but
  playback starts at `#t=0.05`, which is the empty chat.
- SSIM of poster vs the 0.05 s frame: V05 0.37, V06 0.59, V07 0.58, V09 0.61, V14 0.41, V15 0.32.
- Result: the reader sees the answer, then it snaps to a blank chat. On Zeno (media #2) the hook disappears for 2 to
  3 s on every start.
- Fix (pick one):
  - rotate each clip so its loop seam sits at the poster moment, then re-run encode.sh with the start at the poster
    time;
  - or store `posterAt` in the manifest, and have ScreenVideo set `currentTime = posterAt` before the first
    `play()`, with `#t=posterAt` on the sources.

## P1

**P1-1. Hard content cuts inside loops (frame 0 differs from frame 1).**
- Clips: V14 (Workout tab, then Plans), V15 (empty search, then skeleton), V21 (0 of 5, then 1 of 5), V25, V19, V20.
  SSIM of frame 0 vs 0.05 s is 0.62 to 0.84.
- Chrome loops back to t=0, not to `#t=0.05` (measured: mediaTime 6.667 is followed by 0.033). So the cut shows on
  every loop, every 4 to 7 s.
- Where: /features cards (Plans, Food, Steps, Body, Supplements, Community), /plans tray, /features/nutrition.
- Fix: trim each raw cut so the first 300 ms are one steady state. Then re-encode: start after the screen change, or
  pick `start` so the seam lands on a held frame.

**P1-2. The tail-to-head crossfade is a 300 ms double exposure of two different text screens.**
- Clips: V01 (hero), V02, V04, V05, V06, V07, V08, V09, V12, V13, V15, V17, V20, V22, V25. The tail frames show two
  set tables or two chat threads on top of each other.
- On dense UI this reads as a glitch, not a seam. Mobbin's loops end on a held, matching state.
- Fix:
  - record each clip to return to its start state (for example: undo, back, scroll to top);
  - cut where head and tail match (aim for SSIM above 0.97, as V03, V16 and V22 already reach);
  - keep the crossfade only for clips that already match within 0.95;
  - otherwise use a 120 ms dip to the tray colour, or no loop: hold the last frame and restart when the clip
    re-enters the viewport.

**P1-3. Zeno clips open on 1.5 to 2.5 s of empty black chat.**
- Where: /zeno hero and the 3 "Watch it coach" trays. A full-page view shows four nearly empty phones.
- Even after P0-2 is fixed, the curiosity hook sits at the end of each clip.
- Fix: trim each Zeno clip to start with the question already sent, so the reply begins within 0.5 s. Make V06's
  first frame "Why is my barbell row stuck" with the reply starting.

**P1-4. The nav heat pill flashes on every page load.**
- Where: every page with an in-page heat CTA, desktop 1440 and 768.
- Screenshot at t=0: "Get A..." is mid-slide with blur at the top right while the hero "Get Awekn" is also visible.
  That is two heat elements, which breaks law 2.
- Cause: `Nav.tsx` `scan()` calls `setHeatInView(visible.size > 0)`, which is false, before the IntersectionObserver
  has reported. The pill opens, then animates closed.
- Fix:
  - start with `heatInView = true` (hidden) and only change it from the IO callback;
  - or measure synchronously with `getBoundingClientRect()` in scan;
  - never set false from scan unless no `[data-heat]` exists.

**P1-5. /features shows two empty boxes (Import V23, Web app V24 have `ready: false`), and /web's hero tray is empty
at all viewports.**
- Grey rectangles where motion should be read as broken, especially beside six playing cards.
- Fix: record V23 and V24 (and V18 for runs). Until then, show the real still or drop the card. Never show an empty
  tray.

**P1-6. Buttons and captions arrive with the heading focus-in.**
- Where: every page hero, at every viewport (`kit.module.css` `heroIn2/heroIn3` on `.actions`, `.caption` and the
  /download QR).
- PLAN 6.1 says only headings and their line, plus trays, arrive. The CTA blurs up from opacity .15 over 700 ms, so
  the primary action is blurred and unclickable-looking for the first 0.5 s.
- Fix: remove the animation from `.actions`, `.caption` and the QR. They are simply there.

## P2

**P2-1. Under reduced motion the hero clip still downloads.**
- V01.webm (265 KB) on / and V06.webm (690 KB) on /zeno, though they never play.
- Fix: when `!autoplayAllowed()` set `preload="none"` (and on Save-Data or 2g).

**P2-2. Every page preloads `/v4/poster/V01.webp`.**
- It is in the shared layout. Chrome warns "preloaded but not used" on /zeno, /plans, /science, /pricing, /web and
  /download.
- Fix: move the preload into the home Hero only.

**P2-3. /features fetches all 10 posters eagerly (about 400 KB).** The `<video poster>` attribute is not lazy.
- Fix: render posters below the fold as `<img loading="lazy">` behind the video, or set `poster` from the director
  when the clip is within one viewport.

**P2-4. The tray focus-in animates `filter: blur(8px)` on a 1045 px tray that holds a playing video.**
- One long animation frame of 161 ms (no script) was measured on / at 1440, and a 400 ms frame during jump-scroll on
  / at 390.
- Fix: animate opacity only on trays that contain video, or blur the poster before the video mounts.

**P2-5. V01 appears twice in a row on /features/workout-tracker** (hero tray and scroller step 1).
- Fix: give the hero a different clip, or start the scroller at V03.

**P2-6. The hero tile pop uses a 440 ms overshoot keyframe with blur on page load** (1440, 768).
- It is within the PLAN 6.7 value, but it is load-time motion beside a blurred H1.
- Fix: run it only on the 3.2 s cycle, not on the first paint.

**P2-7. A frame from in-app copy reads "Zeno is an AI".**
- It shows in the V06, V07 and V09 empty-chat frames, and on the /zeno and /features posters while loading.
- This sits under the founder's "never AI coach" rule. Fix P1-3 so that frame never shows.

## Passed

- Scroll: native, no scroll-jacking. 0 long frames during wheel scroll at 4x throttle on /, /zeno and /features
  (p95 17 ms).
- Director: at most 2 clips play, pause below 10%, pause on a hidden tab. Clips outside the viewport are never
  fetched.
- Sticky scroller: the active heading follows the visible tray (/features/workout-tracker 1440), and the sticky top
  is 120 px.
- Reduced motion: 0 clips play, 0 running animations, a centred play key on each tray, no reveals.
- No sheen, shimmer, `transition: all`, count-ups, hover lifts or card entrance slides in v4 CSS. Hover is colour
  only and gated to fine pointers.
- CLS stays at 0.028 or below on every page.
