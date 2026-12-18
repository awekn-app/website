// Proves the Zeno lines on the privacy and Terms pages equal the compliance pack v2 (CMP) byte for byte.
//
//   node scripts/zeno-legal/check.mjs                 checks the page sources against the vendored pack sections
//   node scripts/zeno-legal/check.mjs --cmp <file>    also proves the vendored copy equals sections 2 and 3 of that pack
//   node scripts/zeno-legal/check.mjs --html <dir>    checks the built pages instead (<dir>/privacy.html, terms.html),
//                                                     for example .next/server/app after `npx next build`
//   node scripts/zeno-legal/check.mjs --founder-settled
//                                                     also proves no published paragraph still waits for a word:
//                                                     no placeholder, and no line the pack keeps "only if the founder
//                                                     confirms" (settled in the pack and re-vendored, or by AMEND)
//                                                     Until the pack is re-vendored it passes on AMEND alone: the
//                                                     vendored pack still reads "[30]" and still waits on the founder
//                                                     for 3.2 A, so its pass means the lead's AMEND settled those
//                                                     lines (awekn DECISIONS 2026-11-05 23:40), not the founder or
//                                                     the pack, and the pass line says so.
//
// Exit 0: pass. Exit 1: a failure. Exit 2: everything else passes but an unsettled line is still on a page (the
// "[30]" backup days and the subscriber renewal promise): the pages are not ready to push.
//
// AMEND holds the lead's corrections where the pack's own words are not what the app's code does: the page carries the
// pack paragraph with that one change, and the pack's words are absent. Each is owed back to COMPLIANCE_PACK.md
// section 3; once the pack carries the page's words and is re-vendored, its entry fails here and is deleted.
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

// RENAME: the founder's naming rule for Zeno (site-scout c1d9496 and 76424bf, 2026-12: Zeno is the training companion,
// never "the AI coach"; the AI is still disclosed in the same sentence, and the Settings path is the app's own, Settings,
// Zeno). Applied, in this order, to the pack's prose before any comparison, so every other word of every paragraph and
// fragment is still checked byte for byte. Each rename must still match the pack (else it is stale: delete it once the
// pack is re-vendored with the new name), and the old name must be absent from both pages (pages.*.absent, "AI coach").
// Owed back to COMPLIANCE_PACK.md sections 3.1 and 3.2, then re-vendor.
const RENAME = [
  ["3A. Zeno, the AI coach", "3A. Zeno, your training companion"],
  ["6A. Zeno, the AI coach", "6A. Zeno, your training companion"],
  ["Zeno, the AI coach (optional)", "Zeno, your training companion (optional)"],
  ["Zeno, the AI coach", "Zeno, the training companion"],
  ["Zeno is an AI coach inside Awekn.", "Zeno is an AI training companion inside Awekn."],
  ["Zeno is an optional AI coach inside Awekn.", "Zeno is an optional training companion inside Awekn, and it is AI."],
  ["Settings, AI coach", "Settings, Zeno"],
];
const renamed = (text) => RENAME.reduce((t, [from, to]) => t.split(from).join(to), text);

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
const joinedRaw = vendored.replace(/\n[ \t]*(?:> ?)?(?=\S)/g, (m, off) => {
  const prev = vendored[off - 1];
  return prev === "\n" ? m : " ";
});
// a rename that no longer matches the pack is stale (each is checked on the prose with its earlier renames applied)
RENAME.reduce((t, [from, to]) => {
  if (!t.includes(from)) fail(`RENAME is stale, the pack no longer reads: ${from}`);
  return t.split(from).join(to);
}, joinedRaw);
const joined = renamed(joinedRaw);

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
  return out.map((p) => renamed(p.replace(/\*\*/g, "")));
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
// A settled paragraph carries no bracketed placeholder, so with --founder-settled none may reach a page.
const PLACEHOLDER = /\[\d+\]/;
// The pack's note on 3.2 A: the renewal line is kept "only if the founder confirms it".
const packWaits = /only if the founder confirms/.test(vendored.replace(/\s+/g, " "));
// the privacy page's import flag (src/app/privacy/page.tsx), read from the source in both modes
const IMPORT_AI_CHOICE_LIVE = /const IMPORT_AI_CHOICE_LIVE = true;/.test(
  readFileSync(join(root, "src", "app", "privacy", "page.tsx"), "utf8"),
);
const read = (page) =>
  htmlDir ? readFileSync(join(htmlDir, `${page}.html`), "utf8") : readFileSync(join(root, "src", "app", page, "page.tsx"), "utf8");

