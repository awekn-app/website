# Mobbin study (mobbin.com, 2026-12-06)

Studied live in headless Chrome (Playwright, channel chrome) at 1440x900 and 390x844. Cookie banner denied. No sign-up, no login. Pages: home (8524 px tall at 1440), /pricing (7279 px), /customers (5381 px).

Evidence lives next to this file:
- `mobbin/home-1440-NN.png`, `home-390-NN.png`, `pricing-*`, `customers-*`: one shot per viewport, top to footer.
- `mobbin/motion/NN-name-K.png`: frame sequences (150-500 ms apart) for every moving thing.
- `mobbin/motion/sheets/*.png`: contact sheets of each sequence (fastest way to review motion).

We learn patterns only. No copy, logos or assets are reused.

---

## 1. Home page anatomy, section by section

Layout grid for every section: `max-width 1728px`, 16 columns, 20 px gutters, 20 px outer padding. At 1440 the content column is 1045 px wide (cols 2-15), left edge x=198. Section vertical rhythm is `padding 160px 0` (`py-section`), the hero and closing CTA use 200 px.

| # | Section | What it says | How (layout) | Motion |
|---|---|---|---|---|
| 0 | Nav | Logo, 3 links (MCP, Customers, Pricing), 2 social icons, Log in | Sticky, 0-height header wrapper, 68 px bar, links 16/600, 44 px tall hit areas | On scroll a 1 px bottom hairline appears and a black "Join for free" pill slides into the right side of the bar. Before scroll the bar is pure white with no CTA. |
| 1 | Hero | 3-line H1 "Where [icon] teams / and agents [icon] find / designs [icon] that work." then a 2-line gray sub, then 2 pills | Centered, `min-height: min(720px, 100svh - 80px)`, H1 80/80 weight 652 tracking -0.6px, `text-wrap: balance` | (a) Title lines reveal: `opacity .15, blur(8px), translateY(.25em)` to rest, 0.5 s. (b) Sub + buttons: `blur(8px) translateY(12px)` to rest, staggered. (c) After the words settle, three "slots" open between words (width animates, 260 ms `cubic-bezier(.16,1,.3,1)`), and 68 px app icons pop in with a spring overshoot keyframe: `scale .72 blur 7px` > `1.02` at 45% > `.995` > `1.001` > `1`, 440 ms. (d) Each icon is a button ("Show next icon") that cycles to another app's icon; they also auto-cycle every ~2-3 s. |
| 2 | Product video | A real recording of the product UI (search, categories, cards) | Light gray tray (r 32px, 40 px inset) holding a white app window (r 20 20 0 0, shadow `0 8px 24px rgba(0,0,0,.04)`). The window is 150% width and bleeds off the bottom/right, so it reads as "the real app, too big to fit" | `<video autoplay muted loop playsinline preload=auto>` MP4 starting at `#t=0.5`. Surface reveal `blur(8px) translateY(40px)` 0.8 s. |
| 3 | Logo wall | "Trusted by teams and agents at" + 5 logos | 14/456 gray label, logos in one row, gray monochrome | Logos swap in groups of 5 every ~3 s: each slot blurs out and the next logo blurs in, staggered left to right (see `04-logo-wall` sheet). Never a scrolling ticker on home. |
| 4 | Problem/solution | Black 44 px line "research took hours. Now, it's one search." then gray 44 px paragraph naming the pain (the screenshot folder) | Left-aligned at the content column, 2-tone type: black = claim, #707070 = the pain. No image | A live search field types queries ("Joyful onboarding|") with a blinking caret (`caretBlink`, 0-40% on, 50-90% off), and a full-bleed marquee of result cards drifts sideways under it (`k8DLgW_track`). The cards are real product screens with the app icon overlapping the card corner. |
| 5 | "One library for all your needs." | 6 product surfaces: Apps, Sites, Screens, Flows, Animations, UI Elements | Centered H2 44/48, then a 3x2 grid of 335 px cards, gray tray `rgba(64,64,64,.06)`, radius 32 px, 20 px gap, title 20/600 centered at the top of each card, media bleeding off the bottom edge | Every card is alive: Apps fans a stack of 3 app icons that re-deal every few seconds; Sites/Screens play short MP4s (`preload=none`, started only when in view, muted, no loop, sequenced so they cross-fade to the next clip); Flows pans a row of phone screens; UI Elements shows a toolbar with a moving selection. Mobile: one column, same cards. |
| 6 | Agents (MCP) | "Give your AI agents access to Mobbin." + "Connect MCP" + plan note + 5 agent logos | Split: copy left (cols 2-7), gray demo panel right (cols 9-15, r 32) | A scripted chat plays when in view: user bubble appears, then "Curating apps..." / "Gathering insights..." status with a spinner, then "Found 5 apps" and result phone screens slide up. ~4-5 s total, see `09-mcp-chat`. |
| 7 | Customers | "Trusted by teams that build world-class apps." + "Read stories" + 3 story cards | Section switches to the secondary background `rgba(64,64,64,.06)`. White cards 335x415, r 24, padding 40, logo top, headline 24/30 weight 652 at the bottom | Card hover: 0.3 s color/background ease-out. Mobile: becomes a swipe carousel with dot indicators. |
| 8 | Quote | Opening quote mark, 44 px quote, avatar + name/role at right | Same gray background, quote spans cols 2-10, attribution bottom-right | None, it lets the words breathe. |
| 9 | Vertical upsell (Finance+) | Gray 44 px question + black 44 px answer, 16 px sub, one gray pill | Centered copy flanked by two fanned stacks of large app icons (left and right) | Icon stacks drift with scroll (small parallax and rotation), soft drop shadows `drop-shadow(0 13px 45px rgba(0,0,0,.16))`. |
| 10 | Closing CTA | "Find what works. / Design what's next." 60/60 + founder origin line + the same 2 pills | `h: 80vh, min 640, max 800`, centered, white panel with **bottom radius 32 px** | The whole page is a white sheet with rounded bottom corners that slides up off a **sticky dark footer** (`sticky bottom-0 z-1`), a curtain reveal. |
| 11 | Footer | Wordmark, 3 link columns (Products/Resources/Company), legal row, socials | `#141414` ground, white 16/456 links, #ADADAD 14 px labels, "New" chips, giant wordmark in `#222` cropped at the bottom edge | Easter egg: each giant letter is a button "Drop app icons from the letter M"; clicking drops dozens of app icons that fall with physics and pile up along the bottom (`13-footer-letter-drop`). |

