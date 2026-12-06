# Hevy (hevyapp.com) study - for the Awekn v4 marketing site

Studied 2026-12-06 with headless Chrome (Playwright) at 1440x900 and 390x844 (iPhone UA).
Pages: home, /product/, /features/ (hub), /features/live-pr/, /features/workout-plan-generator/ (Hevy Trainer),
/features/hevy-chatgpt/, /features/strava-integration/, /reviews/, /compare/, /hevy-pricing-comparison/.
Screenshots: `docs/v4/study/hevy/` - `{page}-{width}-{NN}.png` = one viewport per step (90% overlap step),
`{page}-{width}-full.png` = full page, `motion-*` = frame sequences (150 ms apart), `interact-*` = hover/click states.
Raw computed-style dumps live in the session scratchpad only (not committed).
No cookie banner was shown to us (Complianz CMP, geo-gated); no sign-up or log-in was done.

## 1. Verdict in one paragraph

Hevy is not a design reference. It is a WordPress + Elementor site on a white ground with Inter, one blue
(#267FE8), checkmark bullet lists, grey card wells and static PNG/WebP phone composites. There is no video,
no scroll-linked motion, no entrance animation, no sticky header, and lazy images show raw spinners while
loading. What it IS a reference for: **message discipline and conversion structure**. Three-verb hero, store
badges above the fold, a huge social-proof number, feature order that mirrors the lifter's loop (log ->
progress -> community -> devices), and an enormous SEO surface (50+ feature pages, comparisons, guides).
Awekn should copy the structure and the restraint of words, and beat it completely on craft, motion and
"smart" (Zeno), which Hevy barely has.

## 2. Homepage anatomy (1440, top to bottom; y = page offset)

