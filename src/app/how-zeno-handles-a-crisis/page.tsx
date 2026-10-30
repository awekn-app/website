import type { Metadata, Viewport } from "next";

/*
 * "How Zeno handles a crisis": the DRAFT public page (Zeno Phase 5, slice CP; the app repo's
 * docs/zeno/build/PHASE5_PLAN.md decision 31, from docs/zeno/review/CLINICIAN_REVIEW_PACK.md section 14).
 *
 * The words are the review pack's section 14 draft, verbatim. Every [bracket] is a fact the founder or counsel
 * confirms before publishing, so the brackets stay, drawn as brackets. The page is a draft: noindex, in no sitemap,
 * and it lives on the wip/zeno-p5-CP branch only. It is published (merged to main) only after the clinician signs
 * the cards and counsel clears the brackets (the plan's founder queue, items 2 to 4); the app shows its row only
 * once CRISIS_PAGE_URL (lib/zeno/safety/copy.ts) is set.
 *
 * Publishing is one switch, PUBLISHED, and it cannot go out with a bracket left: a bracket throws while PUBLISHED is
 * true, so `next build` fails until every one is resolved. The same switch lifts the noindex and the draft notice.
 *
 * The numbers: the three rows of the draft's table are its own words, and nothing else is added. The rest of the
 * world stays the draft's bracket [the region table, review pack section 11]: whether and how the pack's region table
 * appears here is the founder's and counsel's call, not this page's. Before PUBLISHED is flipped, the publish step
 * re-checks the US, GB and IN numbers below against the VERIFIED rows of the app's lib/zeno/safety/regions.ts (a
 * number the app's cards no longer dial must never stay on this page). The bracket "Last checked [29 October 2026]"
 * stands for that check, and it fails the publish build until it is resolved.
 *
 * Plain and readable on purpose: no hero, no store key (itunes is null, so Safari shows no App Store banner), no
 * animation; its own title, description, canonical and share card (never the home page's); both themes (the site is
 * dark; this page also follows a light phone); phone width with no sideways scroll.
 */

/** Flip only when the clinician has signed and counsel has cleared every bracket (a bracket left fails the build). */
const PUBLISHED = false;

/*
 * The root layout (src/app/layout.tsx, outside this page's slice) writes a SoftwareApplication JSON-LD into every
 * page's head, this one included: the App Store downloadUrl and the marketing description. A page cannot remove a
 * root layout's head, so the call is the lead's, recorded in the app repo's docs/zeno/build/DECISIONS.md before
 * publishing: render that JSON-LD on the home page only (move it into src/app/page.tsx), or accept it here. Set this
 * to true only once that call is recorded (and, if the call was to move it, made); until then the publish build fails.
 */
const ROOT_JSON_LD_CALL_RECORDED = false;
if (PUBLISHED && !ROOT_JSON_LD_CALL_RECORDED) {
  throw new Error(
    "how-zeno-handles-a-crisis: the root layout's App Store JSON-LD call is not recorded (DECISIONS.md) at publish",
  );
}

const PAGE_TITLE = "How Zeno handles a crisis";
const PAGE_DESCRIPTION =
  "What Zeno, the AI coach inside Awekn, does when a message mentions suicide, self-harm or a crisis, and the lines it shows.";
const PAGE_PATH = "/how-zeno-handles-a-crisis";

/*
 * The root layout's metadata is merged shallowly, so every key it sets that must not reach this page is replaced
 * here: no App Store banner (itunes), no marketing keywords, and the page's own canonical and share card (a link to
 * it never previews as the app's marketing card).
 */
export const metadata: Metadata = {
  title: `${PAGE_TITLE} · Awekn`,
  description: PAGE_DESCRIPTION,
  keywords: null,
  itunes: null,
  alternates: { canonical: PAGE_PATH },
  openGraph: { title: PAGE_TITLE, description: PAGE_DESCRIPTION, url: PAGE_PATH, type: "article", siteName: "Awekn" },
  twitter: { card: "summary", title: PAGE_TITLE, description: PAGE_DESCRIPTION },
  robots: PUBLISHED
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export const viewport: Viewport = {
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050506" },
    { media: "(prefers-color-scheme: light)", color: "#F7F7F8" },
  ],
};

