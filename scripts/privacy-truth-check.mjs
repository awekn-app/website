// The privacy page says what the app collects (awekn Android readiness review 2026-11-10, findings 3 and 5; awekn
// docs/zeno/review/COMPLIANCE_PACK.md 3.4 and docs/ANDROID_PLAY_LISTING.md section 2). Run before publishing:
//   node scripts/privacy-truth-check.mjs [path/to/privacy/page.tsx]
// Exit 0 when every line holds; 1 with the failing lines.
import fs from "node:fs";

const file = process.argv[2] ?? new URL("../src/app/privacy/page.tsx", import.meta.url);
const page = fs.readFileSync(file, "utf8");
const fails = [];
const must = (what, ok) => { if (!ok) fails.push(what); };

// finding 3: location and GPS routes are disclosed (the record screen's GPS-ready preview and the route planner read
// the position too: app/cardio/record/index.tsx, app/cardio/record/plan.tsx, lib/cardio/gps/routing.ts)
must("a Location paragraph", page.includes("<strong>Location (optional).</strong>"));
must("location is read while recording, on the record screen and when planning", page.includes("reads it while you record (and on the record screen beforehand, to show that GPS is ready) and when you plan a route"));
must("no claim that location is read only while recording", !page.includes("reads it only while that recording runs") && !page.includes("does not read your location at any other time"));
must("never in the background outside a recording", page.includes("Awekn never reads your location in the background except during a recording you started."));
must("a planned route starts at the current position", page.includes("If you plan a route, your current position as its start and the destination or distance you pick,"));
must("precise or approximate", page.includes("You can allow precise or approximate location."));
must("the route syncs", page.includes("The route is saved with the activity and syncs to our servers"));
must("the route planner is named", page.includes("openrouteservice"));
must("openrouteservice is a subprocessor row", page.includes("<strong>openrouteservice</strong> (HeiGIT gGmbH, route planning)"));
must("cardio sessions carry their route", page.includes("cardio sessions (with the GPS route of any session you record"));
// finding 1: the device identifier sent for push and sync
must("a Device identifier paragraph", page.includes("<strong>Device identifier.</strong>"));
must("sent whether or not notifications are allowed", page.includes("whether or not you allow notifications"));
// finding 5: Health Connect is steps and distance; the totals sync, not on-device only
must("Health Connect names its exact types", page.includes("Awekn uses Google Health Connect for exactly these data types. <em>Read:</em> your steps and distance,") && page.includes("your weight and body fat percentage, to add"));
must("no current read of active calories", !page.includes("reads your steps, distance, and active calories burned"));
must("no on-device-only claim", !/processed on-device only|is processed on your device|The data is processed on your device/.test(page));
must("Apple Health totals sync", /[Rr]eads from Apple Health happen on your device; the daily step and distance totals the app logs from them sync to our servers like your other logs/.test(page));
must("Health Connect totals sync", page.includes("Health Connect reads happen on your device; the daily step and distance totals the app logs from them sync to our servers like your other logs"));
// ready audit 2026-12-11 P1-4: imported weigh-ins and body fat reach the server and Zeno (lib/bodyweight/healthBody.ts)
must("Apple Health weigh-ins sync and reach Zeno", page.includes("The weigh-ins and body fat readings you import from Apple Health are saved to your Awekn weight log, which syncs to our servers like your other logs and, if you turn Zeno on, is part of what Zeno reads."));
must("Health Connect weigh-ins sync and reach Zeno", page.includes("The weigh-ins and body fat readings you import from Health Connect are saved to your Awekn weight log, which syncs to our servers like your other logs and, if you turn Zeno on, is part of what Zeno reads."));
must("3A names imported weigh-ins", page.includes("Weigh-ins and body fat you import from Apple Health or Health Connect join your weight log, which is part of that summary too."));
// awekn gap hunt P1 review (2026-11-26): the import's AI step, the Telegram row and the export's name
// defect 3: the "asks you first" wording only while IMPORT_AI_CHOICE_LIVE is true (the app's switch is released); the
// row names Strong and no longer says the step is Hevy only
const choiceFlag = page.match(/const IMPORT_AI_CHOICE_LIVE = (true|false);/);
must("the import AI choice flag is declared", !!choiceFlag);
const askFirst = (page.match(/the app asks you first/g) ?? []).length;
must("the 'asks you first' wording appears once, behind the flag", askFirst === 1 && /IMPORT_AI_CHOICE_LIVE \? \(\s*<p><strong>Importing from Hevy or Strong\.<\/strong>[^<]*Matching exercise names with AI is optional and the app asks you first/.test(page));
must("today's wording (no choice) is the flag's other branch", /\) : \(\s*<p><strong>Importing from Hevy or Strong\.<\/strong> Your export file is read on your phone\. If Awekn cannot read some exercise names/.test(page));
must("the Anthropic row names Hevy or Strong", page.includes("the import's AI step, only when you import a Hevy or Strong file Awekn cannot fully read") && page.includes("if you import from Hevy or Strong, the exercise names in your file"));
must("the Anthropic row no longer says Hevy only", !page.includes("the Hevy import's AI step"));
// defect 4: health-consent alerts carry no account id; service alerts are listed
must("the Telegram row lists service alerts", page.includes("Service alerts (for example a Zeno limit or review access applied to an account) may carry your account identifier and nothing else about you."));
must("the Telegram row says health-consent alerts carry no id", page.includes("Alerts about health-data consent (a withdrawal, or an erasure running late) carry no account identifier."));
// the export row's name as the app shows it
must("no stale 'Export Data' row name", !page.includes("Settings &gt; Account &gt; Export Data"));
// defect 5: free Zeno is described: one report every 4 weeks (founder 2026-12-17)
must("3A describes the free report", page.includes("without a subscription you get one Zeno report on your own logs every 4 weeks. The first report opens 4 weeks after you join, and each one stays open for 7 days") && !/free taste|suggested questions|free questions/.test(page));

// b167-applewords (2026-12-17): the app's code against the page
must("the sleep average is said where Health data is", page.includes("your average sleep over the last 7 nights is part of the summary that goes through our servers to our AI provider") && !page.includes("Sleep stays on your phone."));
must("the first name is said to be sent", page.includes("We send your first name, taken from the name on your profile") && !page.includes("We never send your name"));
must("Zeno chats have no schedule and no choice of months", page.includes("we do not delete them on a schedule") && !/12 months and then deleted|for 3 months if you choose|choose how long chats/.test(page));
must("the store's age range stays on the phone", page.includes("<strong>Age range from your store.</strong>") && page.includes("is not sent to our servers"));
must("workout figures left analytics in 1.0.15", page.includes("A finished workout is counted without its duration, sets or volume"));
must("an Apple account is not asked for a name", page.includes("If you signed in with Apple we do not ask for your name"));

// house rule: no em or en dash characters in the new words
must("no em or en dash character", !/[–—]/.test(page));

if (fails.length) {
  console.error(`privacy-truth-check: ${fails.length} failed\n- ` + fails.join("\n- "));
  process.exit(1);
}
console.log("privacy-truth-check: all lines hold");