### /pricing
- Hero: H1 "Design like a Pro." 80/80, one gray line, a segmented pill toggle (Yearly / Quarterly, 0.2 s `cubic-bezier(.4,0,.2,1)`), and a single colored "Save 33%" (the only color on the page).
- Price change is an **odometer**: each digit rolls vertically with a slight blur when the toggle flips (`20-pricing-toggle-quarterly`).
- 3 plan cards side by side (335 px): the recommended plan is the filled gray tray with a black solid CTA and a "Popular" outline chip; the others are white with a hairline border and outline buttons. Feature list with check-in-circle icons, terms underlined with dotted lines (tooltips).
- "Used by leading design & product teams." over a **continuous logo marquee** (`_46enyW_marquee`, translate -50%, paused under reduced motion).
- Add-on block (copy left, grid of app tiles right).
- Comparison table: group headers (Content, Features, AI, Collaboration, Admin & security, Support, Other) are each `position: sticky; top: var(--navbar-height)` (68 px) so the Free/Pro/Team/Enterprise header always stays visible while scrolling.
- FAQ: 2-column, big left title "Frequently asked questions", right a stack of r-12 gray rows with chevrons, height animates 0.3 s `cubic-bezier(.33,1,.68,1)`.
- Prices are geolocated (we saw INR).

### /customers
- H1 is a 5-line left-aligned statement (80/80) with a category tab row under it (Featured, Fintech, AI, Consumer...), underline on the active tab.
- Featured story: full-width **grayscale photograph** card, r 24, white headline over the photo, logo top-left.
- Below: 3-up mix of story cards (logo top, headline bottom) and a quote card.
- "7,500+ teams reference Mobbin. / Some of them since 2018." in 2 tones, then the swapping logo row, then a **long table of customers** (logo, name, story title, category, "Read story >"), row hover = soft gray pill background.
- Closing CTA + same footer.

