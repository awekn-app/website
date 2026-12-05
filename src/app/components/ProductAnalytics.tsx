"use client";

import { useEffect } from "react";

/**
 * Product analytics for awekn.com: page views and store/web-app button clicks, nothing else.
 * Cookieless: the analytics id lives in this tab's memory only (no cookie, no local storage), the
 * project discards IP addresses, there is no autocapture, no session recording and no identify, and
 * a browser sending Global Privacy Control or Do Not Track sends nothing. Off without the public key.
 *
 * A click counts as a CTA when the link goes to the App Store, Google Play or the web app, or when the
 * element carries data-cta="name" (so new pages need no wiring).
 */
const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";

function ctaOf(el: Element | null): { cta: string; target: string } | null {
  const a = el?.closest("a,button,[data-cta]");
  if (!a) return null;
  const named = a.getAttribute("data-cta");
  const href = a.getAttribute("href") || "";
  const target = href.includes("apps.apple.com") ? "app_store" : href.includes("play.google.com") ? "google_play" : href.includes("app.awekn.com") ? "web_app" : null;
  if (!named && !target) return null;
  return { cta: (named || target || "cta").replace(/[^a-z0-9_]/gi, "_").toLowerCase().slice(0, 40), target: target ?? "other" };
}

export default function ProductAnalytics() {
  useEffect(() => {
    if (!KEY) return;
    const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (nav.globalPrivacyControl || nav.doNotTrack === "1") return;
    let stop = () => {};
    let off = false;
    import("posthog-js").then(({ default: posthog }) => {
      if (off) return;
      posthog.init(KEY, {
        api_host: HOST,
        persistence: "memory",
        autocapture: false,
        capture_pageview: "history_change",
        capture_pageleave: true,
        disable_session_recording: true,
        disable_surveys: true,
        respect_dnt: true,
        person_profiles: "identified_only",
        sanitize_properties: (props) => {
          for (const k of ["$current_url", "$referrer", "$initial_current_url"]) {
            const v = props[k];
            if (typeof v === "string") props[k] = v.split(/[?#]/)[0];
          }
          return props;
        },
      });
      posthog.register({ client: "website" });
      const onClick = (e: MouseEvent) => {
        const c = ctaOf(e.target as Element | null);
        if (c) posthog.capture("cta_click", { ...c, path: location.pathname });
      };
      document.addEventListener("click", onClick, { capture: true });
      stop = () => document.removeEventListener("click", onClick, { capture: true });
    }).catch(() => {});
    return () => {
      off = true;
      stop();
    };
  }, []);
  return null;
}