// The lead's corrections (WB6 follow-up, 2026-11-05; awekn DECISIONS 2026-11-05 23:40). Evidence in the awekn repo at
// the lead's local restore/pre-v3 commit cee481b80 (not yet on origin/restore/pre-v3, which is 03851a0a0; pushed with
// wip/zeno-p6-WB6b). The cited lines hold there.
const AMEND = {
  privacy: [
    {
      // 3.1 G1: the backup days. Every offsite dump copy is gone within 29 days (scripts/zeno/backup/bucket/lifecycle.json:7,
      // :14, daily 6 and weekly 26 days, each then 1 noncurrent day; 20261101100100_zeno_thread_feed.sql:2314, "the
      // longest backup window, 29"), 30 with S3's removal lag (MEMORY_DURABILITY_PLAN.md:1019-1023, :1949). Until that
      // job runs (.github/workflows/zeno-db-backup.yml:6, inert) the only backups are Supabase's own, 7 days on Pro
      // (MEMORY_DURABILITY_PLAN.md:968). Up to 30 days is true in both.
      pack: "remain in our encrypted backups for up to [30] days until they are replaced",
      page: "remain in our encrypted backups for up to 30 days until they are replaced",
    },
    {
      // 3.1 M, gap-legal P1 (Apple 5.1.2(i), lens 6 item 2): the import's AI step is an explicit choice, the provider is
      // named as a US company, and Strong is covered. Owed back to COMPLIANCE_PACK.md section 3.1 M, then re-vendor.
      pack: "Importing from Hevy. If you import your Hevy history and Awekn cannot read some exercise names or dates in your file, we send those exercise names, how each was logged (sets, weights and reps), and a few of the dates it could not read to our AI provider, Anthropic, once, to match them to Awekn's exercises.",
      // 2026-12-17: IMPORT_AI_CHOICE_LIVE is true (src/app/privacy/page.tsx), so the "asks you first" branch is the page's.
      page: "Importing from Hevy or Strong. Your export file is read on your phone. Matching exercise names with AI is optional and the app asks you first. Only if you choose it, and Awekn cannot read some exercise names or dates in your file, we send those exercise names, how each was logged (sets, weights and reps), and a few of the dates it could not read to our AI provider, Anthropic (a US company), once, to match them to Awekn's exercises. If you say no, Awekn matches what it can by its own rules on your phone and asks you about the rest. Anthropic does not train its models on what we send.",
    },
    {
      // 3.1 A1, gap-legal P1 review defect 5: Zeno has a free part (one report every 4 weeks since 2026-12-17, lib/zeno/taste/reportWindow.ts), so
      // "only for Awekn Pro members" misdescribed the free tier. Owed back to COMPLIANCE_PACK.md section 3.1, then re-vendor.
      pack: "it is only for Awekn Pro members aged 18 or over.",
      page: "it is only for people aged 18 or over: with Awekn Pro you can message it within a monthly allowance, and without a subscription you get one Zeno report on your own logs every 4 weeks. The first report opens 4 weeks after you join, and each one stays open for 7 days.",
    },
    {
      // 2026-12-17 (free Zeno is one report every 4 weeks), owed back to the pack. 3.1 A1: a report sends the same kinds of log data, with no message typed.
      pack: "When you message Zeno, we send our AI provider",
      page: "When you message Zeno or ask for your report, we send our AI provider",
    },
    {
      // 2026-12-17 (awekn b167-applewords), owed back to the pack. 3.1 B: facts are also saved from what is said, not only on request (awekn supabase/functions/zeno/prompt/system.ts <app_facts>).
      pack: "the facts you ask Zeno to remember, and a record",
      page: "the facts about you that Zeno remembers, and a record",
    },
    {
      // 2026-12-17 (awekn b167-applewords), owed back to the pack. 3.1 A1: sleep (lib/zeno/brief/sections/recovery.ts), photo dates (body.ts) and the first name (person.ts firstNameLine) are in the brief; the report's data is the server's (zeno_taste_report).
      pack: "a summary of your logs that the app computes on your phone (for example your training, food, weight and body measurements, recovery, steps, supplements and goals, your age in years, sex and height)",
      page: "a summary of your logs that the app computes on your phone, or our server for the report (for example your training, food, weight and body measurements, recovery, sleep, steps, supplements and goals, the dates of your progress photos, your first name, age in years, sex and height)",
    },
    {
      // 2026-12-17 (awekn b167-applewords), owed back to the pack. lift notes (lib/zeno/tools/read/exercise.ts); the summary jobs (supabase/functions/zeno/jobs.ts).
      pack: "(for example the sets of one exercise or the food of one day); and the facts you asked Zeno to remember.",
      page: "(for example the sets of one exercise and your notes on it, or the food of one day); and the facts about you that Zeno remembers. Anthropic also writes the short summaries of your conversations that Zeno uses later.",
    },
    {
      // 2026-12-17 (awekn b167-applewords), owed back to the pack. sleep, as the app's own health page says it (app/legal/health-data-usage.tsx).
      pack: "Daily steps that Awekn logs from Apple Health or Health Connect are part of that summary,",
      page: "If you allowed sleep in Apple Health, your average over the last 7 nights is part of that summary, never the single nights. Daily steps that Awekn logs from Apple Health or Health Connect are part of it too,",
    },
    {
      // 2026-12-17 (awekn b167-applewords), owed back to the pack. the first name is sent (lib/zeno/brief/firstName.ts).
      pack: "We never send your name, email address,",
      page: "We send your first name, taken from the name on your profile, so that Zeno can use it. We never send your full name, email address,",
    },
    {
      // 2026-12-17 (awekn b167-applewords), owed back to the pack. facts are saved from what is said; a health fact waits for a yes.
      pack: "save facts you ask it to remember, and propose",
      page: "save facts you tell it (a health fact only after your yes), and propose",
    },
    {
      // 2026-12-17 (awekn b167-applewords), owed back to the pack. the consent is the Meet Zeno tap (lib/zeno/ui/intro.ts INTRO_WORDS, 2026-12-17).
      pack: "(\"Turn on Zeno\"). It needs",
      page: "(\"Meet Zeno\", with what is sent and to whom written under the button). It needs",
    },
    {
      // 2026-12-17 (awekn b167-applewords), owed back to the pack. Turn Zeno off and erase is in Settings, Privacy (ZenoPrivacyErase.tsx).
      pack: "You can turn Zeno off at any time in Settings, Zeno.",
      page: "You can turn Zeno off at any time in Settings, Privacy.",
    },
    {
      // 2026-12-17 (awekn b167-applewords), owed back to the pack. 3.1 G: no chat is deleted on a schedule under the notice of 2026-11-12 or later (awekn 20261112300000_zeno_keep_while_open.sql, zeno_retention; read on the live database 2026-12-17: every grant is on it and keep_conversations_months is null for all). 13 months: zeno_retention item 3b.
      pack: "Your Zeno chats are kept for 12 months and then deleted automatically, or for 3 months if you choose that in Settings, Zeno; the short summary of a conversation, its weekly chapter and its search index go with it. You can delete one day of Zeno chat, or all of it, in Settings, Zeno. Facts you asked Zeno to remember stay until",
      page: "Your Zeno chats are kept until you delete them, turn Zeno off or delete your account; we do not delete them on a schedule. The short summary of a conversation, its weekly chapter and its search index go with it. After 13 months we remove the working copy of what Zeno read to answer you; your words and Zeno's replies stay. You can delete all your Zeno chats in Settings, Zeno. Facts about you that Zeno remembers stay until",
    },
  ],
  terms: [
    {
      // 3.2 A: no code keeps a subscriber's limits until a renewal. Every begin reads the one global
      // zeno_config.allowances (20261020100200_zeno_request_path.sql:318, 20261025100000_zeno_operation.sql:926), and
      // nothing in lib/zeno, supabase/functions/zeno or the Zeno migrations reads a renewal date.
      pack: " If you already subscribe, you keep your current limits until your next renewal.",
      page: "",
    },
    {
      // 6A, gap-legal P1 review defect 5: the free report (2026-12-17). Owed back to COMPLIANCE_PACK.md section 3.2, then re-vendor.
      pack: "Zeno is part of Awekn Pro and is only for people aged 18 or over.",
      page: "Chatting with Zeno is part of Awekn Pro, within a monthly allowance; without a subscription you get one Zeno report on your own logs every 4 weeks. The first report opens 4 weeks after you join, and each one stays open for 7 days. Zeno is only for people aged 18 or over.",
    },
  ],
};

