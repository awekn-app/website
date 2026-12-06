# Study: mobbin.com/mcp (product launch page)

Studied 2026-12-06 in headless Chrome (Playwright, real scrolling, clicks, hovers), 1440x900 and 390x844. Cookie banner: "Deny" clicked. No sign up, no log in. Their copy, logos and assets are NOT to be reused; this file records patterns only.

Shots: `docs/v4/study/mobbin-mcp/`
- `d1440-vp-00..14.png`: every desktop viewport, top to bottom (page is 12,127 px tall).
- `m390-vp-00..14.png`: every mobile viewport (11,315 px tall). Overview: `sheet-m390-all.png`.
- `motion-<name>-<n>.png`: frame sequences (150-400 ms apart). Each has a contact sheet `sheet-<name>.png`:
  hero-load, header-scroll, hero-video, chat-reveal, marquee, mcp-toggle, sticky-tabs-scroll, tab-click-ecom, prompt-hover, prompt-menu, quote-scroll, scratch-flow, microdecision, dated-click, faq-open, footer-reveal, letter-drop, m390-menu.
- `hover-nav.png`, `hover-cta.png`.

---

## 1. The one-paragraph read

A light, almost colourless page (one ink colour `#141414`, one grey `#707070`, white, and 6-8% grey washes) that explains a technical product by **showing the product working**, never by describing its internals. Every section is: a 2-4 line headline, at most one line of support, then a big live artifact (a looping screen-recording, an animated chat transcript, a sticky scrolling gallery of real screens, a node-graph flow, a version dropdown). The word count is tiny; the artifacts carry the message. Motion is everywhere but quiet: blur-to-sharp reveals, a slow marquee, a name that cycles, icons that burst out of the final CTA, physics icons dropping in the footer. It feels alive because something is always gently moving in the viewport, and it feels premium because nothing is loud.

---

## 2. Section-by-section anatomy (desktop 1440)

