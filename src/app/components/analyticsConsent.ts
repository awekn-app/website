/**
 * Who is asked before analytics runs (the privacy policy, section 1B): the European Economic Area, the United Kingdom
 * and Switzerland, by the browser's time zone or language region (either one counts; unknown reads as asked). The
 * same rule as the app's lib/privacy/analyticsRegion.ts. Pure.
 */
export const CONSENT_FIRST_REGIONS: ReadonlySet<string> = new Set([
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL",
  "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH",
  "GP", "MQ", "GF", "RE", "YT", "MF", "GG", "JE", "IM", "GI", "AX",
]);
const OUTSIDE_EUROPE_ZONES = new Set([
  "Europe/Moscow", "Europe/Istanbul", "Europe/Minsk", "Europe/Kiev", "Europe/Kyiv", "Europe/Simferopol", "Europe/Volgograd",
  "Europe/Samara", "Europe/Ulyanovsk", "Europe/Astrakhan", "Europe/Saratov", "Europe/Kirov", "Europe/Kaliningrad",
]);
const CONSENT_FIRST_ZONES = new Set([
  "Atlantic/Reykjavik", "Atlantic/Canary", "Atlantic/Madeira", "Atlantic/Azores", "Atlantic/Faroe", "Arctic/Longyearbyen",
  "Indian/Reunion", "Indian/Mayotte", "America/Guadeloupe", "America/Martinique", "America/Cayenne", "America/Marigot",
]);

export function askFirst(timeZone: string | null | undefined, languages: readonly string[]): boolean {
  if (typeof timeZone === "string" && timeZone) {
    if (CONSENT_FIRST_ZONES.has(timeZone)) return true;
    if (timeZone.startsWith("Europe/") && !OUTSIDE_EUROPE_ZONES.has(timeZone)) return true;
  } else {
    return true;
  }
  return languages.some((l) => {
    const r = l.split("-")[1]?.toUpperCase();
    return !!r && CONSENT_FIRST_REGIONS.has(r);
  });
}

export type Choice = "on" | "off" | null;
export const CHOICE_KEY = "awekn.analytics_choice.v1";

/** What runs: a refusal signal wins, then the stored choice, then the region's start. */
export function decide(o: { signal: boolean; choice: Choice; askFirst: boolean }): "run" | "ask" | "off" {
  if (o.signal) return "off";
  if (o.choice === "on") return "run";
  if (o.choice === "off") return "off";
  return o.askFirst ? "ask" : "run";
}
