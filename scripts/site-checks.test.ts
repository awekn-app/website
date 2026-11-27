// The site's pure rules, pinned (run: npm run check:site, with bun). Universal links, install attribution, the
// email-link landings and the shared-link pages.
import { describe, expect, test } from "bun:test";
import { aasa, assetlinks, APP_PATHS, APP_ID } from "../src/app/lib/applinks";
import { campaignFrom, cleanCampaign, smartBanner, storeUrl } from "../src/app/lib/attribution";
import { appLink, belongsOnConfirm, confirmWords, readAuthLink } from "../src/app/lib/authLink";
import { landingMetadata } from "../src/app/lib/landingMeta";
import { cleanHandle, cleanId, sharedMetadata, sharedWords } from "../src/app/lib/shared";
import { cleanPaywallParams, paywallAppPath, paywallUrl, paywallWords } from "../src/app/lib/paywallLink";
import { emailFromE, unsubParams, unsubPostUrl } from "../src/app/lib/unsubscribeLink";
import { readFileSync } from "node:fs";
import { join } from "node:path";

describe("universal links", () => {
  test("the AASA claims exactly the app's paths for the team's app, in both formats", () => {
    const d = aasa().applinks.details[0];
    expect(APP_ID).toBe("6LM6XPY55Q.com.awekn.app");
    expect(d.appIDs).toEqual([APP_ID]);
    expect(d.paths).toEqual(["/u/*", "/p/*", "/r/*", "/paywall*", "/auth/*", "/reset-password*"]);
    expect(d.components.map((c) => c["/"])).toEqual([...APP_PATHS]);
    // a creator's link is the site's own redirect, never the app's
    expect(JSON.stringify(aasa())).not.toContain("/c/");
  });
  test("assetlinks is empty until a real fingerprint is set, and takes only well-formed ones", () => {
    expect(assetlinks("")).toEqual([]);
    expect(assetlinks("nope")).toEqual([]);
    const fp = Array.from({ length: 32 }, () => "ab").join(":");
    const out = assetlinks(`${fp}, junk`);
    expect(out[0].target.package_name).toBe("com.awekn.app");
    expect(out[0].target.sha256_cert_fingerprints).toEqual([fp.toUpperCase()]);
  });
});

describe("install attribution", () => {
  test("a campaign comes from ?c, then utm_campaign, then utm_source, cleaned", () => {
    expect(campaignFrom("?c=@Big.Lifter&utm_source=ig")).toBe("big-lifter");
    expect(campaignFrom("?utm_source=instagram&utm_campaign=Reel 3")).toBe("reel-3");
    expect(campaignFrom("?utm_source=tiktok")).toBe("tiktok");
    expect(campaignFrom("?x=1")).toBeNull();
    expect(cleanCampaign("<script>")).toBe("script");
    expect(cleanCampaign("x".repeat(80))!.length).toBe(40);
  });
  test("the store link carries pt and ct only with a real provider token", () => {
    expect(storeUrl("creator", "")).not.toContain("pt=");
    const u = new URL(storeUrl("big-lifter", "118612345"));
    expect(u.searchParams.get("pt")).toBe("118612345");
    expect(u.searchParams.get("ct")).toBe("big-lifter");
    expect(new URL(storeUrl(null, "118612345")).searchParams.get("ct")).toBe("site");
  });
});

describe("email links that land on the site", () => {
  test("each kind says what happened", () => {
    expect(readAuthLink("?code=abc", "").kind).toBe("confirmed");
    expect(readAuthLink("", "#access_token=a&type=signup").kind).toBe("confirmed");
    expect(readAuthLink("", "#access_token=a&type=email_change").kind).toBe("email_changed");
    expect(readAuthLink("", "#access_token=a&type=magiclink").kind).toBe("sign_in");
    expect(readAuthLink("", "#error=access_denied&error_code=otp_expired").kind).toBe("expired");
    expect(readAuthLink("?error=server_error&error_code=unexpected_failure", "").kind).toBe("failed");
    expect(readAuthLink("", "").kind).toBe("expired");
  });
  test("the app gets the link as it came", () => {
    expect(appLink("?code=abc&type=signup", "")).toBe("awekn://auth/confirm?code=abc&type=signup");
    expect(appLink("", "#access_token=a")).toBe("awekn://auth/confirm#access_token=a");
  });
  test("a landing on the root moves to the confirm page; a recovery stays with the reset page", () => {
    expect(belongsOnConfirm("/", "?code=abc", "")).toBe(true);
    expect(belongsOnConfirm("/", "", "#access_token=a&type=signup")).toBe(true);
    expect(belongsOnConfirm("/", "", "#error=access_denied&error_code=otp_expired")).toBe(true);
    expect(belongsOnConfirm("/", "", "#access_token=a&type=recovery")).toBe(false);
    expect(belongsOnConfirm("/auth/confirm", "?code=abc", "")).toBe(false);
    expect(belongsOnConfirm("/support", "?code=abc", "")).toBe(false);
    expect(belongsOnConfirm("/", "?c=creator", "")).toBe(false);
  });
});

