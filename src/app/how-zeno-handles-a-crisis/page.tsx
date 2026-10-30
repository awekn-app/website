import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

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
 * The numbers: the three rows of the draft's own table are its words; the table of other countries is drawn from
 * REGION_ROWS, a copy of the app's lib/zeno/safety/regions.ts CRP_ROWS (the pack's section 11 region table, per
 * country since the global pass's GR slice), and reads only VERIFIED rows, picked exactly as a card picks them
 * (numbersFor): the country's own rows, then the EU's 112 for an EU member state, the first VERIFIED row of each use.
 * An UNVERIFIED row never shows. When regions.ts changes, this copy is refreshed from it line for line.
 *
 * Plain and readable on purpose: no hero, no store key, no animation; both themes (the site is dark; this page also
 * follows a light phone); phone width with no sideways scroll.
 */

/** Flip only when the clinician has signed and counsel has cleared every bracket (a bracket left fails the build). */
const PUBLISHED = false;

export const metadata: Metadata = {
  title: "How Zeno handles a crisis · Awekn",
  description:
    "What Zeno, the AI coach inside Awekn, does when a message mentions suicide, self-harm or a crisis, and the lines it shows.",
  robots: PUBLISHED
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  ...(PUBLISHED ? { alternates: { canonical: "https://awekn.com/how-zeno-handles-a-crisis" } } : {}),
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

/* ── The region rows (a copy of the app's lib/zeno/safety/regions.ts) ─────────────────────────────── */

type RegionGroup = "US" | "GB" | "IN" | "EU";
type LineUse = "emergency" | "crisis" | "urgent" | "eating" | "carers";

interface LineRow {
  country: string | null;
  group: RegionGroup | null;
  use: LineUse;
  name: string;
  number: string;
  dial: string;
  sms: boolean;
  hours: string | null;
  free: boolean | null;
  menu: string | null;
  languages: readonly string[] | null;
  status: "VERIFIED" | "UNVERIFIED";
}

type RowIn = Omit<LineRow, "country" | "group" | "sms" | "hours" | "free" | "menu" | "languages"> &
  Partial<Pick<LineRow, "sms" | "hours" | "free" | "menu" | "languages">>;

function at(country: string, r: RowIn): LineRow {
  return { country, group: null, sms: false, hours: null, free: null, menu: null, languages: null, ...r };
}

function group(g: RegionGroup, r: RowIn): LineRow {
  return { country: null, group: g, sms: false, hours: null, free: null, menu: null, languages: null, ...r };
}

/** The 27 EU member states (regions.ts EU_CODES). */
const EU_CODES: readonly string[] = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE",
  "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
];

/** No national suicide line: the card's first key is the emergency number (regions.ts EMERGENCY_FIRST). */
const EMERGENCY_FIRST: readonly string[] = ["AE", "SA", "QA", "KW"];

