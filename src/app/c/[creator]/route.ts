import { NextResponse, type NextRequest } from "next/server";
import { cleanCampaign } from "../../lib/attribution";

/**
 * A creator's own link (awekn.com/c/<creator>, said out loud in a reel): the homepage with the campaign set, so every
 * App Store link on the visit carries it (lib/attribution). Temporary, so a creator's link can be pointed elsewhere.
 * /r/ stays free for shared routines (a universal link into the app).
 */
export function GET(req: NextRequest, ctx: { params: Promise<{ creator: string }> }) {
  return ctx.params.then(({ creator }) => {
    // Next hands the param over decoded already; a second decode of "%" or a broken sequence threw (500)
    let raw = creator;
    try { raw = decodeURIComponent(creator); } catch { /* already decoded, or malformed: use it as it came */ }
    const c = cleanCampaign(raw);
    const to = new URL("/", req.url);
    if (c) {
      to.searchParams.set("c", c);
      to.searchParams.set("utm_source", "creator");
      to.searchParams.set("utm_campaign", c);
    }
    return NextResponse.redirect(to, 307);
  });
}
