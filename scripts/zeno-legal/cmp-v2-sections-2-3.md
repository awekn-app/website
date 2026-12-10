## 2. The subprocessor rows

### 2.1 Anthropic (new: the processor Zeno adds at launch)

| Field | Entry |
|---|---|
| Processor and service | Anthropic, PBC (the contracting entity for a customer outside the EEA, Switzerland and the UK; Anthropic Ireland, Limited for a customer resident there): the Claude API (Messages API with streaming, prompt caching, strict tools, and the web search tool for food lookups) |
| Data | Zeno messages; the athlete brief (health and training aggregates); the conversation history of the current session and an earlier-session summary; the records Zeno reads; quotes of past chats recalled into a turn; facts the person asked Zeno to remember; the scope screen's input; session summaries and weekly chapters; a reported reply for triage; for food lookups and the food knowledge base's research, the food's name only; for the Hevy import (outside Zeno), exercise names, their number shapes and raw date samples; `metadata.user_id` as an HMAC pseudonym. Never names, emails, usernames, account ids, birth dates, locations, photos or Regimen (section 1, Step 2) |
| Location | Anthropic is in the United States; data at rest in a workspace is stored in the US (the only workspace geography offered); by default, model inference may run in any geography Anthropic offers, and Zeno sets no `inference_geo` (question Q2) |
| Transfer mechanism | Standard Contractual Clauses Modules Two and Three, the UK Addendum and the Swiss Addendum, in Anthropic's DPA (effective 24 February 2025), incorporated into the Commercial Terms (effective 17 June 2025). The DPA does not mention the Data Privacy Framework; Anthropic's DPF status is UNVERIFIED |
| Retention | Inputs and outputs deleted within 30 days (Anthropic Privacy Center); the API documentation says conversation content is not retained by default except for Covered Models (Zeno uses none); content flagged by Anthropic's automated safety systems up to 2 years, classification scores up to 7 years; prompt-cache entries only in memory for the cache lifetime; strict tool schemas cached up to 24 hours (static, no personal data); zero data retention by agreement (not requested); deletion within 30 days after the contract ends (DPA H.1) |
| Training | The Commercial Terms do not allow Anthropic to train models on customer content (section B) |
| Security and notice | AES-256 at rest, TLS 1.2 or above in transit (DPA Schedule 2); breach notice in writing without undue delay and within 48 hours (DPA G.1); annual audit reports on request (DPA F.1) |
| Its subprocessors | Listed at anthropic.com/subprocessors, which redirects to trust.anthropic.com/subprocessors; the page did not render for reading on 2026-10-24 (UNVERIFIED contents, including any search provider behind the web search tool); 15 days to object to a new one (DPA C.3) |
| Terms | https://www.anthropic.com/legal/commercial-terms ; https://www.anthropic.com/legal/data-processing-addendum ; https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data ; https://platform.claude.com/docs/en/manage-claude/api-and-data-retention ; https://www.anthropic.com/legal/aup ; https://www.anthropic.com/subprocessors |

