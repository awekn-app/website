/**
 * Which store a phone buys Awekn Pro in, from its user agent (awekn.com/paywall). Pro is bought inside the app,
 * through the phone's own store, so the link sends an iPhone to the App Store and an Android phone to Google Play;
 * anything else (a laptop) gets a page that says so. Pure, so it is tested (scripts/storeFor.test.mjs).
 *
 * iPadOS Safari asks for the desktop site and says "Macintosh": the server cannot tell it from a Mac, so the page
 * checks for a touch screen on the client (IPAD_CHECK) and sends it on to the App Store there.
 */
import { APP_STORE } from "./links";

/** Google Play's listing for the app's package (com.awekn.app, the same link the app itself opens on Android) */
export const ANDROID_PACKAGE = "com.awekn.app";
export const PLAY_LISTING = `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE}`;

export type Store = "ios" | "android";

export function storeFor(ua: string | null | undefined): Store | null {
  const s = ua ?? "";
  // Android first: an Android tablet's browser can carry other words, never "iPhone"
  if (/\bAndroid\b/i.test(s)) return "android";
  if (/\b(iPhone|iPad|iPod)\b/.test(s)) return "ios";
  return null;
}

export function storeUrl(store: Store): string {
  return store === "ios" ? APP_STORE : PLAY_LISTING;
}

/** an iPad asking for the desktop site: a Mac user agent with a touch screen (no Mac has one) */
export const IPAD_CHECK = `if(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)location.replace(${JSON.stringify(APP_STORE)})`;
