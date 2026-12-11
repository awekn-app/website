#!/usr/bin/env node
/**
 * Sync the app's facts into the website's content (docs/v4/PLAN.md sections 4.3, 4.4, 4.5 and 11).
 *
 * Reads the app repo (default ~/awekn, or AWEKN_REPO) and writes:
 *   src/content/plans.json       the 28 built-in plans (lib/plans/catalog.data.ts), exactly as the app ships them
 *   src/content/references.json  the numbered sources for /science: 3 method notes, then every plan reference by use
 *   src/content/limits.json      the free caps and window (lib/freemiumLimits.ts) and the Pro prices
 *
 * The website never imports the app repo at build: run this by hand after the app's catalog or caps change, and
 * commit the JSON. `node scripts/sync-plans.mjs --check` exits 1 when the committed JSON is out of date.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";

const APP = process.env.AWEKN_REPO || path.join(homedir(), "awekn");
const OUT = path.join(path.dirname(new URL(import.meta.url).pathname), "..", "src", "content");
const check = process.argv.includes("--check");

function read(rel) {
  const p = path.join(APP, rel);
  if (!existsSync(p)) throw new Error(`missing ${p} (set AWEKN_REPO)`);
  return readFileSync(p, "utf8");
}

function jsonConst(src, name) {
  const m = src.match(new RegExp(`export const ${name}[^=]*= (\\[[\\s\\S]*?\\n?\\]);`));
  if (!m) throw new Error(`cannot find ${name}`);
  return JSON.parse(m[1].replace(/,\s*\]$/, "]"));
}

/* ---------- plans ---------- */
const catalog = read("lib/plans/catalog.data.ts");
const version = Number(catalog.match(/CATALOG_VERSION = (\d+)/)[1]);
const generated = catalog.match(/CATALOG_GENERATED = "([^"]+)"/)[1];
const sections = jsonConst(catalog, "SECTIONS_DATA");
const rawPlans = jsonConst(catalog, "PLANS_DATA");

const plans = rawPlans.map((p) => ({
  key: p.key,
  name: p.name,
  section: p.section,
  pitch: p.pitch,
  daysPerWeek: p.daysPerWeek,
  minutes: p.minutes,
  cycle: p.cycle,
  cycleNote: p.cycleNote,
  honestNote: p.honestNote ?? null,
  equipment: p.equipment,
  focus: p.focus,
  calendar: p.calendar,
  days: p.days.map((d) => ({
    type: d.type,
    name: d.name,
    activity: d.activity ?? null,
    lifts: (d.lifts ?? []).map((l) => ({
      name: l.name,
      sets: l.sets,
      reps: l.reps,
      holdSeconds: l.holdSeconds ?? null,
      rest: l.rest,
      note: l.note ?? null,
    })),
  })),
  perMuscle: p.perMuscle,
  why: p.why,
  refs: p.refs.map((r) => r.key),
}));

/* ---------- references ---------- */
function parseRef(reference) {
  const doi = reference.match(/doi:\s*(10\.[^\s]+?)\.?(\s|$)/i)?.[1] ?? null;
  const url = doi ? `https://doi.org/${doi}` : (reference.match(/https?:\/\/[^\s)]+/)?.[0]?.replace(/[.,]$/, "") ?? null);
  const year = reference.match(/\b(19|20)\d{2}\b/)?.[0] ?? null;
  const authors = reference.split(". ")[0].replace(/\s*\([^)]*\)/g, "").trim();
  const who = /,|et al/.test(authors) ? `${authors.split(" ")[0]} et al.` : authors;
  return { doi, url, year, short: `${who}, ${year ?? "n.d."}` };
}

const byKey = new Map();
for (const p of rawPlans) {
  for (const r of p.refs) {
    const e = byKey.get(r.key) ?? { key: r.key, reference: r.reference, plans: [] };
    e.plans.push(p.key);
    byKey.set(r.key, e);
  }
}
const planRefs = [...byKey.values()].sort((a, b) => b.plans.length - a.plans.length || a.key.localeCompare(b.key));

const methods = [
  {
    key: "rts-rpe-chart",
    title: "Estimated maxes",
    text:
      "Every estimated one-rep max is read from the RPE-10 column of the Reactive Training Systems (Tuchscherer) RPE chart at your effective reps: the reps you did plus the reps you had left. With no effort logged, a set counts as taken to failure, so an estimate is never inflated. Only sets of 10 effective reps or fewer can set an estimated max.",
    url: null,
  },
  {
    key: "food-labels",
    title: "Food data",
    text:
      "Branded foods are entered from their printed nutrition labels. Everything else comes from the food database bundled in the app, searched on your phone with no signal needed.",
    url: null,
  },
  {
    key: "who-activity",
    title: "Weekly activity line",
    text:
      "The weekly cardio view measures your active minutes against the World Health Organization guideline of at least 150 minutes of moderate activity a week, with vigorous minutes counted double.",
    url: "https://www.who.int/publications/i/item/9789240015128",
  },
];

let n = 0;
const references = {
  generated,
  methods: methods.map((m) => ({ n: ++n, ...m })),
  sources: planRefs.map((r) => ({ n: ++n, key: r.key, reference: r.reference, ...parseRef(r.reference), plans: r.plans })),
};

/* ---------- limits ---------- */
const fl = read("lib/freemiumLimits.ts");
const num = (re) => Number(fl.match(re)?.[1]);
const limits = {
  freeWindowDays: num(/FREE_WINDOW_DAYS_ALL = (\d+)/),
  freeCaps: {
    splits: num(/splits: (\d+)/),
    customExercises: num(/customExercises: (\d+)/),
    mealPlans: num(/mealPlans: (\d+)/),
  },
  // App Store Connect, Awekn Pro (monthly raised to US$9.99 from 2026-12-13; yearly US$39.99 since 2026-10-05). The app
  // reads prices from the store at run time, so the US price points live here; re-check in App Store Connect before a
  // price change ships.
  pro: { currency: "USD", monthly: 9.99, yearly: 39.99, trial: false, lifetime: false },
};
for (const [k, v] of Object.entries({ ...limits.freeCaps, freeWindowDays: limits.freeWindowDays })) {
  if (!Number.isFinite(v)) throw new Error(`could not read ${k} from lib/freemiumLimits.ts`);
}

const outputs = {
  "plans.json": { version, generated, sections, plans },
  "references.json": references,
  "limits.json": limits,
};

let stale = false;
for (const [file, data] of Object.entries(outputs)) {
  const p = path.join(OUT, file);
  const text = JSON.stringify(data, null, 1) + "\n";
  if (check) {
    if (!existsSync(p) || readFileSync(p, "utf8") !== text) { stale = true; console.error(`stale: ${file}`); }
  } else {
    writeFileSync(p, text);
    console.log(`wrote src/content/${file}`);
  }
}
if (check && stale) process.exit(1);
console.log(`${plans.length} plans, ${planRefs.length} sources, free window ${limits.freeWindowDays} days`);
