import type { MetadataRoute } from "next";
import { HEADLINE, COMPANION } from "./v4/ui/copy";
import { APP_STORE_ID } from "./lib/links";

/**
 * The web manifest: names the site for a home-screen bookmark and points browsers at the real app. Black ground and
 * chrome, the tab icon and the Apple touch icon (both drawn from the A mark in icon.tsx and apple-icon.tsx).
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Awekn",
    short_name: "Awekn",
    description: `${HEADLINE}. ${COMPANION}`,
    start_url: "/",
    display: "browser",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      { src: "/icon", sizes: "64x64", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
    related_applications: [{ platform: "itunes", url: `https://apps.apple.com/app/id${APP_STORE_ID}`, id: APP_STORE_ID }],
    prefer_related_applications: true,
  };
}
