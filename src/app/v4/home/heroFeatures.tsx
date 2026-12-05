import { BarbellGlyph, FoodGlyph, MarkGlyph, RecordCoin, RouteGlyph } from "../ui/Glyphs";

/** The hero tiles' features, in cycle order (PLAN 3.1): tracker, Zeno, runs, food, records. */
export const HERO_FEATURES = [
  { key: "tracker", name: "Workout tracker", short: "Workouts", glyph: <BarbellGlyph /> },
  { key: "zeno", name: "Zeno", short: "Zeno", glyph: <MarkGlyph /> },
  { key: "runs", name: "Runs", short: "Runs", glyph: <RouteGlyph /> },
  { key: "food", name: "Food", short: "Food", glyph: <FoodGlyph /> },
  { key: "records", name: "Records", short: "Records", glyph: <RecordCoin size={100} /> },
] as const;

export type HeroFeatureKey = (typeof HERO_FEATURES)[number]["key"];
