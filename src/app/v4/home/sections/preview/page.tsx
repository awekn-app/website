// DEV-ONLY preview of lane 2's sections (no hero, nav or footer: those are lane 1). 404 in production builds.
// Delete this folder at merge once page.tsx renders <HomeSections />.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeSections } from "..";

export const metadata: Metadata = { title: "Sections preview", robots: { index: false, follow: false } };

export default function Preview() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <main style={{ background: "#000", minHeight: "100vh" }}>
      <HomeSections />
    </main>
  );
}
