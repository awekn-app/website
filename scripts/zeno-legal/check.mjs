// Proves the Zeno lines on the privacy and Terms pages equal the compliance pack v2 (CMP) byte for byte.
//
//   node scripts/zeno-legal/check.mjs                 checks the page sources against the vendored pack sections
//   node scripts/zeno-legal/check.mjs --cmp <file>    also proves the vendored copy equals sections 2 and 3 of that pack
//   node scripts/zeno-legal/check.mjs --html <dir>    checks the built pages instead (<dir>/privacy.html, terms.html),
//                                                     for example .next/server/app after `npx next build`
//   node scripts/zeno-legal/check.mjs --founder-settled
//                                                     only after the founder settles the unsettled lines below in
//                                                     COMPLIANCE_PACK.md section 3 and the pack is re-vendored
//
// Exit 0: pass. Exit 1: a failure. Exit 2: everything else passes but an unsettled line is still on a page (the
// "[30]" backup days and the subscriber renewal promise): the pages are not ready to push until the founder settles
// them, the pack is re-vendored, the lines are edited and this check passes with --founder-settled.
//
// Every blockquoted paragraph of CMP section 3 must be the whole text of one element on its page. Every fragment
// below must appear verbatim in the pack (lines joined) and inside one element of its page. Held lines and the
// replaced words must be absent, and neither page may carry an em or en dash.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const args = process.argv.slice(2);
const argOf = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};

const vendored = readFileSync(join(here, "cmp-v2-sections-2-3.md"), "utf8");
const failures = [];
const fail = (msg) => failures.push(msg);

const cmpPath = argOf("--cmp");
if (cmpPath) {
  const full = readFileSync(cmpPath, "utf8");
  const start = full.indexOf("## 2. The subprocessor rows\n");
  const end = full.indexOf("## 4. ");
  if (start < 0 || end < 0 || full.slice(start, end) !== vendored) {
    fail(`the vendored sections differ from sections 2 and 3 of ${cmpPath}`);
  }
}

// Section 3 alone holds the published paragraphs; section 2 holds the table rows.
const s3 = vendored.slice(vendored.indexOf("## 3. Privacy policy and Terms changes"));
const s31 = s3.slice(s3.indexOf("### 3.1 "), s3.indexOf("### 3.2 "));
const s32 = s3.slice(s3.indexOf("### 3.2 "), s3.indexOf("### 3.3 "));

// The pack's prose with its hard wraps joined, so a quoted line can be found whole.
const joined = vendored.replace(/\n[ \t]*(?:> ?)?(?=\S)/g, (m, off) => {
  const prev = vendored[off - 1];
  return prev === "\n" ? m : " ";
});

function blockquotes(md) {
  const out = [];
  let cur = [];
  const flush = () => {
    if (cur.length) out.push(cur.join(" "));
    cur = [];
  };
  for (const line of md.split("\n")) {
    if (line.startsWith("> ")) cur.push(line.slice(2));
    else flush();
    if (line === ">") flush();
  }
  flush();
  return out.map((p) => p.replace(/\*\*/g, ""));
}

const EN = String.fromCharCode(0x2013);
const EM = String.fromCharCode(0x2014);
const DASH = new RegExp(`[${EN}${EM}]`);
const DASH_IN_PAGE = new RegExp(`[${EN}${EM}]|&mdash;|&ndash;|&#821[12];|\\\\u201[34]`, "i");
const ENT = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  ldquo: "“", rdquo: "”", lsquo: "‘", rsquo: "’", larr: "←", copy: "©",
  mdash: EM, ndash: EN,
};
const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => (n in ENT ? ENT[n] : m));

function elements(src) {
  const out = [];
  const re = /<(p|li|td|th|h2)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/g;
  let m;
  while ((m = re.exec(src))) {
    const text = decode(
      m[2]
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/\{"([^"]*)"\}/g, "$1")
        .replace(/<[^>]+>/g, ""),
    )
      .replace(/\s+/g, " ")
      .trim();
    out.push(text);
  }
  return out;
}

const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);

