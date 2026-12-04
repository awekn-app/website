// bun test scripts/storeFor.test.mjs : awekn.com/paywall sends each phone to its own store.
import { describe, expect, test } from "bun:test";
import { storeFor, storeUrl, PLAY_LISTING, IPAD_CHECK } from "../src/app/lib/storeFor.ts";
import { APP_STORE } from "../src/app/lib/links.ts";

const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1";
const IPAD_MOBILE = "Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148";
const INSTAGRAM_IOS = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 330.0.0";
const PIXEL = "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36";
const SAMSUNG_TAB = "Mozilla/5.0 (Linux; Android 14; SM-X710) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/25.0 Chrome/121.0.0.0 Safari/537.36";
const MAC = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15";
const WINDOWS = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

describe("storeFor", () => {
  test("iPhone, iPad (mobile site) and in-app browsers on iOS: the App Store", () => {
    for (const ua of [IPHONE, IPAD_MOBILE, INSTAGRAM_IOS]) expect(storeFor(ua)).toBe("ios");
    expect(storeUrl("ios")).toBe(APP_STORE);
  });
  test("Android phones and tablets: Google Play, the app's own package", () => {
    for (const ua of [PIXEL, SAMSUNG_TAB]) expect(storeFor(ua)).toBe("android");
    expect(storeUrl("android")).toBe(PLAY_LISTING);
    expect(PLAY_LISTING).toBe("https://play.google.com/store/apps/details?id=com.awekn.app");
  });
  test("a laptop, an empty or missing agent: the page", () => {
    for (const ua of [MAC, WINDOWS, "", null, undefined]) expect(storeFor(ua)).toBeNull();
  });
  test("an iPad asking for the desktop site is sent on from the client", () => {
    expect(IPAD_CHECK).toContain("navigator.maxTouchPoints>1");
    expect(IPAD_CHECK).toContain(JSON.stringify(APP_STORE));
  });
});
