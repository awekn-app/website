// The site's pure rules, pinned (run: npm run check:site, with bun). Universal links, install attribution, the
// email-link landings and the shared-link pages.
import { describe, expect, test } from "bun:test";
import { aasa, assetlinks, APP_PATHS, APP_ID } from "../src/app/lib/applinks";
import { campaignFrom, cleanCampaign, smartBanner, storeUrl } from "../src/app/lib/attribution";
import { appLink, belongsOnConfirm, confirmWords, readAuthLink } from "../src/app/lib/authLink";
import { landingMetadata } from "../src/app/lib/landingMeta";
import { cleanHandle, cleanId, sharedMetadata, sharedWords } from "../src/app/lib/shared";
import { paywallAppLink, paywallUrl, paywallWords, readPlan } from "../src/app/lib/paywall";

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
    expect(readAuthLink("?code=abc&type=signup", "").kind).toBe("confirmed");
    expect(readAuthLink("", "#access_token=a&type=signup").kind).toBe("confirmed");
    expect(readAuthLink("", "#access_token=a&type=email_change").kind).toBe("email_changed");
    expect(readAuthLink("", "#access_token=a&type=magiclink").kind).toBe("sign_in");
    expect(readAuthLink("", "#error=access_denied&error_code=otp_expired").kind).toBe("expired");
    expect(readAuthLink("?error=server_error&error_code=unexpected_failure", "").kind).toBe("failed");
    expect(readAuthLink("", "").kind).toBe("expired");
  });
  test("a bare ?code is not called a confirmed email (it may be a password reset that fell back to the root)", () => {
    const l = readAuthLink("?code=abc", "");
    expect(l.kind).toBe("opened");
    expect(l.code).toBe("abc");
    expect(confirmWords("opened", false).title).not.toMatch(/confirmed/i);
    expect(confirmWords("opened", true).desk).toContain("Scan the code");
  });
  test("an email change is done only after both addresses confirm", () => {
    const first = "#message=Confirmation+link+accepted.+Please+proceed+to+confirm+link+sent+to+the+other+email";
    expect(readAuthLink("", first).kind).toBe("email_change_half");
    expect(readAuthLink("?message=Confirmation%20link%20accepted.%20Please%20proceed%20to%20confirm%20link%20sent%20to%20the%20other%20email", "").kind).toBe("email_change_half");
    expect(readAuthLink("?type=email_change", "").kind).toBe("email_change_half");
    expect(readAuthLink("", "#access_token=a&type=email_change").kind).toBe("email_changed");
    expect(readAuthLink("?code=abc&type=email_change", "").kind).toBe("email_changed");
    expect(belongsOnConfirm("/", "", first)).toBe(true);
    const w = confirmWords("email_change_half", false);
    expect(w.title).not.toMatch(/expired|changed/i);
    expect(w.phone).toMatch(/other/);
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
    for (const k of ["confirmed", "email_changed", "email_change_half", "opened", "sign_in", "expired", "failed"] as const) {
      expect(confirmWords(k, false).desk).not.toMatch(/this phone/);
    }
  });
});

describe("the site never sells typing to Zeno as free", () => {
  test("every line that promises typing to Zeno names Pro", () => {
    const { readdirSync, readFileSync, statSync } = require("node:fs") as typeof import("node:fs");
    const { join } = require("node:path") as typeof import("node:path");
    const hits: string[] = [];
    const walk = (d: string) => {
      for (const f of readdirSync(d)) {
        const p = join(d, f);
        if (statSync(p).isDirectory()) walk(p);
        else if (/\.tsx?$/.test(f)) readFileSync(p, "utf8").split("\n").forEach((l, i) => {
          if (/in a sentence|ask why|ask in your own words|say what you ate/i.test(l) && !/\bPro\b/.test(l)) hits.push(`${p}:${i + 1}`);
        });
      }
    };
    walk(join(import.meta.dir, "../src/app"));
    expect(hits).toEqual([]);
  });
});

describe("a creator link never 500s", () => {
  test("a malformed or already-decoded creator goes home", async () => {
    const { GET } = await import("../src/app/c/[creator]/route");
    for (const creator of ["%", "%E0%A4", "\u0000", "areeb"]) {
      const res = await GET(new Request("https://awekn.com/c/x") as never, { params: Promise.resolve({ creator }) });
      expect(res.status).toBe(307);
      expect(new URL(res.headers.get("location")!).pathname).toBe("/");
    }
  });
});

describe("awekn.com/paywall, for anyone without the app", () => {
  test("the plan and the campaign follow the link, anything else is dropped", () => {
    expect(readPlan("yearly")).toBe("yearly");
    expect(readPlan(["monthly"])).toBe("monthly");
    expect(readPlan("lifetime")).toBeNull();
    expect(paywallUrl("yearly", "plan=yearly&c=Areeb")).toBe("https://awekn.com/paywall?plan=yearly&c=areeb");
    expect(paywallUrl(null, "")).toBe("https://awekn.com/paywall");
    expect(paywallAppLink("monthly")).toBe("awekn://paywall?plan=monthly");
  });
  test("the words fit a phone and a laptop, and name the plan", () => {
    const w = paywallWords("yearly");
    expect(w.phone).toContain("yearly plan");
    expect(w.desk).toContain("Scan the code");
    expect(w.desk).not.toMatch(/this phone/);
    expect(JSON.stringify(paywallWords(null))).not.toMatch(/\u2014/);
  });
  test("the page exists (it was a 404)", () => {
    const { existsSync } = require("node:fs") as typeof import("node:fs");
    expect(existsSync(new URL("../src/app/paywall/page.tsx", import.meta.url))).toBe(true);
  });
});

describe("a malformed shared link never 500s", () => {
  test("paths that do not decode are caught", async () => {
    const { malformedPath } = await import("../src/app/lib/malformedPath");
    expect(malformedPath("/u/%E0%A4")).toBe(true);
    expect(malformedPath("/c/%")).toBe(true);
    expect(malformedPath("/u/areeb")).toBe(false);
    expect(malformedPath("/u/%C3%A9")).toBe(false);
  });
});

describe("the homepage draws the brand paths once", () => {
  test("Mark and Wordmark use the layout's sprite, never their own copy of the paths", () => {
    const { readFileSync } = require("node:fs") as typeof import("node:fs");
    const brand = readFileSync(new URL("../src/app/site/brand/Brand.tsx", import.meta.url), "utf8");
    const layout = readFileSync(new URL("../src/app/layout.tsx", import.meta.url), "utf8");
    // each path appears once in the file: inside BrandSprite
    for (const p of ["MARK_SHELL", "MARK_KEY", "WORD_A", "WORD_REST"]) expect(brand.split(`d={${p}}`).length - 1).toBe(1);
    expect(brand.split("<use href=").length - 1).toBe(4);
    expect(layout).toContain("<BrandSprite />");
  });
});
