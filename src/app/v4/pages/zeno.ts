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
 * Zeno's allowance (the app's own numbers, ~/awekn lib/pro/upgradeModel.ts: ZENO_FREE_REPORTS = 1,
 * ZENO_FREE_REPORT_WEEKS = 4 and ZENO_PRO_MONTHLY_MESSAGES = 300, the paywall's compare table; the first report at
 * 4 weeks and the 7-day window, lib/zeno/taste/reportWindow.ts). Free Zeno is one report every 4 weeks; Pro has
 * the chat instead (it draws no report row).
 */
export const ZENO_REPORT_EVERY = "1 every 4 weeks";
export const ZENO_PRO_MESSAGES = 300;
export const ZENO_PLAN_LINE = `Without Pro, you get 1 Zeno report on your own logs every 4 weeks. The first one opens 4 weeks after you join, and each stays open for 7 days. Chatting with Zeno is part of Pro, up to ${ZENO_PRO_MESSAGES} messages a month.`;
