# Panel: phone experience (judge-mobile), 2026-12-06

Build judged: `v4` at **57ae5ef** ("one system", the integration commit after the four lane merges), `next build` +
`next start` in a detached worktree (since removed). Playwright on system Chrome. Mobile runs used an iPhone UA,
`isMobile`, touch and DPR 2 to 3. Every sitemap route was checked at 375, 390, 768 and 1440 (2 of 28 plan pages at
the two wider widths). Slow scroll with video state polled in view, the menu driven by tap and keyboard,
CDP-throttled first-view measurements (150 ms RTT, 1.6 Mbps, 4x CPU). Lighthouse is not installed on this Mac, so the
perf numbers below are CDP approximations, not a Lighthouse score.

## What passes
- No sideways scroll on any route at 375, 390, 768 or 1440 (`scrollWidth == clientWidth` everywhere).
- Hero at 375 and 390: the headline sets on three clean lines, the companion line sits under it, the four tiles form one
  static row as PLAN 3.1 says, both CTAs fit on one row, and V01 plays at 252 to 260 px wide.
- Videos: all are `muted playsinline`, with a WebM VP9 source then an MP4 source, plus posters. In-view clips
  play, off-screen clips pause, and the hero preloads while the rest stay `preload=none` until the director picks them.
- Mobile menu: 44 px trigger, 48 px rows, focus trapped, Esc closes and returns focus to the trigger, page scroll
  locked, safe-area bottom padding, `100dvh`.
- LCP is the hero H1 at about 0.7 s (throttled), TBT under 20 ms and no console errors (only the Vercel insights
  404 on localhost). Hover styles are gated by `(hover: hover) and (pointer: fine)`, so taps leave no sticky hover.
- Carousel keys grow to 48 px on coarse pointers. Tap highlight is off. `theme-color` is #000.

## Findings

