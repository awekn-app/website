# v4 QA: performance and correctness (2026-12-06)

Branch `v4` at 57ae5ef, worktree `~/awekn-website/.claude/worktrees/v4` (not edited). `next build` + `next start --port 3422`.
Tools: Lighthouse 13.7 (mobile + desktop), headless Chrome (puppeteer-core) scroll/keyboard/a11y-tree runs, curl crawl of every internal link.

## Scoreboard

| Page | Mobile perf | Mobile LCP | Desktop perf | CLS | A11y | BP | SEO |
|---|---|---|---|---|---|---|---|
| / | 100 (rerun; first run 82 from TBT noise under machine load) | 1.1 s | 100 | 0.001-0.015 | 96 | 96 | 100 |
| /zeno | **80 (twice)** | **5.6 s** | 100 | 0.001 | 96 | 96 | 100 |
| /features/workout-tracker | 100 | 1.1 s | 100 | 0 | 96 | 96 | 100 |
| /features/runs | 100 | 1.1 s | - | 0 | - | - | - |
| /pricing | 100 | 1.1 s | 100 | 0.003 | 96 | 96 | 100 |

Home JS: 654 KB raw / 204 KB gzip (mostly React/Next runtime; no animation libraries). HTML 190 KB (30 KB gzip).
Crawl: 55 internal URLs, all 200; 92 assets all 200; no broken internal links. 404 returns 404. Redirects: `/app` 307 to `https://app.awekn.com/`, `/app/` 308 to `/app` then 307, `/login` `/signin` `/sign-in` 307 to `app.awekn.com/sign-in`. Videos: 22 clips, all faststart H.264 + VP9, 720x1566; at most 2 play at once; offscreen clips `preload="none"`; reduced motion plays nothing and holds every heading visible.

## Findings (most severe first)

### HIGH-1 Privacy policy does not disclose Zeno or its AI processor, and describes an AI moderation that no longer exists
- Where: `/privacy` (content carried over unchanged from the old site; last updated October 11, 2026).
- Repro: `curl -s localhost:3422/privacy | grep -ci anthropic` gives 0. The body never describes Zeno or the AI model provider. Yet `/zeno` says Zeno reads "every set, meal and weigh-in" before it answers. The processor table also lists **OpenAI (automated content moderation)**. In the app, `supabase/functions/moderate-content/index.ts` reads "local rules, no AI, 2026-11-27".
- Impact: health and fitness data goes to an undisclosed third party, which is a GDPR Art. 13/28 gap and an App Review risk. The policy lists a processor that is not used. The site is now built around Zeno, so this is the legal page people will check.
- Fix: add Zeno (the data sent, the provider, the region, retention, no training) and remove the OpenAI moderation row and paragraph. Also check for other undisclosed flows, such as the Telegram founder signup alerts.

### HIGH-2 Legal pages set their canonical URL to the home page
- Where: `/privacy`, `/terms`, `/delete-account`, `/reset-password`, all set `<link rel="canonical" href="https://awekn.com">`.
- Cause: `src/app/layout.tsx` sets `alternates: { canonical: SITE }` in the root metadata, so every page that does not override it inherits the home canonical.
- Impact: Google treats these pages as duplicates of the home page and can drop them from the index. Apple and Google need the privacy and delete-account URLs to be reachable and indexable.
- Fix: remove the canonical from the root layout and set it per page, or give each of these pages its own `alternates.canonical`. Their og:title and twitter tags also show the home headline.

### MEDIUM-1 /zeno mobile LCP is 5.6 s (Lighthouse perf 80, reproduced twice)
- Repro: `npx lighthouse http://localhost:3422/zeno` (mobile preset). The LCP element is the hero `<video poster=/v4/poster/V06.webp preload=auto>`. The `lcp-discovery-insight` check fails with "fetchpriority=high should be applied".
- Cause: only the home page emits `<link rel="preload" as="image" fetchPriority="high">` for its hero poster. `/zeno`, `/features/*` and other `ScreenVideo priority` heroes do not. The /zeno hero clip V06.webm is 690 KB, against 265 KB for the home V01.
- Fix: emit the poster preload with high priority on every page with a `priority` ScreenVideo. Consider a shorter or lighter V06 for the hero, or start the hero video only after the poster has painted.

### MEDIUM-2 No branded 404 page
- Repro: `curl localhost:3422/nope`. This serves the stock Next.js page ("404: This page could not be found.", inline-styled h1), with no nav, footer or way back. It also has two conflicting robots metas: `noindex` from Next and `index, follow` from the root layout.
- Fix: add `src/app/not-found.tsx` in the v4 shell, with links to Features, Zeno, Plans, Pricing and the App Store, and keep only the `noindex` robots meta.

### MEDIUM-3 Static media is served with `Cache-Control: public, max-age=0`
- Repro: `curl -I localhost:3422/v4/video/V01.webm` and `/v4/poster/V01.webp`. Each return visit revalidates every clip and poster (304 round trips). A full mobile scroll of `/` requests 24 video files totalling about 7 MB on first visit.
- Fix: in `next.config.ts` `headers()`, give `/v4/video/:path*` and `/v4/poster/:path*` a long max-age, such as `public, max-age=31536000, immutable`, and put a version or hash in the file names (or `media.generated.ts` URLs) when a clip is re-recorded.

### MEDIUM-4 Pricing cards clip at a 320 px viewport
- Repro: at 320x640 on `/pricing`, two `.Pricing-module__card` boxes run from 20 to 324 px. The right border and radius are cut off by `overflow-x: clip` (screenshot taken).
- Fix: use `min-width: 0` or `max-width: 100%` on the card grid or cards, or reduce the side padding below 360 px.

