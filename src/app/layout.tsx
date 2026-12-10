import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import RecoveryRedirect from "./components/RecoveryRedirect";
import ProductAnalytics from "./components/ProductAnalytics";
import { consentBootScript } from "./components/analyticsConsent";
import { RevealObserver } from "./v4/ui/RevealObserver";
import { HEADLINE, META_DESCRIPTION, COMPANION } from "./v4/ui/copy";
import { SITE, APP_STORE, APP_STORE_ID, INSTAGRAM } from "./lib/links";
import limits from "../content/limits.json";
import "./globals.css";

// The app's typeface (the whole iOS app is set in Hanken Grotesk), self-hosted, the full weight axis,
// with a metric-matched fallback so the swap moves nothing (PLAN 5.1).
const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
  adjustFontFallback: true,
});

const TITLE = `Awekn: ${HEADLINE}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: TITLE, template: "%s | Awekn" },
  description: META_DESCRIPTION,
  keywords: [
    "workout tracker", "gym log", "workout plans", "push pull legs", "upper lower split", "full body workout",
    "glute workout plan", "e1RM", "calorie and macro tracker", "running tracker for lifters", "Hevy import",
    "strength training app",
  ],
  applicationName: "Awekn",
  authors: [{ name: "Awekn" }],
  openGraph: { title: TITLE, description: META_DESCRIPTION, type: "website", url: SITE, siteName: "Awekn" },
  twitter: { card: "summary_large_image", title: TITLE, description: `${HEADLINE}. ${COMPANION}` },
  // Safari's own "Open in the App Store" banner on iPhone (the one Apple allows; no JS)
  itunes: { appId: APP_STORE_ID },
  appleWebApp: { capable: true, title: "Awekn", statusBarStyle: "black-translucent" },
  // no site-wide robots or canonical here: every page sets its own canonical (pageMeta), and a root
  // "index, follow" sat beside the 404's own noindex as two conflicting robots tags
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

// JSON-LD (PLAN 9.2): the app, the organisation and the site. No rating until real ratings exist.
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Awekn",
    applicationCategory: "HealthApplication",
    operatingSystem: "iOS",
    description: META_DESCRIPTION,
    url: SITE,
    downloadUrl: APP_STORE,
    image: `${SITE}/opengraph-image`,
    featureList: [
      "Workout tracker with rest timer, records and plate maths",
      "Zeno, the training companion that answers from your own data and logs on your yes, with Undo",
      "Research-backed built-in training plans",
      "Calorie, macro and water tracking",
      "GPS runs, walks and rides",
      "Steps, body weight, measurements and supplements",
      "Powerlifting tools",
      "Import from Hevy and Strong",
    ],
    // the US prices (content/limits.json; the App Store shows each country its own)
    offers: [
      { "@type": "Offer", name: "Awekn", price: "0", priceCurrency: "USD", description: "Free to download and log." },
      { "@type": "Offer", name: "Awekn Pro, monthly", price: limits.pro.monthly.toFixed(2), priceCurrency: "USD", description: "Awekn Pro, billed monthly." },
      { "@type": "Offer", name: "Awekn Pro, yearly", price: limits.pro.yearly.toFixed(2), priceCurrency: "USD", description: "Awekn Pro, billed yearly." },
    ],
    publisher: { "@type": "Organization", name: "Awekn", url: SITE },
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Awekn",
    url: SITE,
    logo: `${SITE}/brand/awekn-mark.svg`,
    sameAs: [INSTAGRAM],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Awekn",
    url: SITE,
  },
];

const ON_VERCEL = Boolean(process.env.VERCEL);

// marks the page as scripted before first paint, so headings can start out of focus (never without JS)
const JS_FLAG = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={hanken.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
        {/* the analytics verdict before first paint: the consent banner (server HTML) shows with the page, or never */}
        <script dangerouslySetInnerHTML={{ __html: consentBootScript() }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        {/* forwards a password-recovery link that lands on any path to /reset-password: keep global */}
        <RecoveryRedirect />
        {children}
        <RevealObserver />
        <ProductAnalytics />
        {/* Vercel's analytics scripts exist only on a Vercel deployment; anywhere else they 404 and log errors */}
        {ON_VERCEL ? (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        ) : null}
      </body>
    </html>
  );
}
