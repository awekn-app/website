import { NextResponse, type NextRequest } from "next/server";
import { malformedPath } from "./app/lib/malformedPath";

/** only the param routes (shared links and creator links): a path that does not decode goes home, never a 500 */
export function proxy(req: NextRequest) {
  if (!malformedPath(req.nextUrl.pathname)) return NextResponse.next();
  return NextResponse.redirect(new URL("/", req.url), 307);
}

export const config = { matcher: ["/u/:path*", "/p/:path*", "/r/:path*", "/c/:path*"] };
