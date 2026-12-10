/**
 * Who is asked before analytics runs (the privacy policy, section 1B): the European Economic Area, the United Kingdom
 * and Switzerland, by the browser's time zone or language region (either one counts; unknown reads as asked). The
 * same rule as the app's lib/privacy/analyticsRegion.ts.
 *
 * The verdict is worked out once, before first paint, by a small script in the page head (consentBootScript, written
 * from bootVerdict below so there is one copy of the rule). It sets <html data-consent="ask|run|off">: "ask" shows the
 * banner that is already in the server HTML (globals.css hides it otherwise), so it paints with the page instead of
 * arriving after hydration, and moves nothing. ProductAnalytics reads the same attribute; nothing loads before "run"
 * or the person's Allow.
 */
export const CONSENT_FIRST_REGIONS: readonly string[] = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL",
  "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH",
  "GP", "MQ", "GF", "RE", "YT", "MF", "GG", "JE", "IM", "GI", "AX",
];
const OUTSIDE_EUROPE_ZONES: readonly string[] = [
  "Europe/Moscow", "Europe/Istanbul", "Europe/Minsk", "Europe/Kiev", "Europe/Kyiv", "Europe/Simferopol", "Europe/Volgograd",
  "Europe/Samara", "Europe/Ulyanovsk", "Europe/Astrakhan", "Europe/Saratov", "Europe/Kirov", "Europe/Kaliningrad",
];
const CONSENT_FIRST_ZONES: readonly string[] = [
  "Atlantic/Reykjavik", "Atlantic/Canary", "Atlantic/Madeira", "Atlantic/Azores", "Atlantic/Faroe", "Arctic/Longyearbyen",
  "Indian/Reunion", "Indian/Mayotte", "America/Guadeloupe", "America/Martinique", "America/Cayenne", "America/Marigot",
];

export type Choice = "on" | "off" | null;
export type Verdict = "run" | "ask" | "off";
export const CHOICE_KEY = "awekn.analytics_choice.v1";

type BootData = { key: string; regions: readonly string[]; zones: readonly string[]; outside: readonly string[] };
const DATA: BootData = { key: CHOICE_KEY, regions: CONSENT_FIRST_REGIONS, zones: CONSENT_FIRST_ZONES, outside: OUTSIDE_EUROPE_ZONES };

/**
 * What runs: a refusal signal (Global Privacy Control or Do Not Track) wins, then the stored choice, then the region's
 * start (asked in the EEA, the UK and Switzerland, or when the time zone is unknown). Self-contained on purpose (no
 * outer references): its source is serialised into the page head.
 */
export function bootVerdict(d: BootData): Verdict {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  if (nav.globalPrivacyControl === true || nav.doNotTrack === "1") return "off";
  let choice: string | null = null;
  try { choice = localStorage.getItem(d.key); } catch { /* storage blocked: no stored choice */ }
  if (choice === "on") return "run";
  if (choice === "off") return "off";
  let tz: string | null = null;
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { /* unknown */ }
  if (typeof tz !== "string" || !tz) return "ask";
  if (d.zones.indexOf(tz) >= 0) return "ask";
  if (tz.indexOf("Europe/") === 0 && d.outside.indexOf(tz) < 0) return "ask";
  const langs = nav.languages && nav.languages.length ? nav.languages : [nav.language];
  for (const l of langs) {
    const r = (l || "").split("-")[1];
    if (r && d.regions.indexOf(r.toUpperCase()) >= 0) return "ask";
  }
  return "run";
}

/** The verdict for this browser (the client half; the head script has normally set it already). */
export function verdictHere(): Verdict {
  const set = document.documentElement.dataset.consent;
  if (set === "run" || set === "ask" || set === "off") return set;
  return bootVerdict(DATA);
}

/** The head script: sets <html data-consent> before first paint. On any error it asks (never runs without a verdict). */
export function consentBootScript(): string {
  return `try{document.documentElement.dataset.consent=(${bootVerdict.toString()})(${JSON.stringify(DATA)})}catch(e){document.documentElement.dataset.consent="ask"}`;
}
