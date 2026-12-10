/** Things people ask Zeno (PLAN.md 3.5), shared by /zeno and the home Zeno section. */
export const ZENO_PROMPTS = [
  "Why has my bench stalled for three weeks?",
  "My left shoulder hurts on incline press. What should I change?",
  "Build me a 4-day split. I can train Monday, Tuesday, Thursday and Friday.",
  "Log what I ate: a chicken rice bowl and a protein shake.",
  "Am I eating enough protein on training days?",
  "What did you notice about my last 4 weeks?",
];

/**
 * Zeno's allowance, said plainly (the app's own numbers, ~/awekn lib/pro/upgradeModel.ts:
 * ZENO_FREE_MONTHLY_ANSWERS = 3 and ZENO_PRO_MONTHLY_MESSAGES = 300, the paywall's compare table). Free picks from
 * ready-made questions; typing your own is Pro.
 */
export const ZENO_FREE_ANSWERS = 3;
export const ZENO_PRO_MESSAGES = 300;
export const ZENO_PLAN_LINE = `On the free plan, Zeno answers ${ZENO_FREE_ANSWERS} ready-made questions on your own training each month. On Pro, ask anything in your own words, up to ${ZENO_PRO_MESSAGES} messages a month.`;
