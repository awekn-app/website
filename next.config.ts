import type { NextConfig } from "next";
import path from "node:path";

// SEC-16 (2026-09-24): security headers on every response. The site had none: /reset-password
// holds a live recovery token in the page and could be framed (clickjacking), and nothing
// restricted where scripts could load from or where data could be sent.
// Next's App Router hydrates with inline scripts, so script-src keeps 'unsafe-inline' (a
// nonce-based CSP needs per-request middleware; tracked as a follow-up). Everything else is
// tight: no framing, no plugins, data only to our Supabase project.
const isDev = process.env.NODE_ENV !== "production";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "media-src 'self' blob:",
  // product analytics (components/ProductAnalytics): its ingest host, only when the key is set
  `connect-src 'self' https://*.supabase.co wss://*.supabase.co${process.env.NEXT_PUBLIC_POSTHOG_KEY ? ` ${new URL(process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com").origin} https://us-assets.i.posthog.com` : ""}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  // production only: Safari applies it to http://localhost too (Chrome exempts localhost), which
  // upgraded the dev server's CSS to https and left the page unstyled in the iOS Simulator
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  // next/image output: AVIF first, WebP after, at 90 so an app screen's hairlines and small type stay crisp on a
  // retina phone
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
  },
  // Pin the workspace root to THIS folder. A stray package-lock.json in the
  // home dir made Turbopack infer /Users/areeb as the root, which crashed HMR
  // in a reload loop ("Resource path needs to be on project filesystem").
  turbopack: {
    root: path.resolve(__dirname),
  },
  // the shared links' cards are drawn per request (a handle is in the card): their function needs the card's fonts
  // and screens, which ui/brand/og reads from disk
  outputFileTracingIncludes: {
    // /u names its card (generateImageMetadata: the alt carries the handle), so its route has an id segment
    "/u/[key]/opengraph-image/[__metadata_id__]": ["./src/app/v4/ui/brand/fonts/**", "./src/app/v4/ui/brand/og-screens/**"],
    "/p/[key]/opengraph-image": ["./src/app/v4/ui/brand/fonts/**", "./src/app/v4/ui/brand/og-screens/**"],
    "/r/[key]/opengraph-image": ["./src/app/v4/ui/brand/fonts/**", "./src/app/v4/ui/brand/og-screens/**"],
  },
  async headers() {
    // the app clips, posters and stills: their names carry no hash (a re-cut keeps its name), so they are not
    // immutable; fresh for a day, then served while a background revalidate runs for a week. Before this every
    // repeat visit revalidated every clip (max-age=0).
    const media = { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" };
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/v4/video/:file*", headers: [media] },
      { source: "/v4/poster/:file*", headers: [media] },
      { source: "/v4/still/:file*", headers: [media] },
    ];
  },
  // the web app lives at app.awekn.com; every door people might type on the website leads there
  // (temporary redirects, so the addresses stay free to change)
  async redirects() {
    const app = "https://app.awekn.com";
    return [
      { source: "/login", destination: `${app}/sign-in`, permanent: false },
      { source: "/signin", destination: `${app}/sign-in`, permanent: false },
      { source: "/sign-in", destination: `${app}/sign-in`, permanent: false },
      // only the bare /app (kept narrow since 2026-10-01, when a /app/:path* redirect blanked the site's own
      // screenshots under /app; those old stills are gone since 2026-12-10, the v4 media live under /v4)
      { source: "/app", destination: app, permanent: false },
      // the old pricing page (founder 2026-12-12: no price on the site; Pro is got in the app)
      { source: "/pricing", destination: "/pro", permanent: true },
    ];
  },
};

export default nextConfig;