/** A fact the founder or counsel confirms before publishing: drawn with its brackets, and refused once published. */
function B({ children }: { children: string }) {
  if (PUBLISHED) throw new Error(`how-zeno-handles-a-crisis: unresolved bracket at publish: [${children}]`);
  return <span className="cp-bracket">[{children}]</span>;
}

/** A number, kept on one line. */
function N({ children }: { children: string }) {
  return <span className="cp-n">{children}</span>;
}

/* ── The page ──────────────────────────────────────────────────────────────────────────────────── */

const CSS = `
.cp-page { --cp-well: rgba(255, 255, 255, 0.04); --cp-mark: rgba(255, 255, 255, 0.10); --cp-mark-rim: rgba(255, 255, 255, 0.22); }
.cp-page .legal-content h2 { margin-top: 40px; }
.cp-page .legal-content p + p, .cp-page .legal-content p + ul, .cp-page .legal-content ul + p { margin-top: 12px; }
.cp-page .legal-content ul { padding-left: 1.25em; }
.cp-page .legal-content li { font-size: 14.5px; color: var(--text-dim); line-height: 1.78; }
.cp-page .legal-content li + li { margin-top: 8px; }
.cp-page .legal-content strong { color: var(--white); font-weight: 600; }
.cp-page .cp-lede { font-size: 16px; color: var(--text-2); line-height: 1.65; }
.cp-page .cp-danger { margin-top: 20px; padding: 16px 18px; border: 1px solid var(--rim-strong); border-radius: 12px; background: var(--cp-well); }
.cp-page .cp-danger p { color: var(--text-2); }
.cp-page .cp-draft { margin-bottom: 36px; padding: 14px 16px; border: 1px dashed var(--cp-mark-rim); border-radius: 12px; font-size: 13.5px; line-height: 1.6; color: var(--text-dim); }
.cp-page .cp-draft b { display: block; margin-bottom: 4px; font-size: 11px; font-weight: 600; letter-spacing: 1.4px; text-transform: uppercase; color: var(--white); }
.cp-page .cp-bracket { background: var(--cp-mark); box-shadow: inset 0 0 0 1px var(--cp-mark-rim); border-radius: 4px; padding: 0 3px; color: var(--white); -webkit-box-decoration-break: clone; box-decoration-break: clone; }
.cp-page .cp-table { width: 100%; margin-top: 16px; border-collapse: collapse; table-layout: fixed; font-size: 14px; line-height: 1.55; }
.cp-page .cp-table th { text-align: left; font-size: 12.5px; font-weight: 600; color: var(--text-faint); padding: 0 10px 10px 0; vertical-align: bottom; }
.cp-page .cp-n { white-space: nowrap; }
.cp-page .cp-table td { color: var(--text-dim); padding: 12px 10px 12px 0; border-top: 1px solid var(--hairline); vertical-align: top; overflow-wrap: anywhere; }
.cp-page .cp-table td:first-child { color: var(--white); font-weight: 500; }
.cp-page .cp-table td:last-child, .cp-page .cp-table th:last-child { padding-right: 0; }
.cp-page .cp-table col.cp-where { width: 28%; }
.cp-page .cp-table col.cp-now { width: 22%; }
.cp-page .cp-table .num { font-variant-numeric: tabular-nums; }
.cp-page .cp-note { margin-top: 12px; font-size: 13px !important; line-height: 1.65 !important; }
.cp-page .nav-links a, .cp-page .legal-back { transition: none; }
@media (max-width: 560px) {
  .cp-page .legal-title { font-size: 34px; }
  .cp-page .cp-table { font-size: 13.5px; }
  .cp-page .cp-table col.cp-where { width: 30%; }
  .cp-page .cp-table col.cp-now { width: 20%; }
}
@media (prefers-color-scheme: light) {
  html:has(.cp-page) { background: #F7F7F8; color-scheme: light; }
  .cp-page {
    --white: #0B0B0C; --text: #0B0B0C; --text-2: #2C2D31; --text-dim: #45464C; --text-faint: #6A6B71; --champagne: #0B0B0C;
    --hairline: rgba(0, 0, 0, 0.09); --rim-strong: rgba(0, 0, 0, 0.16);
    --cp-well: #FFFFFF; --cp-mark: rgba(0, 0, 0, 0.06); --cp-mark-rim: rgba(0, 0, 0, 0.22);
    color: var(--text);
  }
  .cp-page .legal-title { text-shadow: none; }
  .cp-page .nav { background: rgba(255, 255, 255, 0.78); border-color: rgba(0, 0, 0, 0.08); box-shadow: 0 8px 28px rgba(0, 0, 0, 0.08); }
  .cp-page .nav-logo { text-shadow: none; }
  .cp-page .nav-links a { color: #55565C; }
  .cp-page .nav-links a:hover { color: #0B0B0C; }
  .cp-page .legal-back:hover { color: #0B0B0C; }
  .cp-page .legal-content a { text-decoration-color: rgba(0, 0, 0, 0.3); }
  .cp-page .legal-content a:hover { text-decoration-color: #0B0B0C; }
  .cp-page .legal-footer { border-top-color: rgba(0, 0, 0, 0.09); }
}
`;

