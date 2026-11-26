import type { Metadata } from "next";
import { ConfirmLanding } from "./ConfirmLanding";

export const metadata: Metadata = {
  // the page sets the tab to what it shows (Email confirmed, Link expired, ...) once it has read the link
  title: "Your link · Awekn",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://awekn.com/auth/confirm" },
};

/**
 * Where a confirm-your-email link lands when the phone did not open the app (a laptop, or a mail app's own
 * browser). On a phone: "Open Awekn" hands the link to the app. On a laptop: the email is confirmed, carry on in
 * the app on the phone (a code to scan when the link has more to finish there).
 */
export default function ConfirmPage() {
  return <ConfirmLanding />;
}
