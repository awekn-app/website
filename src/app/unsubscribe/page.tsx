import { Door } from "../v4/pages/Door";
import { pageMeta } from "../v4/pages/kit/seo";
import { Unsubscribe } from "./Unsubscribe";

// The footer link of Awekn's update and come-back mail (lib/unsubscribeLink). For a person with a link, never for
// search: noindex, and out of the sitemap.
export const metadata = {
  ...pageMeta({ title: "Unsubscribe", description: "Stop Awekn's update and come-back emails.", path: "/unsubscribe", homeCard: true }),
  robots: { index: false, follow: false },
};

export default function UnsubscribePage() {
  return (
    <Door>
      <Unsubscribe />
    </Door>
  );
}
