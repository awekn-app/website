import { Hero } from "./v4/home/Hero";
import { FactRow } from "./v4/home/FactRow";
import { HomeSections } from "./v4/home/sections";
import { PageShell } from "./v4/ui/PageShell";
import { SITE } from "./lib/links";

export const metadata = { alternates: { canonical: SITE } };

/**
 * awekn.com v4 (docs/v4/PLAN.md): Mobbin's page translated to Awekn's black, Hevy's message order,
 * the real app moving on every screen, and footnotes. The hero, the fact row, then the feature
 * sections in priority order (PLAN 3.3 to 3.13), then PageShell's closing sheet and footer.
 */
export default function Home() {
  return (
    <PageShell>
      <Hero />
      <FactRow />
      <HomeSections />
    </PageShell>
  );
}