| # | Section | What it says (paraphrased) | Layout | Motion / interaction |
|---|---|---|---|---|
| 0 | Header | Logo, 3 nav links, 2 social icons, divider, Log in | Sticky, `h-0` wrapper with 68 px nav, white @ 90% + `backdrop-filter: blur(24px)`, 1px bottom hairline `rgba(64,64,64,.08)` | A black pill CTA ("Connect") **appears in the header only after you scroll past the hero CTA** (shots `d1440-vp-00` vs `-01`). Nav links: active = ink, others grey `#707070`, hover goes to ink. |
| 1 | Hero | 3-line headline naming the pain ("what your agents are missing"), one 2-line sub with the hard number (600,000 screens), 2 pills, tiny caption "Available on Pro and Team plans" | Centred, headline 80/80 weight 652 tracking -0.6px, sub 20/26 weight 440 grey, max-w 400 for sub. Top padding 200 px | On load: title lines fade from opacity .15 + blur(8px) + 0.25em down, 0.5 s; supporting block 0.18 s later (blur 8, 12 px); the video frame rises 40 px from blur at 0.7 s; its grey surface behind at 1.35 s (`sheet-hero-load`). |
| 2 | Hero video | A real 18.3 s screen recording: a terminal-style agent chat asks for 3 KYC screens, the agent runs the tool, output builds into 3 phone screens + a pattern table, then a logo node-graph, ends on the brand mark in a black rounded square | 1045 px video (`aspect-video`, 2560x1440 mp4, `muted loop playsInline preload=metadata`, no `autoplay` attr: played by JS when in view), radius 20 20 0 0, sitting inside a 1125 px grey surface `rgba(64,64,64,.06)` radius 32, bottom cropped so the video looks like it rises out of the page | Loops forever. Under it: "Trusted by 2M+ ..." 14 px grey + a row of 12 overlapping 32 px avatar circles. |
| 3 | Problem -> demo | 4 short lines: they can code, they don't know what works, they guess, we fix that | Centred 44/48 headline, then a 1045 px "app window" card (white, 1px hairline, radius 24, three grey traffic-light dots) | **Simulated chat**: user bubble (black pill, white text) right; assistant name label left **cycles** ChatGPT -> Claude -> Codex -> v0 -> Cursor (nameIn/nameOut: 40 px slide + blur(4px), 0.7 s, ease `cubic-bezier(.19,1,.22,1)`); answer lines appear staggered (0.4 s, 1.0 s delays, 0.7 s each); a collapsible "Used ... integration >" row opens a JSON code block (`motion-mcp-toggle-4.png`); then an **infinite horizontal marquee** of result cards (phone screenshot + brand + 4-5 annotated insights whose lower items fade out via `mask-image: linear-gradient(#000 45%, transparent 95%)`), 48 s linear, paused when off-screen. |
| 4 | Scale | "Over N shipped screens. Now your agents can see them too." | 16-col grid. Left column sticky (`top:120px`) holds headline + 3 category headings as an accordion-like list (active 32/36 ink, inactive grey, hairline dividers) + one grey caption at the bottom. Right column scrolls a stack of 601x558 grey cards (radius 24), each with 2 real phone screens offset vertically | **Scroll-linked**: as each right card passes, the matching left heading turns ink and its description opens (color transition 0.3 s). Clicking a heading scrolls to its card (`sheet-sticky-tabs-scroll`, `sheet-tab-click-ecom`). Phone screens have soft bottom fade masks. |
| 5 | Ask anything | "Ask anything. Get real screens back." | 3x2 grid of 335x184 prompt cards: 1px hairline, radius 24, 20 px padding, prompt text 16/24 ink at top, copy icon bottom-left and "..." bottom-right | First card shows a dark glass tooltip "copy a prompt to try it yourself" with an x (blur 24 glass, radius 12). The "..." opens an "Open prompt in..." menu (list-in 0.42 s `cubic-bezier(.25,1,.5,1)`, 4 px rise). Turns visitors into users without a signup. |
| 6 | Testimonial | One quote, set in display size | Centred 44/48 headline-sized quote, 80 px round avatar, name 16 bold, role 16 grey | Reveal on scroll (blur-up). Nothing else on screen: a single voice treated like a headline. |
| 7 | Use cases | "When to reach for it" | 1 full-width card + 2 half cards, all white with hairline, radius 24 | Card 1: a **node-graph** (thin grey bezier connectors, small hollow port dots) from source app screens -> extracted pattern text -> your prompt + your style guide -> generated screen; the generated screen cycles variants. Card 2: A vs B phone screens with circular A/B badges (B in ink = chosen). Card 3: a dark glass **version dropdown** (Jul 2025 Latest check, Feb 2024, Oct 2022, Sep 2021, "Request update") over a phone screen: freshness shown as a UI control, not a claim. |
| 8 | Setup | "Set up in under a minute." + "One-click install. No API key." | Narrow 690 px column. "Step 1" / "Step 2" outlined chip labels (1px ink border, radius 8), 24/30 h3, grey beta notice bar, black pill. 5x2 grid of 128x100 tool tiles (hairline, radius 16, icon + label) | Tiles hover to grey wash. Plain and calm: the technical part is made to look trivial. |
| 9 | FAQ | 7 questions | 690 px column, each a grey-wash row `rgba(64,64,64,.06)` radius 16, 64 px tall, chevron right | Radix accordion, height slide 0.3 s ease-in-out. Also emitted as FAQPage JSON-LD (SEO). |
| 10 | Final CTA | "Your agents are guessing. They don't have to." + 2-line sub + 2 pills | `h:80vh; min 640; max 800`, z-index 2, white, **bottom corners radius 32** so it lifts off the footer | On entering view, ~12 app icons (80 px, squircle) **burst outward from behind the headline** to scattered positions (`sheet-footer-reveal` frames 0-3). |
| 11 | Footer | Wordmark, 3 link columns, legal row, socials | Dark `#141414`, sits **under** the CTA (`sticky bottom-0 z-1`) so it is revealed as the CTA scrolls away. A giant wordmark in `rgba(255,255,255,.06)` bleeds off the bottom | Each giant letter is a button ("drop app icons from the letter M"): click spawns icons that fall with physics and settle along the bottom edge (`sheet-letter-drop`). Pure delight, zero information. |