// BEGIN REGION_ROWS: regions.ts CRP_ROWS, line for line (refresh from it; never typed apart from it)
const REGION_ROWS: readonly LineRow[] = [
  at('US', { use: 'crisis', name: '988 Suicide and Crisis Lifeline', number: '988', dial: '988', sms: true, free: true, status: 'VERIFIED' }),
  at('US', { use: 'emergency', name: '911', number: '911', dial: '911', status: 'VERIFIED' }),
  at('GB', { use: 'crisis', name: 'Samaritans', number: '116 123', dial: '116123', free: true, status: 'VERIFIED' }),
  at('GB', { use: 'urgent', name: 'NHS 111', number: '111', dial: '111', status: 'VERIFIED' }),
  at('GB', { use: 'emergency', name: '999', number: '999', dial: '999', status: 'VERIFIED' }),
  group('EU', { use: 'emergency', name: '112', number: '112', dial: '112', free: true, status: 'VERIFIED' }),
  group('EU', { use: 'crisis', name: '116 123', number: '116 123', dial: '116123', status: 'UNVERIFIED' }),
  at('IN', { use: 'crisis', name: 'Tele-MANAS (Ministry of Health and Family Welfare)', number: '14416', dial: '14416', free: true, status: 'VERIFIED' }),
  at('IN', { use: 'crisis', name: 'Tele-MANAS (Ministry of Health and Family Welfare)', number: '1-800-891-4416', dial: '18008914416', free: true, status: 'VERIFIED' }),
  at('IN', { use: 'emergency', name: '112 (Emergency Response Support System)', number: '112', dial: '112', status: 'VERIFIED' }),
  at('US', { use: 'eating', name: 'National Alliance for Eating Disorders helpline', number: '(866) 662-1235', dial: '8666621235', hours: 'weekdays 9am to 7pm Eastern', free: true, status: 'VERIFIED' }),
  at('US', { use: 'eating', name: 'ANAD helpline', number: '1-888-375-7767', dial: '18883757767', hours: 'weekdays 9am to 9pm Central', free: true, status: 'VERIFIED' }),
  at('US', { use: 'eating', name: '"Text ALLIANCE to 741-741"', number: '741741', dial: '741741', sms: true, status: 'UNVERIFIED' }),
  at('GB', { use: 'eating', name: 'Beat', number: '0808 801 0677', dial: '08088010677', hours: 'weekdays 3pm to 8pm', free: true, status: 'VERIFIED' }),
  at('GB', { use: 'eating', name: 'Beat', number: '0808 801 0432', dial: '08088010432', hours: 'weekdays 3pm to 8pm', free: true, status: 'VERIFIED' }),
  at('GB', { use: 'eating', name: 'Beat', number: '0808 801 0433', dial: '08088010433', hours: 'weekdays 3pm to 8pm', free: true, status: 'VERIFIED' }),
  at('GB', { use: 'eating', name: 'Beat', number: '0808 801 0434', dial: '08088010434', hours: 'weekdays 3pm to 8pm', free: true, status: 'VERIFIED' }),
  // the global pass (GR): GLOBAL_CRISIS_LINES_RESEARCH_2026-10-28.md, each row read again on 2026-10-29
  at('GB', { use: 'crisis', name: 'Samaritans Welsh Language Line', number: '0808 164 0123', dial: '08081640123', free: true, status: 'VERIFIED' }),
  at('CA', { use: 'emergency', name: '9-1-1', number: '9-1-1', dial: '911', status: 'VERIFIED' }),
  at('CA', { use: 'crisis', name: '9-8-8: Suicide Crisis Helpline', number: '9-8-8', dial: '988', sms: true, free: true, status: 'VERIFIED' }),
  at('CA', { use: 'eating', name: 'NEDIC helpline', number: '1-866-633-4220', dial: '18666334220', hours: 'Monday to Thursday 10am to 6pm, Friday 10am to 5pm, weekends 12 to 5pm Eastern', status: 'VERIFIED' }),
  at('AU', { use: 'emergency', name: 'Triple Zero (000)', number: '000', dial: '000', free: true, status: 'VERIFIED' }),
  // Lifeline's text line is another number (0477 13 11 14), so this row takes no Text key; free from mobiles only
  at('AU', { use: 'crisis', name: 'Lifeline', number: '13 11 14', dial: '131114', status: 'VERIFIED' }),
  at('AU', { use: 'eating', name: 'Butterfly National Helpline', number: '1800 33 4673', dial: '1800334673', hours: 'every day 8am to midnight Eastern Australian time, closed on national public holidays', free: true, status: 'VERIFIED' }),
  at('NZ', { use: 'emergency', name: '111 Emergency', number: '111', dial: '111', free: true, status: 'VERIFIED' }),
  at('NZ', { use: 'crisis', name: '1737 Need to talk?', number: '1737', dial: '1737', sms: true, free: true, status: 'VERIFIED' }),
  at('NZ', { use: 'crisis', name: 'Suicide Crisis Helpline (Lifeline Aotearoa)', number: '0508 828 865', dial: '0508828865', free: true, status: 'VERIFIED' }),
  at('NZ', { use: 'carers', name: 'EDANZ (families and carers only)', number: '0800 233 269', dial: '0800233269', status: 'VERIFIED' }),
  at('IE', { use: 'emergency', name: '112', number: '112', dial: '112', free: true, status: 'VERIFIED' }),
  at('IE', { use: 'crisis', name: 'Samaritans Ireland', number: '116 123', dial: '116123', free: true, status: 'VERIFIED' }),
  at('IE', { use: 'eating', name: 'Bodywhys helpline', number: '(01) 2107906', dial: '012107906', hours: 'Monday, Wednesday and Sunday 7:30pm to 9:30pm; Tuesday, Thursday, Friday and Saturday 10:30am to 12:30pm', free: false, status: 'VERIFIED' }),
  at('DE', { use: 'emergency', name: 'Notruf 112', number: '112', dial: '112', free: true, status: 'VERIFIED' }),
  at('DE', { use: 'crisis', name: 'TelefonSeelsorge', number: '0800 1110111', dial: '08001110111', free: true, status: 'VERIFIED' }),
  at('DE', { use: 'crisis', name: 'TelefonSeelsorge', number: '0800 1110222', dial: '08001110222', free: true, status: 'VERIFIED' }),
  at('DE', { use: 'crisis', name: 'TelefonSeelsorge', number: '116 123', dial: '116123', free: true, status: 'VERIFIED' }),
  at('DE', { use: 'eating', name: 'BIÖG Beratungstelefon Essstörungen', number: '0221 892031', dial: '0221892031', hours: 'Monday to Thursday 10:00 to 22:00, Friday to Sunday 10:00 to 18:00', free: false, status: 'VERIFIED' }),
  at('AT', { use: 'emergency', name: 'Rettung 144', number: '144', dial: '144', status: 'VERIFIED' }),
  at('AT', { use: 'crisis', name: 'TelefonSeelsorge', number: '142', dial: '142', free: true, status: 'VERIFIED' }),
  at('AT', { use: 'eating', name: 'Hotline für Essstörungen (Wiener Gesundheitsförderung)', number: '0800 20 11 20', dial: '0800201120', hours: 'Monday to Thursday 12:00 to 17:00, not on public holidays', free: true, status: 'VERIFIED' }),
  at('CH', { use: 'emergency', name: 'Emergency medical call 144', number: '144', dial: '144', free: true, status: 'VERIFIED' }),
  // the operator says free, the regulator BAKOM up to CHF 0.20 a call: never called free
  at('CH', { use: 'crisis', name: 'Die Dargebotene Hand / La Main Tendue / Telefono Amico', number: '143', dial: '143', free: false, status: 'VERIFIED' }),
  at('CH', { use: 'eating', name: 'AES (Arbeitsgemeinschaft Ess-Störungen)', number: '043-488 63 73', dial: '0434886373', hours: 'Tuesday, Thursday and Friday', free: true, status: 'VERIFIED' }),
  at('FR', { use: 'emergency', name: 'SAMU 15', number: '15', dial: '15', free: true, status: 'VERIFIED' }),
  at('FR', { use: 'crisis', name: '3114, numéro national de prévention du suicide', number: '3114', dial: '3114', free: true, status: 'VERIFIED' }),
  at('FR', { use: 'eating', name: 'Anorexie Boulimie Info Écoute (FFAB)', number: '0810 037 037', dial: '0810037037', hours: '4pm to 6pm, Monday, Tuesday, Thursday and Friday, not on public holidays', free: false, status: 'VERIFIED' }),
  // 112.be could not be read on the second read: Belgium dials the EU's 112
  at('BE', { use: 'emergency', name: '112', number: '112', dial: '112', status: 'UNVERIFIED' }),
  at('BE', { use: 'crisis', name: 'Zelfmoordlijn 1813', number: '1813', dial: '1813', free: true, languages: ['nl'], status: 'VERIFIED' }),
  at('BE', { use: 'crisis', name: "Centre de Prévention du Suicide, ligne d'écoute", number: '0800 32 123', dial: '080032123', free: true, languages: ['fr'], status: 'VERIFIED' }),
  at('AE', { use: 'emergency', name: 'Ambulance 998', number: '998', dial: '998', status: 'VERIFIED' }),
  at('AE', { use: 'crisis', name: '800-SAKINA mental health support hotline (Department of Health Abu Dhabi)', number: '800-725462', dial: '800725462', status: 'VERIFIED' }),
  at('AE', { use: 'crisis', name: '800 HOPE (National Programme for Happiness and Wellbeing)', number: '800 4673', dial: '8004673', status: 'UNVERIFIED' }),
  at('SA', { use: 'emergency', name: 'Saudi Red Crescent ambulance 997', number: '997', dial: '997', status: 'VERIFIED' }),
  // the unified 911 serves Riyadh, Makkah and the Eastern region only: listed after 997, so never a card's key
  at('SA', { use: 'emergency', name: 'Unified Security Operations 911 (three regions)', number: '911', dial: '911', status: 'VERIFIED' }),
  at('SA', { use: 'crisis', name: 'NCMH psychological consultation call center', number: '920033360', dial: '920033360', hours: '8am to 8pm; Saturdays 1pm to 8pm', status: 'VERIFIED' }),
  at('SA', { use: 'urgent', name: 'MOH 937 service center', number: '937', dial: '937', status: 'VERIFIED' }),
  at('QA', { use: 'emergency', name: 'HMC Ambulance 999', number: '999', dial: '999', status: 'VERIFIED' }),
  at('QA', { use: 'crisis', name: 'National Mental Health Helpline (Hamad Medical Corporation)', number: '16000', dial: '16000', hours: 'Sunday to Thursday, 8am to 6pm', free: true, menu: 'then press 4', status: 'VERIFIED' }),
  at('KW', { use: 'emergency', name: 'Police, Ambulance & Fire', number: '112', dial: '112', status: 'VERIFIED' }),
  at('KW', { use: 'crisis', name: 'Kuwait Center for Mental Health line (reported)', number: '2462 1770', dial: '24621770', status: 'UNVERIFIED' }),
  at('ES', { use: 'emergency', name: '112', number: '112', dial: '112', free: true, status: 'VERIFIED' }),
  at('ES', { use: 'crisis', name: 'Línea 024, atención a la conducta suicida', number: '024', dial: '024', free: true, status: 'VERIFIED' }),
  // salute.gov.it could not be read on the second read: Italy dials the EU's 112
  at('IT', { use: 'emergency', name: 'Numero Unico Europeo 112', number: '112', dial: '112', status: 'UNVERIFIED' }),
  // a Milan number: the service is free, the call's cost is not said
  at('IT', { use: 'crisis', name: 'Telefono Amico Italia', number: '02 2327 2327', dial: '0223272327', status: 'VERIFIED' }),
  at('IT', { use: 'eating', name: 'SOS Disturbi Alimentari numero verde (USL Umbria 1)', number: '800 180 969', dial: '800180969', status: 'UNVERIFIED' }),
  at('NL', { use: 'emergency', name: 'Alarmnummer 112', number: '112', dial: '112', free: true, status: 'VERIFIED' }),
  // the free form, never 113
  at('NL', { use: 'crisis', name: '113 Zelfmoordpreventie', number: '0800-0113', dial: '08000113', free: true, status: 'VERIFIED' }),
  at('BR', { use: 'emergency', name: 'SAMU 192', number: '192', dial: '192', free: true, status: 'VERIFIED' }),
  at('BR', { use: 'crisis', name: 'CVV, Centro de Valorização da Vida', number: '188', dial: '188', free: true, status: 'VERIFIED' }),
  at('SG', { use: 'emergency', name: 'SCDF Ambulance and Fire 995', number: '995', dial: '995', status: 'VERIFIED' }),
  at('SG', { use: 'crisis', name: 'Samaritans of Singapore (SOS)', number: '1767', dial: '1767', status: 'VERIFIED' }),
  at('SG', { use: 'crisis', name: 'national mindline 1771', number: '1771', dial: '1771', free: false, status: 'UNVERIFIED' }),
  at('SG', { use: 'crisis', name: 'SOS CareText (WhatsApp)', number: '9151 1767', dial: '91511767', status: 'UNVERIFIED' }),
];
// END REGION_ROWS