describe("shared links", () => {
  test("only a real handle or id gets a page", () => {
    expect(cleanHandle("%40areeb.lifts")).toBe("areeb.lifts");
    expect(cleanHandle("bad<handle>")).toBeNull();
    expect(cleanHandle("%E0%A4%A")).toBeNull();
    expect(cleanId("1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed")).toBe("1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed");
    expect(cleanId("../etc")).toBeNull();
  });
  test("the words never name more than the link does", () => {
    expect(sharedWords("u", "areeb").title).toBe("@areeb");
    expect(sharedWords("p").title).toBe("A post on Awekn");
    expect(sharedWords("r").title).toBe("A routine on Awekn");
  });
});

describe("share cards, titles and the App Store banner (P7 review)", () => {
  test("a topic page keeps the root share card on og and twitter", () => {
    const m = landingMetadata("/powerlifting", "Powerlifting", "d");
    expect(m.openGraph.images[0]).toMatchObject({ url: "/opengraph-image", width: 1200, height: 630 });
    expect(m.twitter.images).toEqual(["/opengraph-image"]);
  });
  test("a shared page's title says the brand once", () => {
    expect(sharedMetadata("u", "areeb", "areeb").title).toBe("@areeb on Awekn");
    expect(sharedMetadata("p", "abc").title).toBe("A post on Awekn");
    expect(sharedMetadata("r", "abc").title).toBe("A routine on Awekn");
    expect(String(sharedMetadata("u", "areeb", "areeb").title)).not.toContain("· Awekn");
  });
  test("a shared page hands its link to the app through the banner", () => {
    const banner = (sharedMetadata("p", "abc").other as Record<string, string>)["apple-itunes-app"];
    expect(banner).toContain("app-id=6762414034");
    expect(banner).toContain("app-argument=https://awekn.com/p/abc");
  });
  test("the banner carries the install campaign only with a real provider token", () => {
    expect(smartBanner({}, "")).toBe("app-id=6762414034");
    expect(smartBanner({}, "118612345")).toBe("app-id=6762414034, affiliate-data=pt=118612345&ct=smart-banner");
    expect(smartBanner({ appArgument: "https://awekn.com/u/a", campaign: "shared-link" }, "118612345"))
      .toBe("app-id=6762414034, affiliate-data=pt=118612345&ct=shared-link, app-argument=https://awekn.com/u/a");
  });
  test("the shared page's laptop words never promise a store link or app it does not show", () => {
    for (const k of ["u", "p", "r"] as const) {
      const w = sharedWords(k, "areeb");
      expect(w.desk).toMatch(/^Scan the code with your phone/);
      expect(w.desk).not.toMatch(/Get the app|come back/);
    }
  });
  test("the confirm page's words and title follow the link, and fit a laptop", () => {
    expect(confirmWords("expired", false).title).toBe("Link expired");
    expect(confirmWords("email_changed", false).title).toBe("Email changed");
    expect(confirmWords("sign_in", false).desk).not.toContain("this phone");
    expect(confirmWords("sign_in", false).desk).toContain("on the web");
    expect(confirmWords("sign_in", true).desk).toContain("Scan the code");
    for (const k of ["confirmed", "email_changed", "sign_in", "expired", "failed"] as const) {
      expect(confirmWords(k, false).desk).not.toMatch(/this phone/);
    }
  });
});