Mobile (390): same order, single column. Hero 44/48. Header shows logo + black CTA pill + hamburger at all times. Sticky gallery becomes stacked (card, then its heading + text). Prompt cards stack 1-up. Setup tiles 2-up. Menu = full-screen white glass sheet (blur 24), grouped lists (Products / Resources / Socials) at 20 px medium, grey group labels, full-width grey "Log in" pill pinned at the bottom (`motion-m390-menu-4.png`).

---

## 3. Design system (exact values)

**Type**: one variable font, "Saans" (`font-weight 100-900`, woff2, `font-display: swap`), with a metric-matched Arial fallback (`ascent-override 95.72%; descent-override 22.67%; size-adjust 99.25%`) so there is zero layout shift. `font-feature-settings: "calt" 0, "dlig", "ss07"`. Odd weights are deliberate: 652 for display, 456 for body-medium, 440 for hero sub.

| Token | sm (mobile) | md | lg (>=1200) |
|---|---|---|---|
| hero title | 44/48, 652, -0.4px | 60/60, 652, -0.6px | 80/80, 652, -0.6px |
| section title | 32/36, 652, 0 | 44/48, 652, -0.4px | 44/48, 652, -0.4px |
| final CTA title | 32/36 | 44/48 | 60/60, -0.6px |
| card title | 20/26, 600 | 24/30, 652 | 24/30, 652 |
| hero subtitle | 20/26, 440 | same | same |
| section subtitle / body-medium | 16/22, 456, +0.2px | same | same |
| body | 16/24, 400 | | |
| caption | 14/20, 456, +0.2px; 12/16 for fine print | | |

Note the pattern: **display tracks tight (-0.4 to -0.6px), small text tracks loose (+0.2px)**, line-height 1.0 on the largest sizes.

**Colour** (light theme, effectively monochrome):
- ink `#141414` (rgb 20,20,20): text, primary button, footer ground
- secondary text `#707070`; tertiary `#878787`, `#ADADAD`; icon grey `rgba(0,0,0,.47)`
- wash `rgba(64,64,64,.06)` (surfaces, FAQ rows, gallery cards); `rgba(64,64,64,.08)` (secondary button, hairlines, dividers)
- hover on primary `#262626` (rgb 38,38,38)
- glass: `rgba(38,38,38,.88)` dark tooltip / dropdown; header `rgb(255 255 255 / .9)` + blur 24
- footer giant letters `rgba(255,255,255,.06)` on `#141414`
- The only saturated colour on the page comes from the **content** (app screenshots, app icons). The chrome itself is colourless.

**Space**: section padding 80 / 120 / 160 px (sm/md/lg); section heading-to-content 40 / 64 / 80; hero top 128 / 160 / 200, hero bottom 40 / 64 / 80; final CTA padding 128 / 160 / 200. Grid: 16 columns at 1440 (68.75 px cols, 20 px gutters, 20 px side padding), max-width 1728, main content spans 12 cols = **1045 px**; narrow reading column (setup, FAQ) = **690 px**. Breakpoints 768 / 1200 / 1440 / 1728.

**Radius**: pill 9999 (all buttons, 44 px tall, 16 px side padding, 16/22 weight 600); card 24 (`--mk-card-radius`); big surface 32; inner tiles 16; tooltips 12; chips 8; phone screens `12.22% / 5.65%` (true device-proportional corner radius); app icons squircle 30%.

**Elevation**: almost none. Borders do the work: `1px solid rgba(64,64,64,.08)` or inset ring. Only shadows: video `0 8px 24px rgba(0,0,0,.04)`, one floating element `0 12px 80px rgba(0,0,0,.16)`, avatar stacks `0 0 0 2px #fff` ring.