### Mobile (390)
- H1 drops to ~37/37 (fluid), H2 to 32/32, section padding to 80 px (hero 128 px), outer padding 20 px.
- Nav: logo + hamburger; after scroll the black "Join for free" pill appears beside the hamburger.
- Menu: full-screen white sheet over a blurred page (`backdrop-filter: blur(24px)`), grouped lists (Products / Resources / Socials) at 20 px, items stagger in with a blur-to-sharp fade, a full-width "Log in" pill pinned at the bottom (`27-mobile-menu-open`).
- Every grid becomes a single column; the story cards become a horizontal swipe carousel with dots; the Finance+ icon fans move above and below the copy.

---

## 2. Design system (exact values)

**Type**: one family, `saans` (variable, weights 100-900), fallback metric-matched. `-webkit-font-smoothing: antialiased`, `font-feature-settings: "calt" 0, "dlig", "ss07"`.

| Role | Size / line | Weight | Tracking | Color |
|---|---|---|---|---|
| H1 hero | 80 / 80 | 652 | -0.6px | #141414 |
| Closing H2 | 60 / 60 | 652 | -0.6px | #141414 |
| Section H2, statements, quote | 44 / 48 | 652 | -0.4px | #141414 or #707070 for the second tone |
| Card headline | 24 / 30 | 652 | 0 | #141414 |
| Card title / hero sub | 20 / 26 | 600 / 440 | 0 | #141414 / #707070 |
| Body | 16 / 22 | 456 | 0.2px | #707070 |
| Nav, buttons | 16 / 24 | 600 | 0.2px | #141414 |
| Labels, captions | 14 / 20, 12 / 16 | 456 | 0.2px | #707070 / #ADADAD |

Note the odd weights (652, 456, 440): variable font tuned off the 100-step grid. Headlines use `text-wrap: balance` or `pretty`. Mobile H1 ~37 px, H2 32 px.

**Color** (light theme): text `#141414` (rgb 20,20,20), secondary `#707070`, tertiary `#ADADAD`, surface tray `rgba(64,64,64,.06)`, button tray `rgba(64,64,64,.08)`, white cards `#FFF`, footer `#141414`, footer giant type `#222`. One accent only: a blue on "Save 33%". Everything else is grayscale; color comes only from the content (app icons, screenshots).

**Radii**: trays/sections 32px, cards 24px (`--mk-card-radius`), app window 20px top, FAQ rows 12px, small 8px, pills 9999px, app icons 20-30% (squircle approximations, also `12.22% / 5.65%` for phone screens).

**Shadow**: one: `0 8px 24px rgba(0,0,0,.04)`. Icons use `drop-shadow(0 9px 13.5px rgba(0,0,0,.04))` + `drop-shadow(0 13.5px 45px rgba(0,0,0,.16))`.

**Buttons**: 44 px tall pills, padding 0 16px, 16/600. Primary = solid #141414 with white text. Secondary = `rgba(64,64,64,.08)` tray with black text, optional trailing arrow. Never outlined on the marketing pages (outlined only on pricing secondary plans). Exactly two buttons max per block.

**Spacing**: section padding 160 px (desktop), 80 px (mobile); hero 200 / 128; H2 to content 64-80 px; card gap 20 px; card padding 40 px.

**Motion tokens**:
- Micro (hover color/bg/opacity): 150 ms `cubic-bezier(0,0,.2,1)`; cards 300 ms same curve.
- Reveals: 500-1000 ms, `cubic-bezier(.19,1,.22,1)` (expo-out) on opacity+transform; keyframes always combine `opacity` + `blur(8px)` + `translateY` (0.25em for titles, 12 px for supporting text, 40 px for surfaces).
- Springy pop: 440 ms keyframed overshoot (scale .72 > 1.02 > .995 > 1.001 > 1) with blur 7px > 0.
- Slot/width open: 260 ms `cubic-bezier(.16,1,.3,1)`.
- Accordions/height: 300 ms `cubic-bezier(.33,1,.68,1)`.
- Toggle: 200 ms `cubic-bezier(.4,0,.2,1)`.
- Every animation has a `prefers-reduced-motion` override that removes it and shows the end state.