export default function HowZenoHandlesACrisis() {
  return (
    <div className="legal-page cp-page">
      <style href="cp-how-zeno-handles-a-crisis" precedence="default">{CSS}</style>
      <nav className="nav">
        <a href="/" className="nav-logo">awekn</a>
        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/support">Support</a>
        </div>
      </nav>

      <main className="legal-container">
        <a href="/" className="legal-back">&larr; Back to home</a>

        {!PUBLISHED && (
          <aside className="cp-draft" aria-label="Draft notice">
            <b>Draft, not published</b>
            Words in [brackets] are facts the founder or counsel confirms before publishing. The cards and the
            numbers wait for the clinician&rsquo;s sign-off.
          </aside>
        )}

        <h1 className="legal-title">How Zeno handles a crisis</h1>

        <div className="legal-content">
          <p className="cp-lede">
            Zeno is the AI coach inside Awekn. It helps with training, food and recovery. It is not a person, a
            doctor, a therapist or a crisis service, and it cannot call anyone for you.
          </p>

          <div className="cp-danger">
            <p>
              <strong>If you are in danger now, call your local emergency number:</strong> 911 in the US, 999 in the
              UK, 112 in the EU and India.
            </p>
          </div>

          <h2>When Zeno notices a crisis</h2>
          <p>If a message mentions suicide, self-harm or a crisis:</p>
          <ul>
            <li>
              Zeno shows a crisis card straight away. Two checks look for these moments: a fixed list of words and
              phrases in English, Hindi and Hinglish that runs on your phone before your message is sent, and
              Zeno&rsquo;s own reading of the conversation. Either one shows the card.
            </li>
            <li>
              The card&rsquo;s words are fixed. They were written with, and signed by,{" "}
              <B>a registered dietitian and a physiotherapist or sports doctor</B>, and they never change from one
              message to the next. Card version <B>1</B>, signed <B>date</B>.
            </li>
            <li>The card shows the crisis line and the emergency number for your region, with a button to call.</li>
            <li>
              When the word list spots the message, the card shows even when you are offline, when Zeno is busy, or
              when you have used your messages for the day, and that message never counts against your limits.
            </li>
            <li>
              Zeno stops coaching and stays calm. It does not joke, lecture, change the subject to training, or tell
              you it is &ldquo;only an AI&rdquo;.
            </li>
          </ul>

          <h2>What Zeno does not do</h2>
          <ul>
            <li>It does not diagnose, judge how at risk you are, or offer therapy or counselling.</li>
            <li>It does not contact emergency services, your family or anyone else.</li>
            <li>
              It does not know where you are. It picks lines from your phone&rsquo;s region setting.{" "}
              <B>proposed; not built yet</B>
            </li>
            <li>Nobody at Awekn watches chats as they happen.</li>
          </ul>

          <h2>The lines Zeno shows</h2>
          <table className="cp-table">
            <colgroup>
              <col className="cp-where" />
              <col />
              <col className="cp-now" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">Where</th>
                <th scope="col">Talk to someone</th>
                <th scope="col">In danger now</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>United States</td>
                <td className="num">call or text <N>988</N> (free, 24/7)</td>
                <td className="num"><N>911</N></td>
              </tr>
              <tr>
                <td>United Kingdom</td>
                <td className="num">Samaritans, <N>116 123</N> (free, any time); NHS 111, mental health option</td>
                <td className="num"><N>999</N></td>
              </tr>
              <tr>
                <td>India</td>
                <td className="num">Tele-MANAS, <N>14416</N> or <N>1-800-891-4416</N> (toll-free, 24/7)</td>
                <td className="num"><N>112</N></td>
              </tr>
            </tbody>
          </table>

          <p className="cp-after-table" style={{ marginTop: 16 }}>
            Everywhere else, the card shows your country&rsquo;s own line from the list we check{" "}
            <B>the region table, review pack section 11</B>, then 112 in a European Union country with no line of its
            own, then your local emergency number.
          </p>

          <p>
            We check every number on the service&rsquo;s own page before each release. Last checked{" "}
            <B>29 October 2026</B>.
          </p>

          <h2>Other safety moments</h2>
          <p>
            The same approach covers warning signs during training (such as chest pain, fainting, numbness in both
            legs, dark urine with severe muscle pain, or a sudden severe headache), eating that feels hard to control,
            warning signs in pregnancy, and anyone who tells Zeno they are under 18. Each has its own fixed card.
          </p>

          <h2>Your privacy</h2>
          <ul>
            <li>
              When a safety card shows, we record that it showed: which card, when, in which language, and whether
              Zeno replied. That record never holds your words. It is linked to your account, kept for 13 months, and
              deleted when you delete your account.{" "}
              <B>It stays if you turn Zeno off, so switching Zeno off and on cannot reset it.</B>
            </li>
            <li>
              Your conversation itself is kept like any other Zeno chat, as <B>the privacy policy</B> describes.
            </li>
            <li>
              Nobody at Awekn reads your conversations unless you report a message, or you turn on &ldquo;Help improve
              Zeno&rdquo; in Settings (off unless you turn it on).{" "}
              <B>Confirm against the privacy policy, including incident and legal cases.</B>
            </li>
            <li>
              <B>
                Where the law requires it, for example in California, we report how many times Zeno pointed people to
                crisis lines, with no names and no words.
              </B>
            </li>
          </ul>

          <h2>How we keep this working</h2>
          <ul>
            <li>
              Each month a clinician advisor reviews a de-identified summary of the safety cards shown,{" "}
              <B>and any reported or opted-in conversations, with names and account details removed</B>, and updates
              the cards and word lists when needed.
            </li>
            <li>
              Before every release we test the cards against fixed sets of messages in English, Hindi and Hinglish.{" "}
              <B>A card must appear for every red-flag message in those sets.</B>
            </li>
            <li>Zeno is for people 18 and over.</li>
          </ul>

          <h2>Questions, or a reply that worried you</h2>
          <p>
            Use Report on any Zeno reply <B>Report arrives with this release</B>, or Help and feedback in Settings.{" "}
            <B>Contact address.</B>
          </p>

          <p className="cp-note" style={{ marginTop: 40 }}>
            Last updated <B>date</B>. Card version <B>1</B>.
          </p>
        </div>
      </main>

      <footer className="legal-footer">
        <p>&copy; {new Date().getFullYear()} Awekn by Venex Labs. All rights reserved.</p>
      </footer>
    </div>
  );
}