const htmlDir = argOf("--html");
const founderSettled = args.includes("--founder-settled");
const unsettledLeft = [];
// A settled pack carries no bracketed placeholder, so with --founder-settled none may reach a page.
const PLACEHOLDER = /\[\d+\]/;
if (founderSettled) {
  // The settled pack is the proof: no placeholder days and no line still waiting for the founder's word.
  if (PLACEHOLDER.test(vendored)) fail("--founder-settled but the vendored pack still carries a bracketed placeholder");
  if (/only if the founder confirms/.test(vendored.replace(/\s+/g, " "))) {
    fail("--founder-settled but the vendored pack still waits for the founder's word (\"only if the founder confirms\")");
  }
}
const read = (page) =>
  htmlDir ? readFileSync(join(htmlDir, `${page}.html`), "utf8") : readFileSync(join(root, "src", "app", page, "page.tsx"), "utf8");

const pages = {
  privacy: {
    paragraphs: blockquotes(s31),
    fragments: [
      // 3.1 C
      "and, if you turn it on, to run Zeno, the AI coach (Section 3A)",
      "This includes our AI provider, Anthropic, whose terms do not allow it to train models on what we send.",
      // 3.1 D
      "when you turn on Zeno, the AI coach (Section 3A), and when you turn on Help improve Zeno",
      "keeping a record of Zeno's activity without the content of your messages, for security, abuse prevention and our own accounts",
      // 3.1 E
      "a local database on your phone, protected by your phone's own encryption",
      // 3.1 H
      "Settings, AI coach turns off Zeno and withdraws its consent, as easily as you gave it.",
      "The export includes your Zeno history, except the model's internal working notes and anti-abuse counters, which the export names and explains.",
      "You can see, correct and delete what Zeno remembers in Settings, AI coach, delete a day of Zeno chat or all of it, and choose how long chats are kept.",
      // 3.1 I and J
      "Zeno, the AI coach, is only for people aged 18 or over. We check the date of birth on your profile before every Zeno message, and Zeno pauses if a message says you are under 18.",
      "Zeno's AI key is held only on our server, never in the app, and requests to our AI provider carry a code instead of your account identifier.",
      // 3.1 F: the changed rows of 2.3
      "Zeno conversations, summaries, what Zeno remembers and Zeno's action log",
      "five content-free Zeno events: a message sent (its route, script, length band and device language), a change applied or undone (the tool), a plan card applied (tap or chat, landed or not), a fact kept (how, kept or not), and a reply-menu choice (its kind); never the words, a fact, a memory kind or a split",
      "reads happen on your device; the daily step and distance totals the app logs from them sync to our servers like your other logs and, if you turn Zeno on, can be part of what Zeno reads",
      'the content-free Zeno notification ("Zeno finished your review", no body)',
      "progress photo files, and encrypted database backups including Zeno chats and health data",
    ],
    // Whole elements quoted in the pack: 3.1 E's bullet and the Anthropic row of 2.1 (cell by cell).
    exact: [
      "Zeno. Zeno's conversations, summaries and what it remembers are stored in Supabase (US East) with the rest of your data and its backups (Section 7), and a copy of your Zeno chat is kept on your phone. When Zeno answers, your request is processed by Anthropic (Section 6).",
      "Anthropic (the AI model behind Zeno, only if you turn Zeno on; and the Hevy import's AI step, only when you import a Hevy file Awekn cannot fully read)",
      "Your messages to Zeno, a summary of your logs that the app computes, the records Zeno reads to answer you, facts you asked Zeno to remember, a reply you report, and a code made from your account identifier instead of the identifier itself; for food lookups, only the food's name; if you import from Hevy, the exercise names in your file and how each was logged (sets, weights and reps), and a few dates whose month Awekn cannot read. Never your name, email, username, date of birth, location, photos or Regimen.",
      "stored in the United States; processing may take place in other countries",
      "Standard Contractual Clauses with the UK and Swiss addenda (Anthropic's DPA); deleted within 30 days, or up to 2 years if flagged by Anthropic's safety systems; never used to train models.",
    ],
    // 3.1 A3 waits for the Pause row; 3.4 removes the rest.
    absent: [
      "You can also pause Zeno at any time and keep your history.",
      "encrypted local SQLite",
      "processed on-device only",
      `EU${EN}US`,
      // Held (CMP 2.3, F): the GitHub row waits for GitHub's DPF status, checked by the lead before the first backup
      // run; it then returns with its transfer mechanism, and GitHub joins the matching list in section 12.
      "nightly processing of the database for encrypted backups, including Zeno chats and health data",
    ],
    // 3.1 K has no CMP words: the lead's wording (DECISIONS), Anthropic on SCCs, never on a transfer impact assessment
    // (the DPIA leaves the US TIA to counsel, Q2), and the geography the Anthropic row states.
    contains: [
      "Last updated: November 5, 2026",
      "Transfer Impact Assessments for the remainder (Supabase, RevenueCat), and on Standard Contractual Clauses with the UK and Swiss addenda for Anthropic (Section 6).",
      "our AI provider, Anthropic, stores data in the United States and may process it in other countries (Section 6)",
    ],
    // CMP 3.1 G: "[30]" holds until the founder and counsel settle the backup days.
    unsettled: ["[30]"],
  },
  terms: {
    paragraphs: blockquotes(s32),
    fragments: [
      "Zeno, the AI coach in Section 6A, is only for users aged 18 or over.",
      "(h) use Zeno against Section 6A",
      "Zeno does not read your Regimen entries, and they are never sent to our AI provider.",
    ],
    exact: [],
    absent: ["7-day free trial"],
    // CMP 3.2 A: kept only if the founder confirms it.
    unsettled: ["you keep your current limits until your next renewal"],
    contains: ["Last updated: November 5, 2026", "Sections 3, 6, 6A, 7, 8, 12, 13, 14, and 15 survive."],
  },
};