**Media rules**: hero video `autoplay muted loop playsinline preload=auto` with a `#t=0.5` start offset (skips a blank first frame). All below-the-fold videos `preload=none`, no autoplay attribute, started by JS when in view and paused when out. No canvas, no Lottie: all motion is CSS keyframes, video and a bit of JS (the footer physics).

---

## 3. What makes it feel alive and premium

1. **Real product footage everywhere instead of illustrations.** Every card shows actual screens or a recording; the UI is the hero art.
2. **Something is always gently moving, but only one thing per viewport.** Hero icons cycle, then the video, then the logos, then the typing search, then the self-playing cards, then the chat. You never see two competing motions at once.
3. **Blur is the signature transition.** Things never just fade or slide; they come into focus (blur 8px > 0) while rising. It reads as "camera focus", expensive and calm.
4. **Springs with tiny overshoot on small objects only** (icons). Big blocks use slow expo-out. Physical, never bouncy.
5. **Grayscale chrome, color only from content.** The interface is invisible; the apps/screenshots provide the color.
6. **Huge type, few words, two tones.** 44-80 px headlines with tight tracking, and a gray second tone for the "pain" or the "question" next to a black "answer".
7. **Generous, consistent air.** 160 px between sections, 20 px gaps, 24-32 px radii repeated everywhere.
8. **Delight details that reward exploration**: clickable hero icons, the footer letters that drop icons, odometer prices, sticky table headers, the page-as-a-sheet lifting off the footer.
9. **Craft in the defaults**: balanced text wrapping, variable font weights, reduced-motion handled, lazy videos, metric-matched fallback font (no layout shift).

---

## 4. Message hierarchy (how few words, in what order)

1. **Promise** (H1, 7 words) + **proof number** in the sub ("600,000 screens, new every week").
2. **Show the product** (video) before saying anything else.
3. **Social proof** (logos, 6 words of label).
4. **Pain > fix** in 2 tones (a 2-line claim + a 3-line relatable pain), then show the fix working (live search).
5. **Breadth** (6 product surfaces, 1-word titles, zero body copy).
6. **New differentiator** (AI agents) with a working demo.
7. **Proof in depth** (3 stories with outcome headlines, 1 quote).
8. **Specialist upsell** (Finance+).
9. **Close** with a 2-line slogan + origin story in 2 sentences + the same 2 buttons.

Word count of body copy on the entire home page is under ~250 words. No section has more than 1 sentence of supporting text. Headlines carry the message; visuals carry the proof.

---

## 5. Steal this (adapted for Awekn: pitch black, graphite, white type, one orange #FF5712 only on the primary CTA, gold only for records, no green, no sheen)

