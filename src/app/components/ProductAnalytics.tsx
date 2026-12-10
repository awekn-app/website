"use client";

import { useEffect, useState } from "react";
import { CHOICE_KEY, verdictHere } from "./analyticsConsent";

/**
 * Product analytics for awekn.com (privacy policy section 1B): page views and store/web-app button clicks only.
 *  - In the EEA, the UK and Switzerland a banner asks first; nothing loads until "Allow". The banner is in the server
 *    HTML and shows from first paint when the head script (analyticsConsent consentBootScript) set data-consent="ask"
 *    on <html>; globals.css hides it otherwise. So it paints with the page (never a late LCP) and, being fixed, moves
 *    nothing.
 *  - Elsewhere it runs without asking, cookieless: the id lives in this tab's memory only.
 *  - Global Privacy Control or Do Not Track is a refusal. No autocapture, no session replay, no identify; the project
 *    discards IP addresses; query strings are stripped.
 *  - Any element with data-privacy-choices (the footer's "Privacy choices") reopens the choice.
 * The stored choice (one key, "on" or "off") is the consent record itself, kept so the banner is not shown again.
 * A click counts as a CTA when the link goes to the App Store, Google Play or the web app, or carries data-cta="name".
 */
const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";

type PH = typeof import("posthog-js").default;
let loading = false;
let shared: PH | null = null;

function ctaOf(el: Element | null): { cta: string; target: string } | null {
  const a = el?.closest("a,button,[data-cta]");
  if (!a) return null;
  const named = a.getAttribute("data-cta");
  const href = a.getAttribute("href") || "";
  const target = href.includes("apps.apple.com") ? "app_store" : href.includes("play.google.com") ? "google_play" : href.includes("app.awekn.com") ? "web_app" : null;
  if (!named && !target) return null;
  return { cta: (named || target || "cta").replace(/[^a-z0-9_]/gi, "_").toLowerCase().slice(0, 40), target: target ?? "other" };
}

function storeChoice(c: "on" | "off") {
  try { localStorage.setItem(CHOICE_KEY, c); } catch { /* this visit only */ }
}
function refusalSignal(): boolean {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return nav.globalPrivacyControl === true || nav.doNotTrack === "1";
}

/** show or hide the banner (the attribute globals.css reads; "done" once a choice is made this visit) */
function setBanner(open: boolean) {
  document.documentElement.dataset.consent = open ? "ask" : "done";
}

export default function ProductAnalytics() {
  // the banner's words: the question, or (reopened under a refusal signal) why analytics stays off
  const [signal, setSignal] = useState(false);

  const start = () => {
    if (!KEY) return;
    if (loading) {
      shared?.opt_in_capturing();
      return;
    }
    // one client per page load (a remount, React's dev double effect, never makes a second)
    loading = true;
    import("posthog-js").then(({ default: posthog }) => {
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
        // nothing fetched but the event endpoint: no flags or remote config, no extra scripts, no heatmaps
        advanced_disable_flags: true,
        disable_external_dependency_loading: true,
        disable_web_experiments: true,
        capture_dead_clicks: false,
        capture_exceptions: false,
        capture_performance: false,
        enable_heatmaps: false,
        sanitize_properties: (props) => {
          for (const k of ["$current_url", "$referrer", "$initial_current_url"]) {
            const v = props[k];
            if (typeof v === "string") props[k] = v.split(/[?#]/)[0];
          }
          return props;
        },
      });
      posthog.register({ client: "website" });
      shared = posthog;
      const onClick = (e: MouseEvent) => {
        const c = ctaOf(e.target as Element | null);
        if (c && shared) shared.capture("cta_click", { ...c, path: location.pathname });
      };
      document.addEventListener("click", onClick, { capture: true });
    }).catch(() => {});
  };
  const stop = () => {
    if (shared) { shared.opt_out_capturing(); shared.reset(); }
  };

  useEffect(() => {
    const verdict = verdictHere();
    if (verdict === "run") start();
    else if (verdict === "ask") setBanner(true);
    // the footer's "Privacy choices" reopens the choice (a refusal signal still wins)
    const onChoices = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest("[data-privacy-choices]");
      if (!el) return;
      e.preventDefault();
      setSignal(refusalSignal());
      setBanner(true);
    };
    document.addEventListener("click", onChoices);
    return () => document.removeEventListener("click", onChoices);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="consent-banner" role="dialog" aria-label="Privacy choices" style={{ position: "fixed", left: 16, right: 16, bottom: 16, zIndex: 1000, maxWidth: 520, margin: "0 auto", padding: "16px 18px", borderRadius: 14, background: "rgba(12,12,12,0.96)", border: "1px solid rgba(255,255,255,0.12)", color: "#eee", fontSize: 13.5, lineHeight: 1.5 }}>
      <p style={{ margin: 0 }}>
        {signal
          ? "Your browser asks sites not to track you, so analytics stays off here."
          : "May we count page views and button taps to improve Awekn? No cookies, nothing about you, and you can change this any time from Privacy choices."}{" "}
        <a href="/privacy" style={{ color: "inherit", textDecoration: "underline" }}>Privacy policy</a>
      </p>
      <div style={{ display: "flex", gap: 10, marginTop: 12, justifyContent: "flex-end" }}>
        {signal ? (
          <button type="button" onClick={() => setBanner(false)} style={btn(false)}>Close</button>
        ) : (
          <>
            <button type="button" onClick={() => { storeChoice("off"); stop(); setBanner(false); }} style={btn(false)}>Decline</button>
            <button type="button" onClick={() => { storeChoice("on"); start(); setBanner(false); }} style={btn(true)}>Allow</button>
          </>
        )}
      </div>
    </div>
  );
}

function btn(primary: boolean): React.CSSProperties {
  return { padding: "8px 16px", borderRadius: 999, fontSize: 13, cursor: "pointer", border: primary ? "none" : "1px solid rgba(255,255,255,0.25)", background: primary ? "#f2f2f2" : "transparent", color: primary ? "#0a0a0a" : "#eee" };
}