**The row for the policy's table** (privacy/page.tsx:84-95, four columns), text only:
- Subprocessor: **Anthropic** (the AI model behind Zeno, only if you turn Zeno on; and the Hevy import's AI step, only when you import a Hevy file Awekn cannot fully read)
- What they receive: Your messages to Zeno, a summary of your logs that the app computes, the records Zeno reads to answer
  you, facts you asked Zeno to remember, a reply you report, and a code made from your account identifier instead of the
  identifier itself; for food lookups, only the food's name; if you import from Hevy, the exercise names in your file
  and how each was logged (sets, weights and reps), and a few dates whose month Awekn cannot read. Never your name,
  email, username, date of birth, location, photos or Regimen.
- Host country: United States (choose one line once Q2 is decided: "processing in the United States" if US-only inference
  is set, or "stored in the United States; processing may take place in other countries")
- Transfer mechanism: Standard Contractual Clauses with the UK and Swiss addenda (Anthropic's DPA); deleted within 30 days,
  or up to 2 years if flagged by Anthropic's safety systems; never used to train models.

### 2.2 Google Cloud (Vertex AI): not a processor (dropped, amendment A1)

PHASE6_PLAN decisions 13 to 18 planned Claude on Google Cloud's Vertex AI as a fallback at kill-switch level 4, with a
Google Cloud row, new consent words naming it, and a Google DPA review. The founder dropped it on 2026-11-05 ("I don't
need any other than Anthropic"; DECISIONS 2026-11-05 15:20): no Vertex code is built, no Google row is published, the
consent keeps naming Anthropic alone, and an Anthropic outage rests Zeno. Adding any fallback provider later needs this
section written again, its own processor row, a new notice version and its DPA review first. (Google stays the Play
Store, Play Billing, Sign in with Google and Health Connect's provider, as the privacy policy's existing row says.)

### 2.3 Existing rows Zeno changes

| Row (privacy/page.tsx) | Change | Why |
|---|---|---|
| Supabase (:85) | Add "Zeno conversations, summaries, what Zeno remembers and Zeno's action log" to what they receive | the Zeno tables live there (section 1) |
| PostHog (:90 and the paragraph at :44) | Add: eight content-free Zeno events: a message sent (its route, script, length band and device language), a change applied or undone (the tool), a plan card applied (tap or chat, landed or not), a fact kept (how, kept or not), a reply-menu choice (its kind), a pull of the chat history (how it ended and its counts), a restored server seen (a count), and a message the phone gave up sending (its refusal code); never the words, a fact, a memory kind, a split, a day or a range | lib/analytics.ts:79-94; lib/zeno/ui/thread.ts:2647-2702 |
| Apple (:91) and Google (:92) | Replace "HealthKit processed on-device only" and "Health Connect processed on-device only" with: reads happen on your device; the daily step and distance totals the app logs from them sync to our servers like your other logs and, if you turn Zeno on, can be part of what Zeno reads | lib/healthAutoLog.ts:1-10; lib/zeno/signals/habits.ts:111, :130-136. The current wording is already inaccurate for the synced auto-logs; Zeno adds a processor |
| Expo (:94) | Add the content-free Zeno notification ("Zeno finished your review", no body) | 20261021100200_zeno_food_lookup_push.sql:31-37, :460-483 |
| AWS (photos only today) | Widen to "progress photo files, and encrypted database backups including Zeno chats and health data", published before the first backup run | MEMORY_DURABILITY_PLAN decision 60a; .github/workflows/zeno-db-backup.yml:1-15 |
| GitHub (new) | "GitHub (Actions runners): nightly processing of the database for encrypted backups, including Zeno chats and health data; United States; the GitHub DPA" (the DPF status as GitHub states it), published before the first backup run | MEMORY_DURABILITY_PLAN decision 60a |
| Every row's transfer column | the live page writes "EU&ndash;US" (an en dash entity, privacy/page.tsx:88-90, :139): WB6 writes "EU-US" | house rule |

### 2.4 Processors planned but not in use (add each row before any traffic)

| Processor | Planned use | Status | Before traffic |
|---|---|---|---|
| Google Cloud (Vertex AI) | none: the fallback was dropped (A1) | not built | 2.2 |
| Langfuse | none at launch | decided out (PHASE6_PLAN decision 23): traces stay in our Postgres | a DPA, per-person deletion and a policy row only if revisited after launch |
| OpenAI (as a Zeno fallback) | read-and-log fallback (G15) | not built; OpenAI is already a processor for community moderation only | a new purpose for an existing processor: DPA review and policy text |
| USDA FoodData Central, Open Food Facts | food search terms (already used by the manual food search) | in use by Zeno's find_food | not processors of personal data in the usual sense, but Open Food Facts sees the phone's IP address with the search term; name both in the policy (3.1) |

---

## 3. Privacy policy and Terms changes (exact paragraphs)

Wording rules: plain words, sentence case in UI, "Awekn" and "Zeno" written exactly, no em or en dashes. The live pages
write the brand name in lower case in prose; the paragraphs below use "Awekn" as the house rule says. Each change to what the
consent page promises is a new `AI_COACH_NOTICE_VERSION`, never an edit in place (consentCopy.ts:1-5), and the policy's
"Last updated" date moves (privacy/page.tsx:22; terms/page.tsx:22).

### 3.1 Privacy policy (/Users/areeb/awekn-website/src/app/privacy/page.tsx)

Line numbers below are the website's as read on 2026-10-24; WB6 re-anchors each at the website's `main` (d6bb04d on
2026-11-05) and writes the quoted paragraphs byte for byte. A paragraph marked "publish when" waits for its condition;
WB6 builds it and leaves it out until the founder says the condition holds.

**A. New section after Section 3 (after line 53): "3A. Zeno, the AI coach"**

> **3A. Zeno, the AI coach**
>
> Zeno is an AI coach inside Awekn. It is software, not a person. Zeno is off until you turn it on, and it is only for
> Awekn Pro members aged 18 or over.
>
> **What Zeno uses.** When you message Zeno, we send our AI provider, Anthropic: your message; a summary of your logs that
> the app computes on your phone (for example your training, food, weight and body measurements, recovery, steps,
> supplements and goals, your age in years, sex and height); the earlier messages of the same conversation; the records
> Zeno reads to answer you (for example the sets of one exercise or the food of one day); and the facts you asked Zeno to
> remember. Daily steps that Awekn logs from Apple Health or Health Connect are part of that
> summary, and distance can be part of what Zeno reads. Weigh-ins and body fat you import from Apple Health or Health
> Connect join your weight log, which is part of that summary too. We never send your name, email address, username, account identifier, date of birth, location or photos,
> and Zeno never reads your Regimen entries. Anything you type in a message is sent as you typed it. Each request carries
> a code made from your account identifier with a secret key, so Anthropic can detect abuse without knowing who you are.
>
> **What Zeno can change.** In your own account, Zeno can log and edit entries, save facts you ask it to remember, and
> propose changes to your plan and goals.
> A change you ask for in so many words is made at once, with Undo where the app shows it; anything else waits for your
> tap. Zeno cannot post, message or follow anyone, and cannot change your account, subscription, consents or privacy
> settings.
>
> **Why.** To answer you, to make the changes you ask for, to keep you safe (for example by showing a safety card when a
> message mentions chest pain), and to check Zeno's answers automatically for accuracy and safety.
>
> **Your consent.** Before Zeno is used, we ask for your separate, explicit consent to send this health data to Anthropic
> ("Turn on Zeno"). It needs the health data consent in Section 3 first. Saying no leaves the rest of Awekn working. You
> can turn Zeno off at any time in Settings, AI coach. Turning Zeno off erases your Zeno history on that phone and on our
> servers (Section 7).
>
> **Food lookups.** To find a food's calories and macros, Zeno searches Awekn's own food list, USDA FoodData Central
> through our server, and Open Food Facts from your phone (which sees your phone's internet address with the food's name).
> If none of these knows the food, Anthropic searches a short list of nutrition websites for it; only the food's name is
> sent.
>
> **Who reads your Zeno chats.** No one at Awekn browses Zeno conversations. A person at Awekn reads a Zeno reply only if
> you report it to us, if you turn on "Help improve Zeno" (off unless you turn it on), or if the law requires it.
>
> **Zeno can be wrong.** Zeno's replies can be inaccurate or out of date. Check anything important, and talk to a doctor
> about medical questions. See the Terms, Section 6A.
>
> **Automatic decisions.** Zeno makes no decision about you with legal or similarly significant effects. Two automatic
> safeguards can pause Zeno on your account: a date of birth or a message that says you are under 18, and unusual
> activity. You can ask a person to review either in Settings, Help and feedback.

**A3. Publish when the Pause row ships in the app (MEMORY_DURABILITY_PLAN decision 49), as the last sentence of "Your
consent":** "You can also pause Zeno at any time and keep your history."

Notes for the founder: memory, Report and "Help improve Zeno" are built (section 0), so the "What Zeno uses" and "Who
reads" paragraphs stand as written; they are published with the release that first shows Zeno.

**B. Section 1, after the HealthKit and Health Connect paragraphs (after line 40):** add one paragraph:

> **Zeno, the AI coach (optional).** If you turn on Zeno, we also collect your messages to Zeno, Zeno's replies, the
> changes Zeno makes or proposes, the facts you ask Zeno to remember, and a record of Zeno's activity (when it answered,
> which model, the cost, and which safety cards were shown). Section 3A explains what is sent to our AI provider.

**C. Section 2 (line 48):** after "to respond to your support requests", add: "and, if you turn it on, to run Zeno, the AI
coach (Section 3A)". After the last sentence add: "This includes our AI provider, Anthropic, whose terms do not allow it
to train models on what we send."

**D. Section 4, the consent bullet (line 59):** add "when you turn on Zeno, the AI coach (Section 3A), and when you turn on
Help improve Zeno". Add a bullet under legitimate interests: "keeping a record of Zeno's activity without the content of
your messages, for security, abuse prevention and our own accounts".

**E. Section 5 (lines 64 to 70):** add a bullet: "**Zeno.** Zeno's conversations, summaries and what it remembers are
stored in Supabase (US East) with the rest of your data and its backups (Section 7), and a copy of your Zeno chat is
kept on your phone. When Zeno answers, your request is processed by Anthropic (Section 6)." Also, in the device bullet
(line 69), replace "encrypted local SQLite" with "a local database on your phone, protected by your phone's own
encryption" (claim 29; the database has no app-level encryption, lib/offlineDb.ts:70).

**F. Section 6:** the Anthropic row (2.1); the changed rows (2.3), the AWS and GitHub rows before the first backup run.

**G. Section 7 (after line 105):** add today's promise (G1); replace it with G2 only when the founder and counsel approve
the retention change and the app switches to the next notice (RETENTION_CHANGE_DRAFT.md; MEMORY_DURABILITY_PLAN
section 16 holds G2's exact words, which WB6 copies from there).

**G1. Today's promise:**

> **Zeno.** Your Zeno chats are kept for 12 months and then deleted automatically, or for 3 months if you choose that in
> Settings, AI coach; the short summary of a conversation, its weekly chapter and its search index go with it. You can
> delete one day of Zeno chat, or all of it, in Settings, AI coach. Facts you asked Zeno to remember stay until you
> delete them, turn Zeno off or delete your account. A reply you report stays until you delete your account or turn Zeno
> off. A record of Zeno's activity without the words of your messages (when each message was answered, which model and
> what it cost, which changes Zeno made, which safety cards were shown) is kept for 13 months. If you turn Zeno off, we
> erase your chats, summaries, reports and what Zeno remembers at once. We keep only that record without the words,
> until it expires, and your account's Zeno safety settings (for example an age pause) and anti-abuse counters for your
> devices, until you delete your account. Deleting your account erases all of it. Erased data can remain in our
> encrypted backups for up to [30] days until they are replaced, is never used from there, and if we ever restore a
> backup we erase it again before the service reopens. Anthropic deletes what we sent within 30 days, or keeps it for up
> to 2 years if its automated safety systems flag it. The copy of your Zeno chat on your phone is a copy of what we keep:
> it is removed when you turn Zeno off or sign out.

**G2. After the retention change:** MEMORY_DURABILITY_PLAN section 16, "Privacy policy section 7, the Zeno paragraph",
word for word.

Counsel and the founder settle Q4 (safety-card kinds kept after withdrawal) and the backup days before either text is
final: "[30]" holds once BK's bucket rule has been green for a full 28-day cycle and Supabase's own backups are within
it (MEMORY_DURABILITY_PLAN section 16); until the offsite backup runs, the days are Supabase's plan (7 on Pro,
UNVERIFIED for the live plan).

**H. Section 8 (lines 110 to 121):** in the withdrawal bullet add: "Settings, AI coach turns off Zeno and withdraws its
consent, as easily as you gave it." In the portability bullet add: "The export includes your Zeno history, except the
model's internal working notes and anti-abuse counters, which the export names and explains." Add: "You can see, correct
and delete what Zeno remembers in Settings, AI coach, delete a day of Zeno chat or all of it, and choose how long chats
are kept."

**I. Section 10 (line 132):** add: "Zeno, the AI coach, is only for people aged 18 or over. We check the date of birth on
your profile before every Zeno message, and Zeno pauses if a message says you are under 18."

**J. Section 11 (line 135):** add: "Zeno's AI key is held only on our server, never in the app, and requests to our AI
provider carry a code instead of your account identifier."

**K. Section 12 (lines 137 to 140):** add Anthropic to the Standard Contractual Clauses list, with the processing
geography decided in Q2.

**L. A separate Washington consumer health data privacy policy**, linked from the awekn.com homepage, if counsel finds that
RCW 19.373 applies (question Q11); it would list Zeno's categories and Anthropic.

**M. Section 1, after B (the Hevy import, outside Zeno; HA4's line, the HA3 review flag):**

> **Importing from Hevy.** If you import your Hevy history and Awekn cannot read some exercise names or dates in your
> file, we send those exercise names, how each was logged (sets, weights and reps), and a few of the dates it could not
> read to our AI provider, Anthropic, once, to match them to Awekn's exercises. We never send your notes, workout
> titles, account identifier or email. A match Awekn is confident in is applied, marked and can be changed; any other
> waits for your tap.

**N. Section 1, after M (the food knowledge base):**

> **Food research.** When none of our food lists knows a food, Awekn may look up its label once on the public web through
> Anthropic and add it to Awekn's shared food list, so the next person finds it at once. Only the food's name and the
> market are sent, never who asked. Counts of searches and reports are kept under codes that change every 7 or 30 days
> and cannot be linked back to you after that.

### 3.2 Terms (/Users/areeb/awekn-website/src/app/terms/page.tsx)

**A. New section after Section 6 (after line 78): "6A. Zeno, the AI coach"**

> **6A. Zeno, the AI coach**
>
> Zeno is an optional AI coach inside Awekn. It uses an AI model from our provider, Anthropic, to write its replies. It
> is not a person, and no human writes or checks a reply before you see it.
>
> **Who can use it.** Zeno is part of Awekn Pro and is only for people aged 18 or over. We may pause Zeno on an account
> if its date of birth or a message says the user is under 18, or if we see unusual activity. You can ask us to review a
> pause in Settings, Help and feedback.
>
> **Zeno can be wrong.** Zeno's replies, including numbers, food values and explanations, can be false, incomplete,
> misleading or out of date. Check anything important before you rely on it. Zeno is not a doctor, dietitian,
> physiotherapist or therapist. It does not diagnose or treat any condition and does not give advice about medicines or
> doses. Section 6 applies to everything Zeno says. If you have chest pain, faint, or have other serious symptoms, stop
> training and get medical help. Do not wait for Zeno.
>
> **You stay in charge.** Zeno can log, edit and remove entries in your own account and propose changes to your plan and
> goals. A change you ask for in so many words is made at once and can be undone for a limited time where the app shows
> Undo; other changes wait for your tap. Check what Zeno logs or changes. Zeno cannot act on your account, subscription,
> consents, privacy settings, community posts or messages.
>
> **Using Zeno fairly.** Use Zeno for your own training, nutrition and recovery. Do not use it to write programmes for
> other people as a service, to get content that has nothing to do with fitness, to try to make it ignore its safety
> rules or reveal its instructions, to send it other people's personal data, or to break the law or our AI provider's
> usage policy. Daily and monthly limits keep Zeno fair; they are shown in the app, and we tell you in the app before we
> lower them. If you already subscribe, you keep your current limits until your next renewal.
>
> **Availability.** Zeno may be slower, lighter or paused at times, for example when our provider is down or a limit is
> reached. Logging by hand always works. We may change or withdraw Zeno as Section 10 describes.
>
> **Your data.** Zeno runs only after you agree to it in the app. The Privacy Policy (Section 3A) explains what is sent,
> to whom and for how long, and how to turn Zeno off; turning it off erases your Zeno history. Zeno's replies are for your
> personal use.
>
> **Reports.** You can report a reply from inside the chat. We use reports to fix Zeno and read a reported reply only to
> handle your report.

Report is built (lib/zeno/ui/viewModel.ts:1197-1243), so the "Reports" paragraph stands. "You keep your current limits until your next renewal" is the master
plan's rule (docs/zeno/ZENO_MASTER_PLAN.md:1969-1971); keep it only if the founder confirms it.

**B. Section 1 (line 30):** add: "Zeno, the AI coach in Section 6A, is only for users aged 18 or over."

**C. Section 5 (line 75):** add "(h) use Zeno against Section 6A".

**D. Section 7 (line 81):** add: "Zeno does not read your Regimen entries, and they are never sent to our AI provider."
(True today: habits.ts:7, :14-17; ctx.host.ts:151. If a "Let Zeno see my Regimen" switch is ever built, this sentence
changes first.)

**E. Section 11 (line 100):** add 6A to the sections that survive termination.

**F. Section 13 (line 106), for counsel:** whether to add that nothing in the Terms limits liability that the law does not
allow to be limited (death or personal injury caused by negligence; the EU Product Liability Directive 2024/2853 for
products placed on the market from 9 December 2026; master plan :1663).

**G. Section 4, only if the founder turns on RevenueCat Refund Control (master plan G3 item 4 and 9.2 item 33,
:2456-2457, :2328-2329):** "If you ask Apple for a refund, we may tell Apple how much you used Awekn Pro, including Zeno,
so it can decide your request."

Not Zeno, handed to WB6 (3.4): Section 4 still promises "a 7-day free trial" (terms/page.tsx:51) while there is no trial
anywhere since 2026-10-05 (app/(onboarding)/paywall.tsx:68).

### 3.3 In-app words that must match (a new notice version; the founder approves the words)

Today's words are `components/zeno/consent/consentCopy.ts:55-66`, at the notice version of lib/consent.ts:54 (the
floor in Step 4 above); the retention change's words are `consentCopy.next.ts` (`AI_COACH_NOTICE_VERSION_NEXT`
'2026-11-02', consentCopy.next.ts:46), inactive until approved. Each row below that changes a word is one more change in
the next notice version, so they are best approved together with the retention change: one new notice, one re-ask.

