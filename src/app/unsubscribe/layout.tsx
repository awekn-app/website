import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Unsubscribe · Awekn",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://awekn.com/unsubscribe" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