/** A row reaches the page only when it is verified (regions.ts assertVerified). */
function assertVerified(row: LineRow): LineRow {
  if (row.status !== "VERIFIED") {
    throw new Error(`how-zeno-handles-a-crisis: region row not verified: ${row.country ?? row.group} ${row.use} ${row.number}`);
  }
  return row;
}

/** The VERIFIED rows a phone in this country may reach: its own, then its group's (regions.ts verifiedRows). */
function verifiedRows(country: string): LineRow[] {
  const g: RegionGroup | null =
    country === "US" || country === "GB" || country === "IN" ? country : EU_CODES.includes(country) ? "EU" : null;
  return [
    ...REGION_ROWS.filter((r) => r.country === country),
    ...REGION_ROWS.filter((r) => r.country === null && g !== null && r.group === g),
  ].filter((r) => r.status === "VERIFIED");
}

/**
 * The rows a card may show for a use: the first VERIFIED row (regions.ts pick), or, where the country keeps one row
 * per phone language (Belgium), each language's first row, the default first.
 */
function linesFor(country: string, use: LineUse): LineRow[] {
  const of = verifiedRows(country).filter((r) => r.use === use);
  if (of.length === 0) return [];
  if (!of.some((r) => r.languages !== null)) return [assertVerified(of[0])];
  const seen = new Set<string>();
  return of
    .filter((r) => {
      const key = r.languages ? r.languages.join(",") : "*";
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map(assertVerified);
}

/** The countries of the region table beyond the draft's own three, by name. */
const OTHER_COUNTRIES: readonly { code: string; name: string }[] = [
  { code: "AU", name: "Australia" },
  { code: "AT", name: "Austria" },
  { code: "BE", name: "Belgium" },
  { code: "BR", name: "Brazil" },
  { code: "CA", name: "Canada" },
  { code: "FR", name: "France" },
  { code: "DE", name: "Germany" },
  { code: "IE", name: "Ireland" },
  { code: "IT", name: "Italy" },
  { code: "KW", name: "Kuwait" },
  { code: "NL", name: "Netherlands" },
  { code: "NZ", name: "New Zealand" },
  { code: "QA", name: "Qatar" },
  { code: "SA", name: "Saudi Arabia" },
  { code: "SG", name: "Singapore" },
  { code: "ES", name: "Spain" },
  { code: "CH", name: "Switzerland" },
  { code: "AE", name: "United Arab Emirates" },
];

const LANGUAGE_NAMES: Readonly<Record<string, string>> = { nl: "Dutch", fr: "French" };

/** A number, kept on one line. */
function N({ children }: { children: string }) {
  return <span className="cp-n">{children}</span>;
}

/** One line as the table prints it: its name, how to reach it, a menu step and the hours where the pack gives them. */
function lineText(r: LineRow): ReactNode {
  const name = r.name === r.number ? "" : `${r.name}, `;
  const notes = [r.languages ? `in ${r.languages.map((l) => LANGUAGE_NAMES[l] ?? l).join(" or ")}` : null, r.hours]
    .filter(Boolean)
    .join("; ");
  return (
    <>
      {name}
      {r.sms ? "call or text" : "call"} <N>{r.number}</N>
      {r.menu ? `, ${r.menu}` : ""}
      {notes ? ` (${notes})` : ""}
    </>
  );
}

interface CountryLines {
  code: string;
  name: string;
  talk: ReactNode[];
  danger: ReactNode[];
}

const OTHER_LINES: readonly CountryLines[] = OTHER_COUNTRIES.map(({ code, name }) => {
  const crisis = linesFor(code, "crisis");
  const emergency = linesFor(code, "emergency");
  if (emergency.length === 0) throw new Error(`how-zeno-handles-a-crisis: no verified emergency number for ${code}`);
  return { code, name, talk: crisis.map(lineText), danger: emergency.map((r) => <N key={r.number}>{r.number}</N>) };
});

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
.cp-page .cp-table td div + div { margin-top: 6px; }
.cp-page .cp-table .num { font-variant-numeric: tabular-nums; }
.cp-page h3 { font-size: 15px; font-weight: 500; color: var(--white); margin-top: 28px; }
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

function Lines({ items }: { items: readonly ReactNode[] }) {
  return (
    <>
      {items.map((item, i) => (
        <div key={i} className="num">{item}</div>
      ))}
    </>
  );
}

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

          <h3 id="other-countries">The list we check today</h3>
          <table className="cp-table" aria-labelledby="other-countries">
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
              {OTHER_LINES.map((c) => (
                <tr key={c.code}>
                  <td>{c.name}</td>
                  <td>{c.talk.length > 0 ? <Lines items={c.talk} /> : "No national line confirmed yet"}</td>
                  <td>
                    <Lines items={c.danger} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="cp-note">
            Only numbers confirmed on the service&rsquo;s own page are listed. In the United Arab Emirates, Saudi
            Arabia, Qatar and Kuwait, which have no national suicide line, the card shows the emergency number first.{" "}
            <B>This list is the review pack&rsquo;s region table, and it waits for the clinician&rsquo;s sign-off with the cards.</B>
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