for (const [page, spec] of Object.entries(pages)) {
  const src = read(page);
  const els = elements(src);
  const all = els.join("\n");
  if (spec.paragraphs.length === 0) fail(`${page}: no CMP paragraphs found`);
  // Section 3's paragraphs are exact. A table cell quoted from section 2 may only capitalise its first letter.
  for (const p of spec.paragraphs) {
    if (!els.includes(p)) fail(`${page}: no element equals CMP paragraph: ${p.slice(0, 90)}`);
  }
  for (const p of spec.exact) {
    if (!els.includes(p) && !els.includes(cap(p))) fail(`${page}: no element equals CMP line: ${p.slice(0, 90)}`);
  }
  for (const p of spec.exact) {
    if (!joined.replace(/\*\*/g, "").includes(p)) fail(`${page}: exact line not in the pack: ${p.slice(0, 90)}`);
  }
  for (const f of spec.fragments) {
    if (!joined.includes(f)) fail(`${page}: fragment not in the pack: ${f.slice(0, 90)}`);
    if (!els.some((e) => e.includes(f) || e.startsWith(cap(f)))) fail(`${page}: fragment missing on the page: ${f.slice(0, 90)}`);
  }
  // Case-insensitive: a table cell capitalises its first letter.
  for (const a of spec.absent) if (all.toLowerCase().includes(a.toLowerCase())) fail(`${page}: must be absent: ${a}`);
  for (const c of spec.contains) if (!all.includes(c)) fail(`${page}: must contain: ${c}`);
  // Settled, a kept line is proved by the paragraph check against the re-vendored pack; unsettled, it blocks the push.
  if (!founderSettled) {
    for (const u of spec.unsettled ?? []) if (all.toLowerCase().includes(u.toLowerCase())) unsettledLeft.push(`${page}: ${u}`);
  }
  if (founderSettled && PLACEHOLDER.test(all)) fail(`${page}: a bracketed placeholder is on the page: ${all.match(PLACEHOLDER)[0]}`);
  if (DASH_IN_PAGE.test(src)) fail(`${page}: carries an em or en dash`);
  console.log(`${page}: ${spec.paragraphs.length} paragraphs, ${spec.exact.length} exact lines, ${spec.fragments.length} fragments checked`);
}

for (const f of ["check.mjs", "cmp-v2-sections-2-3.md"]) {
  if (DASH.test(readFileSync(join(here, f), "utf8"))) fail(`${f} carries an em or en dash`);
}

if (failures.length) {
  console.error(failures.map((f) => `FAIL ${f}`).join("\n"));
  console.error(`zeno legal check: ${failures.length} failure(s)`);
  process.exit(1);
}
if (unsettledLeft.length) {
  console.error(unsettledLeft.map((u) => `UNSETTLED ${u}`).join("\n"));
  console.error(
    `zeno legal check: pass except ${unsettledLeft.length} unsettled line(s); not ready to push: the founder settles them in COMPLIANCE_PACK.md section 3, re-vendor, edit, rerun with --founder-settled`,
  );
  process.exit(2);
}
console.log(`zeno legal check: pass${htmlDir ? " (built html)" : ""}${founderSettled ? " (founder settled)" : ""}`);
