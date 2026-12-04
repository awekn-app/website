"use client";

import { useEffect, useState } from "react";
import { CAMPAIGN_KEY, campaignFrom, storeUrl } from "../lib/attribution";
import { APP_STORE } from "../lib/links";

function read(): string | null {
  try { return sessionStorage.getItem(CAMPAIGN_KEY); } catch { return null; }
}

/** Mounted once in the layout: a landing URL that names a campaign keeps it for the visit (lib/attribution). */
export function CampaignCapture() {
  useEffect(() => {
    const c = campaignFrom(window.location.search);
    if (!c) return;
    try { sessionStorage.setItem(CAMPAIGN_KEY, c); } catch { /* private mode: the link stays bare */ }
    window.dispatchEvent(new Event("awekn-ct"));
  }, []);
  return null;
}

/** the App Store link for this visit (the bare link on the server, then the campaign's once the page is live) */
export function useStoreHref(): string {
  const [href, setHref] = useState(APP_STORE);
  useEffect(() => {
    const sync = () => setHref(storeUrl(read() ?? campaignFrom(window.location.search)));
    sync();
    window.addEventListener("awekn-ct", sync);
    return () => window.removeEventListener("awekn-ct", sync);
  }, []);
  return href;
}

/** a plain App Store link that carries the campaign */
export function StoreLink({ className, children }: { className?: string; children: React.ReactNode }) {
  const href = useStoreHref();
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}
