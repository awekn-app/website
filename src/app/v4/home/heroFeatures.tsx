import { BarbellGlyph, FoodGlyph, MarkGlyph, RecordCoin, RouteGlyph } from "../ui/Glyphs";

/** The hero tiles' features, in cycle order (PLAN 3.1): tracker, Zeno, runs, food, records. */
export const HERO_FEATURES = [
  { key: "tracker", name: "Workout tracker", glyph: <BarbellGlyph /> },
  { key: "zeno", name: "Zeno", glyph: <MarkGlyph /> },
  { key: "runs", name: "Runs", glyph: <RouteGlyph /> },
  { key: "food", name: "Food", glyph: <FoodGlyph /> },
  { key: "records", name: "Records", glyph: <RecordCoin size={100} /> },
] as const;

export type HeroFeatureKey = (typeof HERO_FEATURES)[number]["key"];
