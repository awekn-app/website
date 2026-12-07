import type { Metadata } from "next";
import { SITE } from "../lib/links";

// The password-recovery landing page is for a link in an email, never for search: noindex (left crawlable in
// robots.txt so the noindex is seen), with its own canonical instead of the home page's.
export const metadata: Metadata = {
  title: "Reset your password",
  description: "Set a new password for your Awekn account.",
  alternates: { canonical: `${SITE}/reset-password` },
  robots: { index: false, follow: false },
  openGraph: { title: "Reset your password | Awekn", url: `${SITE}/reset-password` },
};

export default function ResetPasswordLayout({ children }: { children: React.ReactNode }) {
  return children;
}
