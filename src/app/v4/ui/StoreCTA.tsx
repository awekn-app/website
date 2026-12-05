"use client";

import { track } from "@vercel/analytics";
import { APP_STORE } from "../../lib/links";
import { buttonClass, buttonStyles } from "./Button";
import { MarkGlyph } from "./Glyphs";

/**
 * THE heat key (PLAN 5.4, law 2): "Get Awekn" to the App Store, the only orange on the site.
 * Every in-page key carries `data-heat`, which the nav watches so its own pill hides while another
 * heat key is on screen (one heat per viewport). Each click is counted with its placement
 * (nav, hero, pricing-teaser, closing, page:<route>).
 */
export function StoreCTA({
  placement,
  label = "Get Awekn",
  size = "default",
  block = false,
  className,
  tabIndex,
}: {
  placement: string;
  label?: React.ReactNode;
  size?: "default" | "small";
  block?: boolean;
  className?: string;
  tabIndex?: number;
}) {
  return (
    <a
      href={APP_STORE}
      rel="noopener"
      className={buttonClass("primary", size, block, className)}
      data-heat={placement === "nav" ? undefined : placement}
      tabIndex={tabIndex}
      onClick={() => track("store_click", { placement })}
    >
      <MarkGlyph className={buttonStyles.glyph} />
      {label}
    </a>
  );
}
