/** The addresses the site links to, in one place. */
export const SITE = "https://awekn.com";
export const APP_STORE_ID = "6762414034";
export const APP_STORE = `https://apps.apple.com/app/awekn-lifting-gym-log-diet/id${APP_STORE_ID}`;
/** Google Play is not live yet: Android shows "coming soon" until this is set. */
export const PLAY_STORE: string | null = null;
/** The Awekn web app (its own subdomain: docs in the app repo, WEB_LAUNCH_PLAN_2026-10-01.md) */
export const WEB_APP = "https://app.awekn.com";
export const LOGIN = `${WEB_APP}/sign-in`;
/**
 * The three Awekn addresses (2026-11-27, the same three as the app's lib/contact.ts): hello is the default contact
 * and sends every email; support is account, billing and data requests; areeb is the founder's own inbox, offered
 * as the personal touch.
 */
export const HELLO_EMAIL = "hello@awekn.com";
export const SUPPORT_EMAIL = "support@awekn.com";
export const FOUNDER_EMAIL = "areeb@awekn.com";
export const INSTAGRAM = "https://instagram.com/awekn.app";
