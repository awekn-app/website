import type { ReactNode } from "react";
import { PageShell } from "../../ui";

/**
 * Every lane 3 page: lane 1's PageShell (skip link, nav, the black sheet, the closing sheet with this page's
 * placement id, the curtain footer). Reveals and videos are driven by lane 1's RevealObserver (in the layout) and
 * VideoDirector (inside ScreenVideo).
 */
export default function Shell({ children, closing = true, placement }: { children: ReactNode; closing?: boolean; placement: string }) {
  return <PageShell closing={closing ? { placement: `closing:${placement}` } : false}>{children}</PageShell>;
}