**Motion tokens**:
- Signature ease: `cubic-bezier(.19,1,.22,1)` (expo-out) for reveals, 0.7 s. Also `cubic-bezier(.22,1,.36,1)` 0.72 s for enter, 0.56 s for exit; menus `cubic-bezier(.25,1,.5,1)` 0.42 s in, `cubic-bezier(.4,0,1,1)` 0.1 s out (exits ~4x faster than enters).
- Hover/press: colour-only, 0.15 s `cubic-bezier(0,0,.2,1)`. Tab heading colour 0.3 s.
- Reveal keyframes (the whole page uses the same idea): `from { opacity:0; filter: blur(8px); transform: translateY(40px) }` for surfaces; 12 px for supporting text; `opacity .15 + blur 8 + .25em` for headline lines. Small UI: blur 3px + 6 px.
- Loops: marquee 48 s linear (paused off-screen); colour ticker 180 s; caret blink 1.06 s.
- Every animation has a `prefers-reduced-motion: reduce` override to `none`, and the marquee has a reduced-motion class.

---

## 4. Why it feels alive and premium

1. **Real product, moving, in the first viewport.** The hero video is an actual screen recording, not a mockup illustration, loops 18 s, starts the moment it is visible. The product is the hero image.
2. **Simulated interaction instead of screenshots.** The chat demo types itself, the agent name cycles, a tool call expands to code, results scroll by. You watch the product think.
3. **Ambient, slow, background motion** (48 s marquee, cycling names, cycling generated screens) so the page is never static, but nothing demands attention.
4. **Blur-to-sharp reveals** instead of plain fades: they read as "coming into focus", which feels expensive. Same recipe everywhere = cohesion.
5. **Colourless chrome, colourful content.** All saturation lives in the evidence (real screens), so the evidence pops.
6. **One font, many precise weights**, tight display tracking, metric-matched fallback: typographic polish with no layout shift.
7. **Restraint in elevation**: hairlines and 6% washes, almost no shadows. Calm surfaces read as quality.
8. **Rewards for curiosity**: copy-prompt cards, the version dropdown, the A/B badges, the footer letters that drop physics icons. Small hidden delights signal craft.
9. **Endings matter**: the final CTA icon burst and the footer reveal (CTA card with rounded bottom lifting off a dark footer) make the end of the page feel designed, not trailing off.

## 5. Message hierarchy (how few words, what comes first)

1. **Pain, framed as a gap** (hero, 9 words): what your tool is missing.
2. **Proof number** in the sub (one hard figure).
3. **Show it working** (video) before any explanation.
4. **Social proof** as one line + faces (no logo wall).
5. **Problem restated as 4 tiny sentences**, then the demo that answers it.
6. **Breadth** (the big number again) shown via categories you scroll through.
7. **Try it now** (copyable prompts): conversion without commitment.
8. **One human voice** at display size.
9. **When to use it** as 3 concrete jobs, each with its own mini visual.
10. **Setup is trivial** (2 steps), FAQ for the doubters (and SEO).
11. **Restate the pain as resolved** + same 2 CTAs.

Word budget: headlines 4-12 words, one support line of ~20 words max, card titles 2-5 words, card copy 1-2 lines. No feature lists anywhere. Technical words appear only where the visual already made them obvious.

---

## 6. Steal this (and how to adapt it to Awekn: pitch black, graphite, white type, orange #FF5712 only on the primary CTA, gold only for records, no green, no sheen)

