import data from "../../../content/plans.json";
import refs from "../../../content/references.json";

/** The built-in plans as the app ships them (src/content/plans.json, written by scripts/sync-plans.mjs). */
export type SitePlan = (typeof data.plans)[number];
export const PLANS: SitePlan[] = data.plans;
export const SECTIONS = data.sections as Array<{ id: string; title: string }>;
export const SOURCES = refs.sources;
export const METHODS = refs.methods;

export function plan(key: string) {
  return PLANS.find((p) => p.key === key);
}

/** a reference's number on /science, the footnote target */
export function refNumber(key: string) {
  return SOURCES.find((s) => s.key === key)?.n ?? null;
}

export function source(key: string) {
  return SOURCES.find((s) => s.key === key) ?? null;
}

const MUSCLE: Record<string, string> = {
  chest: "Chest", back: "Back", shoulders: "Shoulders", legs: "Quads", hamstrings: "Hamstrings", glutes: "Glutes",
  biceps: "Biceps", triceps: "Triceps", core: "Core", calves: "Calves", traps: "Traps", forearms: "Forearms",
};
export const muscleName = (m: string) => MUSCLE[m] ?? m;

/** "3 days a week"; a rolling cycle averages a fraction (5.25), said as "About 5 days a week", never "5.2 days" */
export function daysLine(p: SitePlan) {
  const n = p.daysPerWeek;
  if (!Number.isInteger(n)) return `About ${Math.round(n)} days a week`;
  return `${n} ${n === 1 ? "day" : "days"} a week`;
}

export function minutesLine(p: SitePlan) {
  const [a, b] = p.minutes;
  return a === b ? `${a} minutes` : `${a} to ${b} minutes`;
}

type Lift = { sets: number; reps: number[] | null; holdSeconds: number[] | null };
export function repsLine(l: Lift) {
  if (l.holdSeconds) return `${l.sets} × ${l.holdSeconds[0]} to ${l.holdSeconds[1]} s`;
  if (!l.reps) return `${l.sets} sets`;
  const [a, b] = l.reps;
  return `${l.sets} × ${a === b ? a : `${a} to ${b}`}`;
}

export function restLine(sec: number) {
  if (sec < 60) return `${sec} s`;
  const m = Math.floor(sec / 60), s = sec % 60;
  return s ? `${m}:${String(s).padStart(2, "0")}` : `${m} min`;
}

export const PLAN_COUNT = PLANS.length;
