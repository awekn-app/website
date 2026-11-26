import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Choose a new password · Awekn",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://awekn.com/reset-password" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