Dark token mapping:
- Ground `#000`; raised tray `rgba(255,255,255,.04)` (Mobbin's `rgba(64,64,64,.06)`); button tray `rgba(255,255,255,.08)`; card on tray `#0E0E0E`/`#111`; hairline `rgba(255,255,255,.08)`.
- Text `#FFF`; second tone `#8A8A8A` (their #707070 role); tertiary `#5C5C5C`.
- Primary CTA = solid `#FF5712` pill with black or white text (the ONLY orange); secondary = graphite tray pill. Gold appears only inside record marks in product footage. No blue "save" accent: use white weight for "Save 33%".
- Footer: reverse the curtain. Page sheet is `#000` with bottom radius 32; the revealed footer is graphite `#0B0B0B` with a giant "Awekn" wordmark in `#161616`.

| # | Pattern | Awekn adaptation |
|---|---|---|
| 1 | **Inline icon slots in the H1** that open between words and pop in with a spring, cycling on click | "The world's smartest [icon] gym and fitness [icon] app." Slots hold monochrome 68 px glass tiles showing a barbell, the Zeno mark, a route line, a PR coin (gold only here). Click cycles: tracker, Zeno, cardio, nutrition, analytics. Keep the exact timings (260 ms slot open, 440 ms overshoot pop). |
| 2 | **Hero = real product recording** in a tray, oversized and bleeding off the edge | A screen recording of logging a set in the workout tracker (rest timer, set ticks, PR pop) in an iPhone frame or a cropped phone column on graphite. `autoplay muted loop playsinline preload=auto #t=0.5`, poster frame for first paint. |
| 3 | **Blur-focus reveal** (`opacity, blur(8px), translateY`) as the one entrance language | Use it for section headlines and surfaces only. Project rule: no card entrance motion beyond a 150 ms fade, so cards/lists appear in place; headlines and the hero get the blur focus. Always provide the reduced-motion end state. |
| 4 | **Two-tone statement** (black claim + gray pain) | "Every lift, run and meal. One app that understands all of it." in white, then the pain in `#8A8A8A`: "Hevy logs sets. Strava logs runs. A notes app logs meals. Nobody connects them." No competitor names in final copy if legal prefers; keep the shape. |
| 5 | **Live typing demo** (search with blinking caret, results drifting) | A Zeno chat field that types real prompts ("Build me a 4-day hypertrophy split", "Log 2 eggs and toast", "Why did my bench stall?") and answer cards/screens slide in. Caret blink keyframe 0-40% on / 50-90% off. |
| 6 | **"One library" grid of 6 living cards**, 1-word titles, no body text | Priority order: Workout tracker, Zeno coach, Analytics, Cardio GPS, Nutrition, Records. Each card plays a 3-6 s muted clip only while in view (`preload=none`, IntersectionObserver play/pause). Graphite trays r 32, media bleeding off the bottom. |
| 7 | **Scripted agent chat demo** in a split section | The Zeno section: copy left ("A coach that knows every rep you've logged."), right panel plays: user asks, status lines ("Reading 14 weeks of training...", "Checking recovery..."), then the answer card + a proposed split. Use their status-line rhythm (~1 s per step). |
| 8 | **Logo wall that swaps by blur, not a ticker** | For proof without big-brand logos: swap press quotes, App Store rating, user counts, or importer logos (Hevy import, Apple Health, Strava-style GPX) in groups, blurred cross-swap every 3 s. |
| 9 | **Stories as outcome headlines** on cards (logo top, 24 px headline bottom) + one big quote | Athlete stories: "How a natural lifter added 40 kg to his total in 9 months." Grayscale portrait photography (their customers page uses grayscale photos, a perfect fit for monochrome). |
| 10 | **Vertical upsell flanked by fanned icon stacks with parallax** | Strava runners section: "Run too? Your runs live here." flanked by stacks of route cards / split cards on graphite instead of app icons. |
| 11 | **Odometer price roll on plan toggle** + sticky comparison headers + FAQ with 300 ms height | Pricing page: Monthly/Yearly toggle, digits roll; comparison table groups (Tracking, Zeno, Analytics, Cardio, Nutrition, Social) each sticky under the nav; Pro card is the filled graphite tray with the orange CTA, Free is the outline card. |
| 12 | **Page-as-sheet curtain reveal of a sticky footer** + playful footer easter egg | Clicking the giant "Awekn" letters drops plates (monochrome 20/15/10 kg discs) that stack with physics. Respect reduced motion (static). |
| 13 | **Nav gains the CTA only after scroll** + 1 px hairline | Before scroll: logo, Features, Zeno, Pricing, Log in. After 40 px scroll: hairline + orange "Get Awekn" pill slides in. Mobile: hamburger opens a full-screen black sheet over `backdrop-filter: blur(24px)` with staggered blur-in links and a full-width pill at the bottom. |
| 14 | **System discipline**: one variable font with tuned weights (652/456), 4 type sizes on the page, 1 shadow, 2 radii families, 2 button styles, 160 px section rhythm | Pick one variable grotesk with ss/alt sets; set headline weight ~650, body ~450, tracking -0.6px at 80 px; reuse exact steps (80/60/44/24/20/16/14). |

### Do not copy
- Their light theme, the blue accent, the colorful app icons as decoration (our color is content only: user footage, gold records).
- Brand names, copy, the "M" letterforms, the icon-dropping physics assets.
- Third-party app icons in the hero slots; use Awekn's own feature glyphs.

### Priority order for the Awekn home (drawn from this study)
Hero (promise + icon slots + tracker recording) > proof row > pain/fix two-tone + Zeno typing demo > 6 living feature cards (tracker, Zeno, analytics, cardio, nutrition, records) > Zeno split demo > Runners section (Strava audience) > athlete stories + one quote > pricing teaser > closing slogan > curtain footer.
