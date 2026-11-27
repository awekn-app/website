import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Lexend } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import RecoveryRedirect from "./components/RecoveryRedirect";
import { CampaignCapture } from "./site/Campaign";
import { BrandSprite } from "./site/brand/Brand";
import { smartBanner } from "./lib/attribution";
import { SITE, APP_STORE, INSTAGRAM, SUPPORT_EMAIL } from "./lib/links";
import "./globals.css";

// The app's typeface (the whole iOS app is set in Hanken Grotesk), self-hosted via next/font:
// no render-blocking request, no layout shift.
const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-hanken",
  display: "swap",
});

// The display face (docs/BRAND_REVAMP_PLAN_2026-09-28.md): the open face closest to the wordmark's own
// letters (wide, flat-cut w, a level e). Headlines only; the reading text stays Hanken like the app.
const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
  display: "swap",
});

const TITLE = "Awekn: Lifting, Gym Log & Diet";
const DESCRIPTION =
  "Every rep, on the record. Awekn is the training log for people who lift: every set and record, every meal and macro, the bodyweight trend, cardio and steps, supplements and your journal, in one place. Bodybuilding and powerlifting.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "workout tracker", "gym log", "bodybuilding app", "powerlifting app", "lifting tracker",
    "workout log", "macro tracker", "calorie counter", "strength tracker", "e1RM", "DOTS",
    "bodyweight trend",
  ],
  applicationName: "Awekn",
  authors: [{ name: "Awekn" }],
  // no canonical here: a canonical in the root layout made every subpage claim to be the homepage. Each page names
  // its own (the homepage in page.tsx).
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website", siteName: "Awekn" },
  twitter: { card: "summary_large_image", title: TITLE, description: "Every rep, on the record. The training log for people who lift." },
  // Safari's own "Open in the App Store" banner on iPhone (the one Apple allows; no JS), with the install campaign
  // when there is a provider token (lib/attribution smartBanner); a shared page replaces it with its app-argument
  other: { "apple-itunes-app": smartBanner() },
  appleWebApp: { capable: true, title: "Awekn", statusBarStyle: "black-translucent" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050506",
  colorScheme: "dark",
};

// JSON-LD: a SoftwareApplication so the listing can rich-snippet in search.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Awekn",
  applicationCategory: "HealthApplication",
  operatingSystem: "iOS",
  description: DESCRIPTION,
  url: SITE,
  downloadUrl: APP_STORE,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    description: "Free to download.",
  },
  publisher: { "@id": `${SITE}/#org` },
};

// JSON-LD: who makes it (the logo and the profiles search engines tie to the name)
const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE}/#org`,
  name: "Awekn",
  url: SITE,
  logo: `${SITE}/apple-icon`,
  sameAs: [INSTAGRAM, APP_STORE],
  contactPoint: { "@type": "ContactPoint", email: SUPPORT_EMAIL, contactType: "customer support" },
  parentOrganization: { "@type": "Organization", name: "Venex Labs" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${hanken.variable} ${lexend.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      </head>
      <body>
        {/* the mark and wordmark paths, once per page: every Mark and Wordmark is a <use> of them */}
        <BrandSprite />
        {/* forwards a password-recovery link that lands on any path to /reset-password: keep global */}
        <RecoveryRedirect />
        <CampaignCapture />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
