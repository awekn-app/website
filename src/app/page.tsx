import { Hero } from "./v4/home/Hero";
import { FactRow } from "./v4/home/FactRow";
import { PageShell } from "./v4/ui/PageShell";

/**
 * awekn.com v4 (docs/v4/PLAN.md): Mobbin's page translated to Awekn's black, Hevy's message order,
 * the real app moving on every screen, and footnotes. The hero and the fact row are lane 1; the
 * feature sections (PLAN 3.3 to 3.13) are lane 2's <HomeSections />, placed between the fact row
 * and the closing sheet.
 */
export default function Home() {
  return (
    <PageShell>
      <Hero />
      <FactRow />
    </PageShell>
  );
}