### P0-1. Every two-column section stays two-column on phones; media #1 is shown at 121 px wide
- **Where:** every page below 768 px. On home: the Tracker sticky scroller (3.4), the Zeno split (3.5), the Plans
  media and references (3.6) and the Switch (3.10). On /zeno: the "Watch it coach." scroller. On all nine
  /features/* deep pages: the scroller ("Built for the minute between sets." and the rest).
- **What a phone shows at 390:**
  - The headline squeezes into a 120 px left column, one word per line: "The / fastest / way / to / log / a / set.",
    "Built / for / the / minute / between / sets."
  - The science line ("Estimated maxes read your effort on the RPE chart coaches use.") breaks one word per line.
  - The live workout clips (V01 to V05), the brief's media #1, play at **121 x 264 px** in the right column, too
    small to read a set row.
  - Zeno's clip is 121 px wide. The Plans clip V14 is 102 px. The Switch clip V12 is 83 px.
  - The plan references stack in a 165 px column under a big empty left half.
- **Root cause:** `src/app/v4/patterns/type.module.css` `.grid12 { display: grid }` is emitted after the section and
  pattern modules. Both rules have the same specificity, so it overrides `.scroller`, `.split`, `.plansGrid` and
  `.switchGrid`, which set `display: flex` in their `@media (max-width: 767px)` blocks. Computed at 390:
  `.grid12.scroller display=grid`. 57ae5ef introduced this when it moved those blocks onto `t.grid12`.
- **Fix:** collapse the grid at its source, in `type.module.css`:
  `@media (max-width: 767px) { .grid12 { display: flex; flex-direction: column; align-items: stretch; } }`.
  The other option is to drop `t.grid12` below 768 px. Keep the per-section mobile rules for `order` and gaps. Then
  re-shoot home, /zeno and one deep page at 375 and 390: the scroller trays should be full width (phone at about 62%
  of the tray, roughly 215 px) with the H3 and line under each.

### P1-1. The marquee of Zeno stills reads as broken screenshots on a phone
- **Where:** home 3.5, under the "Why has my bench stalled?" field, at 390 (and 768).
- **Problem:** the 360 px stills run edge to edge with no tray and only a faint screen outline. Chat text is cut
  mid-sentence on both edges ("s factor. Your last top set was 80..."), and the status bars float on their own.
  At 768, fragments like "Zeno is an AI. It reads your logs..." hang in black space.
- **Fix:** on phones, show the stills inside the same graphite tray and screen radius as every other clip, at least
  236 px wide with a 12 px gap, and mask only the outer edges of the track. Or replace the marquee on phones with one
  ZenoSequence player.

### P1-2. Zeno clips open on an empty "Thinking" screen
- **Where:** the /zeno hero at 375/390, and home 3.5 at 768/1440.
- **Problem:** the V06 poster and first frames are a black chat with "Thinking" and one user bubble at the bottom.
  On a phone the whole first screen under the CTA is an empty black rectangle, which kills the curiosity hook.
- **Fix:** use the payoff frame (Zeno's answer visible) as the poster for V06. Start playback at the reply
  (`#t=` at the answer) or trim the clip's head so the answer is on screen within 0.5 s.

### P1-3. The mobile header install pill is not always there, and its appearance causes the only layout shift
- **Where:** every page at 375, 390 and 768.
- **Problem:** PLAN section 2 says the mobile nav carries "Get the app" always (the Hevy lesson). In the build it is
  hidden while any hero or closing CTA is in view, including on the home hero, /zeno, /features, /download and /plans/*.
- **Cost:** when it appears, `Nav right` and `pill` shift. This is the only CLS source on the site: 0.009 to 0.016
  on every mobile page, against a PLAN target of 0.
- **Fix:** below 1024 px render the pill always (no visibility toggle). On desktop, reserve its box and animate
  opacity/transform only, never width or layout.

### P1-4. Touch targets under 44 px
These fail PLAN 9.3 ("Hit targets 44 px on touch"):
- **Video pause key**, every page with a tray: 32 x 32. Make it 44 x 44, or keep the 32 px visual inside a 44 px hit
  area (`::before` inset -6 px).
- **Zeno prompt "Copy" keys**, home and /zeno: 76 x 32. Set `min-height: 44px` on coarse pointers.
- **Footnote superscripts**, home Tracker caption "1" and the plan and feature footnotes: font 8.4 px, hit box
  7 x 11 px.
  - Fix: on `(pointer: coarse)` pad the `<a>` to 24 x 24 minimum (WCAG 2.5.8) with a negative margin so the line
    does not move.
  - Or make the whole caption line the link.
- **Header pill "Get the app"**: 129 x 36. Raise it to 44 tall on touch (the header is 64 tall, so it fits).
- **Pricing Monthly/Yearly toggle**: 103 x 40. Raise it to 44.

### P1-5. First view on a phone is 2.6 times the budget
- **Measured:** home at 390 (DPR 3) fetches **1,324 KB before any scroll**, against PLAN 9.1's 500 KB.
  - Images: 692 KB. All 17 `<video poster>` posters on the page download at once, because the poster attribute is
    not lazy, and they are the 720 px versions even for 121 to 154 px trays.
  - RSC prefetch: 156 KB, including /privacy, /terms, /plans, /pricing and /zeno payloads, which come from the menu
    and footer links.
  - V01.webm: 258 KB.
- **Fix:**
  1. Render `poster` only once the director marks the clip near the viewport (IntersectionObserver `rootMargin`
     about 1 viewport), and use `poster360` for any tray under 400 css px.
  2. Do not render the hero side stills (V06, V05) under 768 px (they load 82 KB and are not shown).
  3. Set `prefetch={false}` on footer, legal and menu links.
  - Whole-page scroll is 5.6 MB, inside the 12 MB budget.

### P2-1. Small text on phones
- 12 px "No card needed" and "Subscribe in the app" on /pricing. Raise to 13 or 14.
- 12 px day labels under the week strip on /plans/[key], left-aligned under centred circles: "Full / body A"
  wraps under "M". Centre the labels under their dots and raise them to 13 px, or abbreviate to "A / B / C" with the
  full name in the session list below.

### P2-2. Pricing price block on 375 and 390
- "a year / US$3.33 a / month" breaks after "a".
- Fix: use `white-space: nowrap` on "US$3.33 a month", or put the per-month line under the price.

### P2-3. Footer and inline link heights
- Footer links are 40 px tall, and the footer "Awekn, home" link is 28 px tall.
- "See all 25 sources" and "See every source" are 18 px tall standalone links, not inline in prose.
- Fix: give the standalone links `display: inline-block; padding-block: 13px` on coarse pointers, and set footer
  rows to `min-height: 44px`.

### P2-4. Empty space after the Plans references (home, 390)
- After the P0 fix, check the gap after "See all 25 sources". In this build it is about 200 px of black before the
  Library heading, on top of the section padding.

### P2-5. The Runners fanned stack is tiny on phones
- **Where:** home 3.9 at 390.
- **Problem:** three phones at about 80 px each. PLAN asks for "static stacks above and below the copy".
- **Fix:** on phones show two phones at about 150 px with less overlap.

### P2-6. Stand-in clips are visible on phones
- /features/runs plays V17 twice (V18 falls back to V17).
- /features/import shows the tracker clip V12 (the V23 stand-in) as its hero.
- On a phone each fills the screen, so the repeat and the mismatch are obvious. Record V18 and V23 before launch, or
  show a still from the right screen.

### P2-7. The menu dialog has no `aria-modal`
- The dialog lacks `aria-modal="true"`. It traps focus correctly, but VoiceOver on iOS may still swipe to content
  behind it.
- Fix: add `aria-modal="true"` and set `inert` on `main` and `footer` while it is open.

## Numbers (390, mobile UA, CDP throttled)
| Route | FCP | LCP (element) | TBT | First view | Full scroll |
|---|---|---|---|---|---|
| / | 688 ms | 688 ms (hero H1) | ~10 ms | 1,324 KB | 5.6 MB |
| /zeno | 660 ms | 1,596 ms (V06 poster) | ~8 ms | 853 KB | 1.1 MB |
| /features | 660 ms | 660 ms (lead) | ~6 ms | 860 KB | 3.4 MB |
| /features/workout-tracker | 660 ms | 1,080 ms (V01 poster) | ~19 ms | 839 KB | 2.3 MB |

CLS on mobile is 0.009 to 0.016 on every page with the pill, all of it from the nav pill (P1-3). Every other box is
stable.

## Verdict
Do not ship until P0-1 is fixed. It breaks the brief's media #1 and the Zeno section on every phone, on home, /zeno
and all nine feature pages. It is a one-rule CSS fix. After it, re-shoot 375 and 390, then do P1-1 to P1-5.
