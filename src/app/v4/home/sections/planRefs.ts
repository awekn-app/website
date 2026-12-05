// The five references the home page sets like a page of footnotes (PLAN.md 3.6). The reference data, its number
// on /science and the counts all come from the synced catalog (src/content/plans.json, references.json); only
// the short display form (authors, shortened title, journal) is set here. A key the catalog drops fails the build.
import { PLAN_COUNT, SOURCES } from "../../pages/plans";

type Display = { key: string; authors: string; title: string; journal: string };

const PICKS: Display[] = [
  { key: "schoenfeld2016freq", authors: "Schoenfeld, Ogborn, Krieger", title: "Effects of resistance training frequency on measures of muscle hypertrophy", journal: "Sports Med" },
  { key: "pelland2026", authors: "Pelland et al.", title: "The resistance training dose response", journal: "Sports Med" },
  { key: "remmert_session", authors: "Remmert et al.", title: "Is there too much of a good thing?", journal: "SportRxiv preprint" },
  { key: "schoenfeld2019freq", authors: "Schoenfeld, Grgic, Krieger", title: "How many times per week should a muscle be trained to maximize muscle hypertrophy?", journal: "J Sports Sci" },
  { key: "roberts2020", authors: "Roberts, Nuckols, Krieger", title: "Sex differences in resistance training", journal: "J Strength Cond Res" },
];

export type PlanRef = Display & { n: number; year: string; uses: number };

// newest first, each set with its year (a run of global /science numbers like 4, 5, 7 read as gaps on the home page);
// the /science number stays the link target
export const HOME_REFS: PlanRef[] = PICKS.map((d) => {
  const src = SOURCES.find((s) => s.key === d.key);
  if (!src) throw new Error(`planRefs: ${d.key} is not in src/content/references.json`);
  return { ...d, n: src.n, year: src.year, uses: src.plans.length };
}).sort((a, b) => Number(b.year) - Number(a.year) || a.n - b.n);

export { PLAN_COUNT };
export const SOURCE_COUNT = SOURCES.length;
