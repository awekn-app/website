/**
 * The links the Awekn app claims on awekn.com (universal links on iPhone, App Links on Android). One list, read by
 * /.well-known/apple-app-site-association and by the app's own table (awekn lib/links/incomingLink.ts, app.json
 * associatedDomains and the Android intent filters): a path here opens the app when it is installed, and the page
 * on this site when it is not.
 *
 * The paths are exactly the app's Android App Links filter (awekn app.json intentFilters, autoVerify, pinned by awekn
 * lib/__tests__/incomingLink.test.ts): /u/ /p/ /r/ /paywall /auth/ /reset-password. iOS reads the applinks block only
 * for an app whose build carries "applinks:awekn.com" (the launch build carries no Associated Domains at all), so the
 * block is inert until then, and right the day the app claims it. webcredentials (password AutoFill) is the other
 * half (relaunch-ultra/AASA_FOR_WEBSITE.md). Served as application/json with no redirect and no extension.
 */
export const APPLE_TEAM_ID = "6LM6XPY55Q";
export const BUNDLE_ID = "com.awekn.app";
export const APP_ID = `${APPLE_TEAM_ID}.${BUNDLE_ID}`;

/** path patterns (AASA syntax: * is any run of characters) */
export const APP_PATHS = ["/u/*", "/p/*", "/r/*", "/paywall*", "/auth/*", "/reset-password*"] as const;

export function aasa() {
  return {
    applinks: {
      // iOS 13 and later read `components`; older iOS reads `paths`
      details: [
        {
          appIDs: [APP_ID],
          components: APP_PATHS.map((p) => ({ "/": p, comment: `opens ${p} in Awekn` })),
          appID: APP_ID,
          paths: [...APP_PATHS],
        },
      ],
    },
    webcredentials: { apps: [APP_ID] },
  };
}

/**
 * Android App Links: the signing certificate's SHA-256 fingerprints (Play App Signing's key and the upload key),
 * comma separated in ANDROID_CERT_SHA256. Until it is set the file is an empty list (no claim, no false one).
 */
export function assetlinks(fingerprints = process.env.ANDROID_CERT_SHA256 ?? "") {
  const prints = fingerprints.split(",").map((s) => s.trim().toUpperCase()).filter((s) => /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(s));
  if (!prints.length) return [];
  return [
    {
      relation: ["delegate_permission/common.handle_all_urls"],
      target: { namespace: "android_app", package_name: BUNDLE_ID, sha256_cert_fingerprints: prints },
    },
  ];
}