function amended(page, paragraphs) {
  const out = paragraphs.slice();
  for (const a of AMEND[page] ?? []) {
    const hits = out.filter((p) => p.includes(a.pack)).length;
    const count = out.reduce((n, p) => n + p.split(a.pack).length - 1, 0);
    if (hits !== 1 || count !== 1) {
      fail(`${page}: AMEND expects the pack to read once: ${a.pack.trim().slice(0, 80)} (found ${count}); if the re-vendored pack carries the page's words, delete the entry`);
      continue;
    }
    const i = out.findIndex((p) => p.includes(a.pack));
    out[i] = out[i].replace(a.pack, a.page);
  }
  return out;
}

const pages = {
  privacy: {
    paragraphs: amended("privacy", blockquotes(s31)),
    fragments: [
      // 3.1 C
      "and, if you turn it on, to run Zeno, the training companion (Section 3A)",
      "This includes our AI provider, Anthropic, whose terms do not allow it to train models on what we send.",
      // 3.1 D
      "when you turn on Zeno, the training companion (Section 3A), and when you turn on Help improve Zeno",
      "keeping a record of Zeno's activity without the content of your messages, for security, abuse prevention and our own accounts",
      // 3.1 E
      "a local database on your phone, protected by your phone's own encryption",
      // 3.1 H
      "The export includes your Zeno history, except the model's internal working notes and anti-abuse counters, which the export names and explains.",
      // 3.1 I and J
      "Zeno, the training companion, is only for people aged 18 or over. We check the date of birth on your profile before every Zeno message, and Zeno pauses if a message says you are under 18.",
      "Zeno's AI key is held only on our server, never in the app, and requests to our AI provider carry a code instead of your account identifier.",
      // 3.1 F: the changed rows of 2.3
      "Zeno conversations, summaries, what Zeno remembers and Zeno's action log",
      "eight content-free Zeno events: a message sent (its route, script, length band and device language), a change applied or undone (the tool), a plan card applied (tap or chat, landed or not), a fact kept (how, kept or not), a reply-menu choice (its kind), a pull of the chat history (how it ended and its counts), a restored server seen (a count), and a message the phone gave up sending (its refusal code); never the words, a fact, a memory kind, a split, a day or a range",
      "reads happen on your device; the daily step and distance totals the app logs from them sync to our servers like your other logs and, if you turn Zeno on, can be part of what Zeno reads",
      'the content-free Zeno notification ("Zeno finished your review", no body)',
      "progress photo files, and encrypted database backups including Zeno chats and health data",
    ],
    // Whole elements quoted in the pack: 3.1 E's bullet and the Anthropic row of 2.1 (cell by cell).
    exact: [
      "Zeno. Zeno's conversations, summaries and what it remembers are stored in Supabase (US East) with the rest of your data and its backups (Section 7), and a copy of your Zeno chat is kept on your phone. When Zeno answers, your request is processed by Anthropic (Section 6).",
      // gap-legal P1 review defect 3: the import's AI step covers Strong (the row and its data cell). Owed back to
      // COMPLIANCE_PACK.md section 2.1, then re-vendor.
      { pack: "Anthropic (the AI model behind Zeno, only if you turn Zeno on; and the Hevy import's AI step, only when you import a Hevy file Awekn cannot fully read)",
        page: "Anthropic (the AI model behind Zeno, only if you turn Zeno on; and the import's AI step, only when you import a Hevy or Strong file Awekn cannot fully read)" },
      // 2026-12-18 (privacy-next): the automatic check of Zeno's replies (awekn wip/zeno-learn, supabase/functions/zeno-check/judge.ts
      // judgeInput: about, before, person, did, zeno; no name, no id) and heart rate never sent. Owed back to the pack.
      { pack: "Your messages to Zeno, a summary of your logs that the app computes, the records Zeno reads to answer you, facts you asked Zeno to remember, a reply you report, and a code made from your account identifier instead of the identifier itself; for food lookups, only the food's name; if you import from Hevy, the exercise names in your file and how each was logged (sets, weights and reps), and a few dates whose month Awekn cannot read. Never your name, email, username, date of birth, location, photos or Regimen.",
        page: "Your messages to Zeno, a summary of your logs that the app computes, the records Zeno reads to answer you, your first name, the facts about you that Zeno remembers, a reply you report, and a code made from your account identifier instead of the identifier itself; for food lookups, only the food's name; if you import from Hevy or Strong, the exercise names in your file and how each was logged (sets, weights and reps), and a few dates whose month Awekn cannot read; for the automatic check of a sample of Zeno’s replies, the reply, your message, the earlier messages of that conversation, what Zeno read and changed, and the summary of your logs Zeno was given, without your name and without the code. Never your full name, email, username, date of birth, location, photos, heart rate or Regimen." },
      "stored in the United States; processing may take place in other countries",
      "Standard Contractual Clauses with the UK and Swiss addenda (Anthropic's DPA); deleted within 30 days, or up to 2 years if flagged by Anthropic's safety systems; never used to train models.",
    ],
    // 3.1 A3 waits for the Pause row; 3.4 removes the rest.
    absent: [
      // 2026-12-17: what the app's code made untrue (b167-applewords)
      "kept for 12 months and then deleted automatically",
      "choose how long chats are kept",
      "Sleep stays on your phone.",
      "We never send your name",
      "Settings, Zeno turns off Zeno",
      'to Anthropic ("Turn on Zeno")',
      "You can also pause Zeno at any time and keep your history.",
      "encrypted local SQLite",
      "processed on-device only",
      // Section 1 said the same as the rows 3.4 replaces ("HealthKit data is processed on your device", "The data is
      // processed on your device"), already untrue for the synced auto-logs (awekn lib/healthAutoLog.ts:1-10, CMP 2.3 and
      // 5.2). The pack gives no section 1 words, so its Apple and Google paragraphs carry the 2.3 wording (pinned in
      // contains below), owed back to COMPLIANCE_PACK.md section 3.
      "is processed on your device",
      `EU${EN}US`,
      // Held (CMP 2.3, F): the GitHub row waits for GitHub's DPF status, checked by the lead before the first backup
      // run; it then returns with its transfer mechanism, and GitHub joins the matching list in section 12.
      "nightly processing of the database for encrypted backups, including Zeno chats and health data",
      // No trial or intro offer since 2026-10-04 (awekn app/(onboarding)/paywall.tsx:68, lib/revenueCat.ts:708-709): no
      // one starts a trial or is sent a trial reminder, and no analytics event carries a trial flag property.
      "start a trial",
      "free trial",
      // gap-legal P1: no win-back offer exists, and Zeno ships in the store builds
      "offer to return",
      "Not yet offered",
      "trial flag",
      "reads your steps, distance, and active calories burned",
      // RENAME: the old name never returns
      "AI coach",
      // Apple Health is named as Apple asks (88fce74)
      "HealthKit",
    ],
    // 3.1 K has no CMP words: the lead's wording (DECISIONS), Anthropic on SCCs, never on a transfer impact assessment
    // (the DPIA leaves the US TIA to counsel, Q2), and the geography the Anthropic row states.
    contains: [
      // Zeno ships in the store builds (awekn docs/zeno/build/DECISIONS.md 2026-11-21 "Zeno ships in the store builds",
      // lib/zeno/ui/visibility.ts RELEASE_BUILD), so the Variant A "Not yet offered" paragraph is gone (absent below).
      // the maps processors (Apple Maps, Google Maps) joined the provider table on 2026-12-10; imported weigh-ins and body
      // fat (synced, read by Zeno) were added on 2026-12-11 (ready audit P1-4); the Telegram row names the public display
      // name, free or Pro, the sign-up method and the country on 2026-12-14 (awekn 20261214090000, the founder's order)
      "Last updated: December 18, 2026",
      // gap-legal P1: the free JSON export, the analytics switch, the refund-usage switch, the import's AI choice and
      // the founder's alert channel, each as the app builds it (awekn wip/gap-legal)
      "It is free for every account, once every 30 days (with Awekn Pro, at any time), and covers everything you have logged, however old.",
      "You can turn product analytics off at any time in Settings, Privacy",
      "We answer only if you turned on “Share my Pro usage with the store” in Settings, Privacy (off unless you turn it on)",
      // the "asks you first" import wording is published only while the page's IMPORT_AI_CHOICE_LIVE flag is true (the
      // flag's other branch is the AMEND wording above); read from the source so a dead branch never passes this line
      ...(IMPORT_AI_CHOICE_LIVE ? ["Matching exercise names with AI is optional and the app asks you first."] : []),
      // 2026-12-17 (b167-applewords): the sleep average, the two withdrawals' place, the age range and the trimmed event
      "Your sleep records stay on your phone. If you turn on Zeno, your average sleep over the last 7 nights is part of the summary",
      "The same page turns off Zeno and withdraws its consent.",
      "You can see, correct and delete what Zeno remembers, and delete all your Zeno chats, in Settings, Zeno.",
      "The answer stays on your phone and is not sent to our servers.",
      "A finished workout is counted without its duration, sets or volume;",
      "Telegram (internal operational alerts to the founder)",
      "your @username and the display name on your public profile, and for a new account whether it is free or Pro",
      "Transfer Impact Assessments for the remainder (Supabase, RevenueCat), and on Standard Contractual Clauses with the UK and Swiss addenda for Anthropic (Section 6).",
      "our AI provider, Anthropic, stores data in the United States and may process it in other countries (Section 6)",
      // Health Connect also reads weight and body fat with its switch on (e502a4f, 2026-12-15). Active calories: awekn cee481b80 dropped active calories and is on origin
      // restore/pre-v3 and wip/lead-b4e (app.json:213-214, lib/healthConnect.ts:57-59). Earlier builds read the number
      // but nothing saved or sent it (no consumer of activeCalories outside lib/healthConnect.ts at cee481b80~1), and the
      // page says so in those words.
      "Awekn uses Google Health Connect for exactly these data types. Read: your steps and distance,",
      "Earlier Android versions of Awekn also asked for active calories burned; that number stayed on your phone and was never saved or sent, and current versions no longer ask for it.",
      "Erased data can remain in our encrypted backups for up to 30 days until they are replaced",
      // Section 1's Apple and Google paragraphs: the 2.3 wording, with the source named before it.
      // Apple Health named as Apple asks, never HealthKit (88fce74)
      "Reads from Apple Health happen on your device; the daily step and distance totals the app logs from them sync to our servers like your other logs and, if you turn Zeno on, can be part of what Zeno reads.",
      "Health Connect reads happen on your device; the daily step and distance totals the app logs from them sync to our servers like your other logs and, if you turn Zeno on, can be part of what Zeno reads.",
    ],
    // CMP 3.1 G: "[30]" holds until the founder and counsel settle the backup days.
    unsettled: ["[30]"],
  },
  terms: {
    paragraphs: amended("terms", blockquotes(s32)),
    fragments: [
      "Zeno, the training companion in Section 6A, is only for users aged 18 or over.",
      "(h) use Zeno against Section 6A",
      "Zeno does not read your Regimen entries, and they are never sent to our AI provider.",
    ],
    exact: [],
    absent: ["7-day free trial", "you keep your current limits until your next renewal", "unlocks the full app", "(with awekn Pro) send direct messages", "Not yet offered", "AI coach"],
    // CMP 3.2 A: kept only if the founder confirms it.
    unsettled: ["you keep your current limits until your next renewal"],
    contains: [
      "Last updated: December 18, 2026",
      // gap-legal P1 (Apple 3.1.2): Pro unlocks what the purchase screen lists; logging and the community stay free
      "It unlocks the Pro features listed on the purchase screen at the time you buy.",
      "Regimen is only available to users aged 18 or over",
       "Sections 3, 6, 6A, 7, 8, 12, 13, 14, and 15 survive.",
    ],
  },
};

