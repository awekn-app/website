// Things to ask Zeno (PLAN.md 3.5): text-only cards, no icons, no entrance motion, nothing to press. They show
// what Zeno is asked in the app; a marketing page has nowhere to paste a prompt, so there is no copy key.
// Server component.
import s from "./patterns.module.css";

export function PromptGrid({ prompts, label = "Questions people ask Zeno" }: { prompts: string[]; label?: string }) {
  return (
    <ul className={s.prompts} aria-label={label}>
      {prompts.map((p) => (
        <li key={p} className={s.prompt}>
          <p className={s.promptText}>{p}</p>
        </li>
      ))}
    </ul>
  );
}