### LOW-1 The hero video downloads under reduced motion and Save-Data
- In `ScreenVideo.tsx`, `preload={priority && i === 0 ? "auto" : "none"}` ignores `autoplayAllowed()`. Under `prefers-reduced-motion: reduce`, V01.webm (or V06 on /zeno) is still fetched in full but never plays.
- Fix: render `preload="none"` (the poster only) when autoplay is not allowed. Server-side this is not known, so set `preload="metadata"` and upgrade it in the effect.

### LOW-2 The nav pill animates layout and still slides under reduced motion
- The `.pill` transition animates `grid-template-columns` and `margin`, which are not composite-only. Lighthouse "non-composited-animations" flags 4 elements. Every page logs a run of small layout shifts from `Nav-module__right`/`pill` when the hero CTA leaves the view, about 0.009 to 0.02 in total, including under reduced motion (0.0041 per toggle).
- Fix: animate `transform`/`opacity` only (reserve the pill's width, or position it absolutely), and gate it with `prefers-reduced-motion: no-preference`.

### LOW-3 Lighthouse contrast failures on every page from the reveal start state
- Headings start at `opacity: .15; filter: blur(8px)` (`tokens.css` `html.js [data-reveal]:not([data-in])`). Below-the-fold headings audit at 1.38:1 and TwoTone grey spans at 1.15:1. This is transient for people, but it pins accessibility at 96 for every page in Lighthouse, PSI and Search Console.
- Also a real failure: on `/pricing`, the "no" glyphs `.Pricing-module__no` are #5c5c63 on black (3.16:1). They are aria-hidden, but sighted people read them as table data. Raise them to at least 4.5:1, or make sure the meaning is also in text.

### LOW-4 /download is an orphan page
- `/download` is only in `sitemap.xml` and `routes.ts`. No page links to it, so the crawl never reached it. Either link it (footer, or the desktop QR CTA) or drop it from the sitemap.

### LOW-5 /reset-password is `index, follow`, with its canonical set to the home page
- `robots.txt` disallows it, but the page itself says `index, follow` and has the home canonical. Set `robots: { index: false }` on that route.

### LOW-6 Vercel Analytics and Speed Insights scripts error off Vercel
- Every page logs 4 console errors locally: a 404 and a MIME refusal for `/_vercel/insights/script.js` and `/_vercel/speed-insights/script.js`. This is expected outside Vercel, but it fails Lighthouse "errors-in-console" (best practices 96). Render `<Analytics/>` and `<SpeedInsights/>` only when `process.env.VERCEL` is set.

### LOW-7 Hero headline buttons change content every 3.2 s without a pause control
- The two feature tile buttons inside the `<h1>` change their accessible name every 3.2 s. They pause only on hover or focus. WCAG 2.2.2 asks for a pause mechanism for auto-updating content that lasts more than 5 s. The marquee also pauses only on hover or focus.
- Fix: make the tile key also stop the cycle, or add `aria-live="off"` plus a visible pause. Treat the marquee the same way, or keep it decorative and `aria-hidden` (it already uses `inert` on the duplicate group).

### NIT-1 Video keys all read "Play video" or "Pause video"
- Ten identical button names on `/` (WCAG 2.4.6). Include the clip label, for example "Pause video: Records, caught live".

### NIT-2 Carousel slide labelled as a role=group figure
- Lighthouse "agent-accessibility-tree" flags `<figure role="group" aria-roledescription="slide">` (ARIA role not allowed on figure). Use a `div` for the slide, with a figure inside it.

### NIT-3 Label-content mismatch
- `/features/workout-tracker`: `<a href="/science#ref-1" aria-label="the RTS RPE chart">` has visible text "1", which fails WCAG 2.5.3. Use `aria-label="Source 1: the RTS RPE chart"`.

### NIT-4 Posters are larger than they display
- Lighthouse image-delivery finds about 330 KB saveable on mobile `/`. The 720x1566 posters display at about 260 css px. Add a `srcset` with the existing `-360` posters and a 540 px size.

### NIT-5 Lowercase "awekn" in legal copy
- Privacy has "awekn" 137 times and terms 107 times. The brand rule is "Awekn" in Apple-facing text. Meta descriptions for /privacy, /terms and /delete-account also say "awekn".

### NIT-6 OG images are text only
- Every OG card is the A mark with a title on black (1200x630, valid, under 55 KB). They are correct, but they show no app screen. A screen still per page would match the site.

## Passed
- Every internal link and asset returns 200. The sitemap lists 49 URLs, all 200. `robots.txt` is valid.
- Every indexable marketing page has a unique title, description, self canonical, og:image (1200x630 PNG with alt), twitter `summary_large_image`, `lang="en"`, exactly one h1, and JSON-LD (SoftwareApplication with US$7.99 and US$39.99 offers, Organization, WebSite, FAQ).
- Pricing copy matches the app (`lib/freemiumLimits.ts`: 60-day window, 3 splits).
- Keyboard: the skip link is first and moves focus to `<main id="main">`. All focusables show a 2 px white outline. The mobile menu is a modal `<dialog>`: focus stays inside after 30 Tabs, Escape closes it and returns focus to "Open the menu".
- Reduced motion: no video autoplays, no element is left hidden (`[data-reveal]:not([data-in])` is 0), the hero tiles are static, the marquee stops, and a global rule cuts transitions and animations.
- Video director: at most 2 clips play, and they pause when off screen or the tab is hidden. Offscreen clips do not preload. Save-Data and 2g are respected for autoplay.
- No horizontal page overflow at 320 or 390 px (the only exceptions are the pricing card clip and the privacy table, which sits in an `overflow:auto` wrapper).
- CLS is at most 0.02 everywhere. Desktop LCP is 0.3 s everywhere.