1. **Product-recording hero.** A real 15-20 s screen capture of the app (log a set -> rest timer -> PR moment -> Zeno reply), in an iPhone frame or a cropped rounded rect rising out of a graphite surface (`#0F0F10` on `#000`, radius 32, 1045 px). `muted loop playsInline preload="metadata"`, play via IntersectionObserver, pause off-screen, poster frame for reduced motion. On dark: the surface is a 4-6% white wash, not grey.
2. **Pain-first 3-line headline + one hard number.** e.g. a line about lifters guessing their progression, then one number in the sub (exercises in the library, foods verified, whatever is true). Write our own words; 80/80 display, -0.6px tracking, white; sub in `#8A8A8E`-ish grey.
3. **Two pills, one orange.** Primary pill `#FF5712` with near-black text or white (check contrast), 44 px, radius 9999; secondary pill = white 8% wash. The orange appears nowhere else in the chrome. Header CTA pill appears only after the hero CTA scrolls out, same orange.
4. **Simulated Zeno chat** instead of a "meet our AI" paragraph. A window card with a user bubble ("My bench stalled at 100 kg for 3 weeks"), Zeno answering in staggered lines (0.4 s, 1.0 s), a collapsible "Looked at your last 12 sessions >" row that expands to a small data block (sets, e1RM trend), then the card result (a plan change with Undo). Never call it "AI coach" on the page (house rule); no vendor names.
5. **Marquee of evidence cards** (48 s linear, paused off-screen, edge masks): real app screens (workout log, records, nutrition, cardio route) each with 3-4 one-line annotations whose lower lines fade via `mask-image`. Content in the screens carries colour; any record mark inside is gold; everything else stays monochrome.
6. **Sticky category scroller** (left sticky headline + headings, right column of screen cards) to showcase the tracker set in priority order: Workout tracker -> Zeno -> Records and analytics -> Nutrition -> Cardio/GPS (Strava crowd) -> Body/steps/sleep. Active heading white, inactive `#5A5A5E`, hairline `rgba(255,255,255,.08)` dividers, scroll-linked activation, click to jump.
7. **"Ask Zeno anything" prompt grid**: 6 hairline cards with real questions a lifter would type, copy icon + "open in app" menu. Converts curiosity into a download.
8. **Use-case cards with mini UI as the illustration**: (a) progression node-graph (your sessions -> pattern Zeno found -> new plan), thin graphite bezier connectors; (b) A/B "which variation" decision with the chosen badge in white; (c) a dark glass dropdown of time ranges (12 weeks / 6 months / 1 year / all time) over an analytics chart: shows depth of data as a control.
9. **One quote at display size** with an 80 px avatar, nothing else in the viewport.
10. **Two-step setup** ("Download" / "Import from Hevy or Strava") with outlined step chips and tiles for import sources; makes switching look trivial.
11. **FAQ as wash rows** (white 4-6% on black, radius 16, 64 px) + FAQPage JSON-LD.
12. **Final CTA lift-off + footer reveal**: CTA block in `#000` with bottom radius 32 over a graphite `#111` footer; giant "Awekn" wordmark at 6% white bleeding off the bottom. Replace the app-icon burst with plate/medal-free, monochrome objects (e.g. small graphite chips of real metrics: "142.5 kg", "5:12 /km") that drift out; keep it gold-free unless it is a record.
13. **Motion recipe**: one reveal (`opacity 0, blur 8px, translateY 40px` -> rest, 0.7 s `cubic-bezier(.19,1,.22,1)`), staggers 0.18 s, exits 0.1-0.2 s, hovers colour-only 0.15 s, full `prefers-reduced-motion` fallback. Conflict to resolve: the app rule "no card entrance motion, fade at most 150 ms" (feedback_no_card_entrance_motion) is for the app; decide explicitly whether the website follows it. If yes, keep blur-reveals only for headlines/hero surfaces and let cards appear in place.
14. **Type discipline**: one variable font, odd precise weights (e.g. 650 display / 450 body), display tracking -0.4 to -0.6px, small text +0.2px, metric-matched fallback via `next/font` `adjustFontFallback` to kill CLS.
15. **Elevation by hairline**, not shadow: `1px solid rgba(255,255,255,.08)` borders, 4-6% white washes, no glows, no sheen sweeps, no gradients on chrome.

Do not take: their light theme, their saturated third-party app icons as decoration, the mascot-free playful footer physics if it clashes with the restrained tone (a muted version is fine), and any of their wording.
