// The site's pure rules, pinned (run: npm run check:site, with bun). Universal links, install attribution, the
// email-link landings and the shared-link pages.
import { describe, expect, test } from "bun:test";
import { aasa, assetlinks, APP_PATHS, APP_ID } from "../src/app/lib/applinks";
import { campaignFrom, cleanCampaign, storeUrl } from "../src/app/lib/attribution";
import { appLink, belongsOnConfirm, readAuthLink } from "../src/app/lib/authLink";
import { cleanHandle, cleanId, sharedWords } from "../src/app/lib/shared";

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