| # | y | Section | What it says | Layout | Motion |
|---|---|---|---|---|---|
| 0 | 0 | Header, 72 px, white, 1px hairline | Logo, Home / Product v / Articles v / Hevy Coach / About / Careers; right: "Log in" text link, "Sign Up" blue pill, language flag select | 1140 container, nav left of centre | Dropdowns: white, radius 10, shadow `0 0 6px rgba(0,0,0,.25)`, `0.3s ease-out` fade. NOT sticky (position relative). |
| 1 | 72 | Hero, 676 px | H1 stacked as three short lines: verb phrase / verb phrase (blue) / verb phrase. One-sentence sub (free, iOS + Android, routines, friends). App Store + Google Play badges (180x54). Hairline. Avatar stack + "#1 workout tracker, loved by 18M+ athletes" + 5 orange stars + "4.9 App Store & 4.9 Google Play (675,000+ ratings)". | 2 columns: copy left (~490 px), composite image right (519x586 WebP: two phones + a watch, a floating "set row" card breaking out of the phone frame) | None. Image is lazy-loaded so badges flash a spinner on first paint (motion-hero-load-0.png). |
| 2 | 748 | "Featured on" | Press/award logos: Apple Apps We Love, Men's Health, Lifewire, SI, Golden Kitty, Product Hunt, FT, Mirror... | Elementor image carousel, 5 visible (2 on mobile), 40 px gap | Autoplay every 4000 ms, 500 ms slide, infinite, pause on hover. Logos in full brand colour (noisy). |
| 3 | 1010 | Log workouts | H2 + one-line promise ("just works") + 5 check bullets (logging, routine planner, warm-up/drop/failure sets, rest timers, notes) | Image card left (459x469, bg #F3F4F7, radius ~12) / copy right | None |
| 4 | 1519 | Measure progress | "See how far you've come" + 6 bullets (charts, PRs, 1RM, exercise videos, custom exercises, history) | Mirrored (copy left, image right). Image = cropped phone + a floating chart card that overflows the phone | None |
| 5 | 2111 | Join the community | Follow + compete + 4 bullets | Image left: avatars + comment bubbles | None |
| 6 | 2630 | Apple Watch & WearOS | "Leave your phone in the locker room" + 3 bullets + link to watch faces | Copy left, two watches right | None |
| 7 | 3223 | Also on desktop | Web app: big-screen routines, progress, friends' workouts | Image left | None |
| 8 | 3782 | Mid CTA band | "The easiest way to stay consistent in the gym" + 2 badges | Full-bleed #F7F9FB band, centred | None |
| 9 | 4018 | Social proof | "More than 18 million athletes are on Hevy" + two rating blocks (4.9/5 390k+ App Store; 4.9/5 285k+ Google Play) + 3 review cards (stars, "x days ago", title, body, "by user", blue "Verified") + "See more" | 3-col cards, bg #F3F4F7-ish, radius 12 | None |
| 10 | 4829 | Need help? | Tutorials list: Get started / Get stronger / Features / About | Copy left, list card right with round arrow chips | Colour-only hover |
| 11 | 5368 | Our Guides | 6 split guides (3/4/5-day, bro, upper/lower, PPL) + "See all guides" | 3-col blog cards | Lazy spinners visible while scrolling (home-1440-07.png) |
| 12 | 6720 | Recent Articles | 6 article rows | 2-col thumbnail + title | Same |
| 13 | 7968 | Ready to get started? | Two product cards: Hevy App (personal) vs Hevy Coach (trainers), each with mock + CTA; Capterra 4.9 on Coach | 2-col cards bg #F7F9FB | None |
| 14 | 9279 | Footer | Product / Company / Resources / Splits / socials (IG, TikTok, X, Reddit, Strava club) / legal / status / sitemap | 4-5 cols | None |

Total height: ~9,500 px at 1440 and ~14,200 px at 390. Roughly 40% of the page is SEO content (guides, articles).

### Mobile (390)
Same order, single column, everything centred in the hero. H1 35/35 px (line-height 1.0), H2 34/40.8.
Header becomes logo + hamburger + a blue "Download" pill (radius 12, 12x20 padding) - the only header CTA on mobile
is the install, not sign-up (smart). Hero image moves BELOW the copy and badges. Press carousel shows 2 logos.

## 3. Other pages

- **/product/**: "Product" H1 + paragraph + "Rated 4.9 by thousands of lifters" + blue "Download App"; then Use Cases and Features
  blocks with stock gym photography (inconsistent with the mock-only homepage) and the shared "Ready to get started?" footer.
- **/features/** hub: hero copy names the three pillars explicitly - **workout logging, progress tracking, socializing**.
  Then a plain link directory by category: Progress Tracking (12), Workout Logging (15), Social (12), Coach (2),
  Settings & Extra (11, includes "Hevy Trainer", "Plugin for ChatGPT", "Connector for Claude", widgets). ~50 links, zero visuals.
- **Feature detail template** (every /features/x/): eyebrow "FEATURE" in blue caps, H1 34 px, paragraph, "Download App",
  emoji-star rating line, phone mock; then a table of contents, long how-to article (H2 32 / body 18/27),
  a three-pillar strip ("WORK OUT. TRACK PROGRESS. SOCIALIZE."), recent reviews carousel + "See More Reviews",
  FAQ accordion (+ icons, white rows on grey band), "OTHER FEATURES" grid of grey tiles (4 cols, radius ~10),
  then the shared CTA footer. Pure SEO landing pages - each targets a query ("workout plan generator", "live PR", "Strava integration").
- **Hevy Trainer** (their only "smart" feature): "a sophisticated algorithm" that generates programs from goals, schedule
  and equipment and adapts as you log. Presented as a long article with static screenshots; it is a Pro upsell, not a hero.
- **ChatGPT / Claude pages**: Hevy outsources intelligence to third-party chatbots via plugin/connector. No in-app coach.
- **Pricing**: there is no pricing page. `/hevy-pricing-comparison/` is a plain table vs 28 apps. Hevy Pro: $2.99/mo,
  $23.99/yr, $74.99 lifetime; free tier caps at 4 routines and 7 custom exercises; Pro adds advanced analytics + Trainer.
  Their angle is "cheapest on every billing cycle" plus "free tier includes more than most".
- **/compare/**: hub of head-to-head pages, "20+ categories, we name a winner, tie or depends". Very strong SEO + trust play.
- **/reviews/**: wall of store reviews.

## 4. Design system extracted (exact computed values)

- **Font**: Inter only (sans-serif fallback). Body 17 px / 25.5 px, colour #0A0A0A on #FFFFFF.
- **Type scale (desktop)**: hero H1 64/76.8, weight 600, tracking +1 px (loose for a display size, which reads cheap);
  section H2 48/57.6 w600 -0.5 px; watch/desktop H2 46/55.2; band H3 34/40.8 w600; lead/sub 18/23.4 w400 -0.4 px;
  card titles 18/27 w600; feature H1 34; article H2 32. **Mobile**: H1 35/35, H2 34/40.8.
- **Colour**: ink #191A1B (headings), #0A0A0A (body); blue #267FE8 (buttons, H1 line 2), link blue #1D83EA;
  greys #83898F / #69727D (meta), #CCD6DF (borders); surfaces #FFFFFF, #F7F9FB (bands), #F3F4F7 / #F2F4F7 (cards, secondary buttons);
  stars orange; check icons black circles; "Verified" blue. Green appears in screenshots (completed sets) - Awekn must not.
- **Radii**: 12 px buttons and image cards, 10 px dropdowns and tiles, 7 px small chips, 50% avatars/arrow chips.
- **Buttons**: primary bg #267FE8, white, 16 px w500, padding 14x20, radius 12, height 47-49, no shadow;
  secondary bg #F2F4F7 ink text, same metrics. Transition `all 0.3s ease` everywhere (Elementor default).
  Hover changed nothing measurable on Sign Up or the store badges (no lift, no shade, no scale).
- **Shadows**: essentially none; only the dropdown `0 0 6px rgba(0,0,0,.25)`.
- **Layout**: container max-width 1140 (content 1080 on some blocks, 1600 outer); 2-col 50/50 feature rows with
  459x469 image wells; section rhythm ~500-580 px per feature row with ~80 px vertical gaps; generous whitespace.
- **Motion census**: 0 CSS animations on the page. Transitions only `0.3s ease` colour/background. One autoplay logo
  carousel (4 s interval, 500 ms slide). No IntersectionObserver reveals, no parallax, no sticky elements, no video,
  no Lottie, no canvas. Frame sequences on scroll and hover returned identical hashes (nothing moves).
- **Media**: static WebP/PNG composites (768 px sources at 459 px render), `loading=lazy` on hero (a mistake: the LCP
  image is lazy). Press logos as coloured PNGs.
- **SEO**: title "Hevy - The #1 Workout Tracker & Gym Logger App"; meta description leads with "#1 free gym workout tracker
  & planner app for iOS and Android"; Yoast JSON-LD graph (WebPage, WebSite, Organization, BreadcrumbList); hreflang en-US / es / x-default;
  OG image; sitemap_index.xml; hundreds of exercise / guide / split / feature / comparison pages internally linked from header mega-menus and footer.

## 5. Message hierarchy (how few words, what comes first)

1. **Hero = 6 words** in three beats: do -> result -> feeling (log, get stronger, stay motivated). Blue on the middle (the outcome).
2. **One sentence** answers "what is it": free, platforms, routines, friends.
3. **Install before reading**: store badges sit directly under the sentence.
4. **Proof immediately**: a number (18M+), a rank (#1), stars, rating counts. Then press logos.
5. **Features in the lifter's loop order**: log -> measure progress -> community -> watch -> desktop. Each block = 2-4 word
   H2, one-line promise, 3-6 bullets of 2-5 words. No paragraph walls on the homepage.
6. **Proof again** (18M + reviews), then help, then content (SEO), then the fork (user vs coach), then footer.
Voice: plain, friendly, gym-native nouns (sets, warm-up, drop, failure, 1RM, PR, split, PPL, deload). Never clever, never "AI".
They talk to lifters as "athletes".

## 6. What makes it work (and what does not feel alive or premium)

Works: ruthless clarity, three pillars repeated everywhere, proof density, badges everywhere (hero, mid band, final cards),
floating UI fragments breaking out of phone frames (the set row and chart card) - the one genuinely good visual idea.
Does not feel premium: template look (Elementor grid, check-bullet lists), loose-tracked 600-weight Inter display,
saturated full-colour press logos, stock gym photos on /product/, spinners on lazy images, zero motion, no device
realism (flat renders), no dark mode, generic blue. Nothing on the page shows the product actually moving.

## 7. What Hevy does NOT have (where a smarter app leads)

- **No in-app AI coach.** "Smart" = a rules-based Trainer program generator (Pro) and plugins into ChatGPT / Claude.
  Awekn leads with Zeno: a coach that knows your history, logs from a sentence, builds phased splits and diets like a real coach,
  and confirms before it writes. This is the headline gap. (Never say "AI coach" - per brief; show Zeno doing it.)
- **No nutrition / diet / food tracking** at all. Awekn has the food engine, meal plans, macros.
- **No cardio / GPS / running.** Hevy only exports gym workouts TO Strava. Awekn records routes natively - the Strava-user second audience.
- **No steps, body-weight/health trend unification beyond basic measurements**; analytics are per-exercise charts + muscle splits + monthly report.
  Awekn can show cross-tracker analytics (training + food + cardio + body) in one place.
- **No powerlifting-specific mode** (meets, attempts, RPE-based peaking) or bodybuilding coaching phases.
- **No video / motion of the product** on the site; no dark premium look; no real pricing page; no interactive demo.
- **Weak hero imagery and slow LCP** (lazy hero, spinners). Easy to beat on performance.

## 8. Steal this (and how to adapt it to Awekn: pitch black, graphite, white type, #FF5712 only on the primary CTA, gold only for records, no green, no sheen)

1. **Three-beat hero headline** (do / result / feeling, 2 words each). Adapt: white on #000, display weight 600-650 with
   NEGATIVE tracking (-2% to -3%) and line-height 0.95-1.0 (Hevy's +1 px tracking is the cheap part). Emphasise the
   middle beat with brightness (white vs graphite #8A8A8E for the other lines), not a colour. "World's smartest gym and fitness app" as the eyebrow or sub.
2. **One-sentence "what it is" + badges directly under it.** Use official black App Store / Google Play badges with a 1 px
   #2A2A2A outline on black; the single orange #FF5712 pill is the primary CTA ("Get Awekn"), badges secondary.
3. **Proof cluster under the hero** (avatar stack + stars + rating count). Adapt: graphite text, white stars (gold is reserved for records),
   real numbers only. If the numbers are small, use a records-style proof ("1.2M sets logged") instead of user counts.
4. **Floating UI fragments that break out of the device** (Hevy's set row / chart card). Adapt: real Awekn components rendered
   in HTML/video over a dark device, a PR row wearing the gold record mark, a Zeno reply bubble, a route trace - each
   gently parallaxed (transform-only, 0.2-0.4 scroll factor) and with soft graphite shadows, no glow, no sheen sweep.
5. **Feature rows in the user's loop order, 2-4 word H2 + one line + max 4 bullets.** Adapt the order to Awekn's priority:
   Workout tracker -> Zeno -> Progress/records/analytics -> Food -> Cardio/GPS (Strava audience) -> Community -> Watch/Web.
   Replace check-bullets with a quiet hairline list or numbered mono labels; replace static images with looping muted
   `playsinline` screen videos (poster first frame, preload=metadata, play on intersection) - the "alive" quality from Mobbin.
6. **Three named pillars repeated everywhere** ("WORK OUT. TRACK PROGRESS. SOCIALIZE."). Adapt: Awekn's three (e.g. Train. Eat. Run. - coached by Zeno) as a recurring strip in footer CTAs and feature pages.
7. **Mid-page CTA band + final fork.** Keep the repetition of the install CTA at ~40% and 100% of the page; drop the Coach fork unless Awekn ships a trainer product.
8. **Mobile header CTA = install, not sign-up.** Copy exactly: logo, menu, orange "Get the app" pill.
9. **Review cards with source + recency + Verified.** Adapt: graphite #111 cards, radius 20, white text, stars white, "Verified" in graphite; auto-scrolling marquee at a slow 40-60 px/s, paused on hover, respecting reduced-motion.
10. **SEO machine**: one landing page per feature (eyebrow FEATURE, H1, how it works, FAQ accordion, reviews, other-features grid),
    `/compare/` head-to-head pages ("Awekn vs Hevy", "vs Strong", "vs MacroFactor", "vs Strava for lifters") with an honest
    winner/tie table, a pricing comparison page, split/guide library, exercise library, JSON-LD (Organization, SoftwareApplication with AggregateRating, FAQPage), hreflang.
    Build it in Next 16 with static generation; this is where Hevy's real traffic comes from.
11. **Honest pricing comparison table** - Awekn has a real paywall; publish a clean dark pricing page (monthly / yearly, free tier caps listed as plainly as Hevy does), plus a fair comparison page.
12. **Things NOT to copy**: Elementor grid look, full-colour press logos (render press marks monochrome white at 60% opacity),
    stock gym photos, lazy-loaded LCP image, spinners, blue links everywhere, emoji stars, green completed-set states,
    zero motion. Hevy proves the message structure; the craft has to come from Mobbin.