| Where | Today (consentCopy.ts) | Proposed | Why |
|---|---|---|---|
| "Who gets it" (:59) | "Anthropic, a US company, as our processor." | keep (Anthropic only, A1) | Q2 decides whether the policy may say more |
| "What is sent" (:58) | "Your message and training, food, body, recovery, steps and supplements data. No photos or Regimen tracker." | name the steps' source: "steps from Apple Health or Health Connect" (needs a line the page's geometry does not have today, consentCopy.ts:16-17); "Anything you type is sent as you type it." | Health Connect's explicit consent for a third-party transfer; Apple 5.1.3 (Q15) |
| "How long" (:60) | "With us, chats for 12 months, memories until you delete them, records without words for 13 months." | true today; the retention change's row in consentCopy.next.ts after approval | R11, R24 |
| Lead (:56) | "Zeno uses your data to coach you, make the changes you ask for and check its answers." | the retention change's lead (consentCopy.next.ts), plus "and keep you safe" if a line allows | the safety and history purposes |
| A new line | none | "Zeno can be wrong. Check anything important, and ask a doctor about health decisions." | Anthropic Commercial Terms D.3; Apple 1.4.1 |
| A new line | none (the age words appear only on refusal, lib/zeno/client/words.ts:53-54) | "Zeno is for 18 and over." | Apple 4.7.5 |
| "Help improve Zeno" (:63) | "Lets our team review your Zeno chats to improve it. Off unless you turn it on." | keep: Phase 5 built the review path (`zeno_eval_candidates`, read only through a logged door) | honest now |
| Memory sentence (:52, in the last row) | built | keep | the memory release |