if (founderSettled) {
  // Settled: no published paragraph (after AMEND) holds a placeholder, or a line the pack still waits on the founder for.
  for (const [page, spec] of Object.entries(pages)) {
    for (const p of spec.paragraphs) {
      if (PLACEHOLDER.test(p)) fail(`--founder-settled but ${page}'s paragraph still holds ${p.match(PLACEHOLDER)[0]}: ${p.slice(0, 60)}`);
      for (const u of spec.unsettled ?? []) {
        if (packWaits && !PLACEHOLDER.test(u) && p.toLowerCase().includes(u.toLowerCase())) {
          fail(`--founder-settled but ${page} still carries a line the pack keeps only if the founder confirms: ${u}`);
        }
      }
    }
  }
}

for (const [page, spec] of Object.entries(pages)) {
  const src = read(page);
  const els = elements(src);
  const all = els.join("\n");
  if (spec.paragraphs.length === 0) fail(`${page}: no CMP paragraphs found`);
  // Section 3's paragraphs are exact. A table cell quoted from section 2 may only capitalise its first letter.
  for (const p of spec.paragraphs) {
    if (!els.includes(p)) fail(`${page}: no element equals CMP paragraph: ${p.slice(0, 90)}`);
  }
  // an exact line may be amended ({ pack, page }: the pack's words, and the page's that replace them, owed back to the pack)
  const pageOf = (p) => (typeof p === "string" ? p : p.page);
  const packOf = (p) => (typeof p === "string" ? p : p.pack);
  for (const e of spec.exact) {
    const p = pageOf(e);
    if (!els.includes(p) && !els.includes(cap(p))) fail(`${page}: no element equals CMP line: ${p.slice(0, 90)}`);
  }
  for (const e of spec.exact) {
    const p = packOf(e);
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
// Settled by the pack only once the vendored pack has no placeholder and no longer waits on the founder; until then the
// lines are settled by the lead's AMEND entries, and the pass says that instead.
const packSettled = !PLACEHOLDER.test(vendored) && !packWaits;
const amends = Object.values(AMEND).flat().length;
const settledBy = packSettled
  ? " (settled in the pack)"
  : ` (settled by the lead's AMEND, ${amends} entr${amends === 1 ? "y" : "ies"}, not by the founder or the pack: owed back to COMPLIANCE_PACK.md 3.1 G1 and 3.2 A, then re-vendor)`;
console.log(`zeno legal check: pass${htmlDir ? " (built html)" : ""}${founderSettled ? settledBy : ""}`);
