import { Door } from "../../v4/pages/Door";
import { pageMeta } from "../../v4/pages/kit/seo";
import { ConfirmLanding } from "./ConfirmLanding";

export const metadata = {
  // the page sets the tab to what it shows (Email confirmed, Link expired, ...) once it has read the link
  ...pageMeta({ title: "Your link", description: "Finish in Awekn.", path: "/auth/confirm", homeCard: true }),
  robots: { index: false, follow: false },
};

/**
 * Where a confirm-your-email or sign-in link lands when the phone did not open the app (a laptop, or a mail app's
 * own browser). On a phone: "Open Awekn" hands the link to the app. On a laptop: the email is confirmed, carry on in
 * the app on the phone (a code to scan when the link has more to finish there).
 */
export default function ConfirmPage() {
  return (
    <Door>
      <ConfirmLanding />
    </Door>
  );
}