describe("the paywall door (awekn.com/paywall, gap hunt P4)", () => {
  test("the app claims /paywall, so this page is only for a laptop or a phone without the app", () => {
    expect(APP_PATHS).toContain("/paywall*");
  });
  test("only plan and trigger survive, as the app reads them", () => {
    expect(cleanPaywallParams({ plan: "yearly", trigger: "window:lapse" })).toEqual({ plan: "yearly", trigger: "window:lapse" });
    expect(cleanPaywallParams({ plan: "weekly", trigger: "<script>" })).toEqual({ plan: null, trigger: null });
    expect(cleanPaywallParams({ plan: ["monthly", "yearly"] })).toEqual({ plan: "monthly", trigger: null });
  });
  test("the app link and the site link carry the same words", () => {
    const p = cleanPaywallParams({ plan: "monthly", trigger: "cap:splits" });
    expect(paywallAppPath(p)).toBe("awekn://paywall?trigger=cap%3Asplits&plan=monthly");
    expect(paywallUrl(p)).toBe("https://awekn.com/paywall?trigger=cap%3Asplits&plan=monthly");
    expect(paywallUrl({ plan: null, trigger: null })).toBe("https://awekn.com/paywall");
  });
  test("the words say the plan back; the come-back email gets its own", () => {
    expect(paywallWords({ plan: "yearly", trigger: null }).title).toBe("Awekn Pro, Yearly");
    expect(paywallWords({ plan: null, trigger: null }).desk).toContain("Awekn opens on Pro.");
    expect(paywallWords({ plan: null, trigger: "window:lapse" }).line).toContain("still there");
    for (const w of [paywallWords({ plan: "monthly", trigger: null }), paywallWords({ plan: null, trigger: "window:lapse" })]) {
      expect(`${w.title} ${w.line} ${w.desk}`).not.toMatch(/—|Claude|Anthropic|Supabase|RevenueCat/);
    }
  });
});

describe("the paywall door's phone buttons (P4 review #9)", () => {
  test("the App Store is the primary tap; awekn:// is the quiet second way", () => {
    const src = readFileSync(join(import.meta.dir, "../src/app/paywall/page.tsx"), "utf8");
    expect(src).toMatch(/<StoreLink className=\{s\.primary\}>/);
    expect(src).toMatch(/<a className=\{s\.quiet\} href=\{paywallAppPath\(p\)\}>/);
    expect(src).not.toMatch(/className=\{s\.primary\} href=\{paywallAppPath/);
  });
});

describe("the unsubscribe page (awekn.com/unsubscribe, P4 review #2)", () => {
  const b64 = (s: string) => Buffer.from(s).toString("base64url");
  test("reads the address and token the mail's link carries, and nothing else", () => {
    expect(emailFromE(b64("lifter@example.com"))).toBe("lifter@example.com");
    expect(emailFromE(b64("not an address"))).toBe("");
    expect(emailFromE("!!!")).toBe("");
    expect(unsubParams(`?e=${b64("lifter@example.com")}&t=abcdefghijklmnopqrstuv`)).toEqual({ e: b64("lifter@example.com"), t: "abcdefghijklmnopqrstuv", email: "lifter@example.com" });
    expect(unsubParams(`?e=${b64("lifter@example.com")}`)).toBe(null);
    expect(unsubParams(`?e=${b64("lifter@example.com")}&t=<script>`)).toBe(null);
  });
  test("the button posts the same e and t to the function", () => {
    const u = new URL(unsubPostUrl({ e: "abc_-", t: "tok_en-123" }));
    expect(u.pathname).toBe("/functions/v1/email-unsubscribe");
    expect(u.searchParams.get("e")).toBe("abc_-");
    expect(u.searchParams.get("t")).toBe("tok_en-123");
  });
  test("opening the page never unsubscribes: the POST is only in the button's handler", () => {
    const src = readFileSync(join(import.meta.dir, "../src/app/unsubscribe/page.tsx"), "utf8");
    const effect = src.slice(src.indexOf("useEffect("), src.indexOf("async function confirm"));
    expect(effect).not.toMatch(/fetch\(/);
    expect(src).toMatch(/onClick=\{confirm\}/);
    expect(src).not.toMatch(/—|Claude|Anthropic|Supabase|RevenueCat/);
  });
});
