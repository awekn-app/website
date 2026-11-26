import { aasa } from "../../lib/applinks";

// Apple's CDN fetches this once per app install and caches it: served as JSON, no redirect, no extension.
export const dynamic = "force-static";

export function GET() {
  return new Response(JSON.stringify(aasa()), {
    headers: { "content-type": "application/json", "cache-control": "public, max-age=3600" },
  });
}