The consent page and the policy stay in English in every market, as every legal line does today
(docs/zeno/build/GLOBAL_COPY_INVENTORY.md); a translation of either is counsel's per market (a global app, Q26).

### 3.4 Website lines handed to WB6 (not Zeno, found by the claims check, section 5.2)

| Website line (read 2026-11-05 at d6bb04d) | Today | Fix |
|---|---|---|
| privacy/page.tsx:69 | "encrypted local SQLite" | E above |
| privacy/page.tsx:91, :92 | "HealthKit processed on-device only", "Health Connect processed on-device only" | 2.3: reads happen on the device; the daily totals sync like other logs |
| privacy/page.tsx:31 (and no location paragraph anywhere) | "cardio sessions", with no word on location or GPS routes | a "Location (optional)" paragraph: read on the record screen (a GPS-ready preview), while recording, and when planning a route (the current position goes to openrouteservice as the start or search focus); never in the background outside a recording, with the Android notification while recording; precise or approximate; the route syncs with the activity; a planned route (its start, the current position) and a place search go to openrouteservice, which is also a section 6 subprocessor row; deleted with the activity or the account (Android readiness review 2026-11-10, finding 3; app.json:215-219, lib/commands/cardio.parts.ts:169). Drafted on awekn-website `wip/privacy-truth` |
| privacy/page.tsx:40 | "reads your steps, distance, and active calories burned" | steps and distance; older Android builds also asked for active calories, which stayed on the phone and were never saved or sent (lib/healthConnect.ts:57-59, DECISIONS 2026-11-05 23:00; finding 5). Drafted on `wip/privacy-truth` |
| privacy/page.tsx:88-90, :139 | "EU&ndash;US" (an en dash entity) | "EU-US" |
| terms/page.tsx:51 | "New users receive a 7-day free trial." | remove the trial bullet: no trial since 2026-10-05 |
| privacy and terms, the operator | "Venex Labs" | keep: the controller is Venex Labs (A3); add its registered particulars once the founder fills them |

---

