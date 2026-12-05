import { SITE } from "../../../lib/links";

export function JsonLd({ data }: { data: unknown }) {
  // "<" escaped so a string can never close the script
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** BreadcrumbList for deep pages and plan pages (9.2). */
export function Breadcrumbs({ trail }: { trail: Array<{ name: string; path: string }> }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [{ name: "Awekn", path: "/" }, ...trail].map((t, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: t.name,
          item: `${SITE}${t.path === "/" ? "" : t.path}`,
        })),
      }}
    />
  );
}
