import { assetlinks } from "../../lib/applinks";

// Android verifies App Links against this file (autoVerify in the app's intent filters).
export const dynamic = "force-static";

export function GET() {
  return new Response(JSON.stringify(assetlinks()), {
    headers: { "content-type": "application/json", "cache-control": "public, max-age=3600" },
  });
}
