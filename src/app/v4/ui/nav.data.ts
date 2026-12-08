import { INSTAGRAM, LOGIN, WEB_APP } from "../../lib/links";

/** The site's link lists in one place (PLAN section 2 and 3.14): the nav, the menu and the footer. */
export const NAV_LINKS = [
  { href: "/features", label: "Features" },
  { href: "/zeno", label: "Zeno" },
  { href: "/plans", label: "Plans" },
  { href: "/pricing", label: "Pricing" },
] as const;

export const CONTACT_EMAIL = "hello@awekn.com";

export const FOOTER_GROUPS = [
  {
    title: "Features",
    links: [
      { href: "/features/workout-tracker", label: "Workout tracker" },
      { href: "/zeno", label: "Zeno" },
      { href: "/features/analytics", label: "Analytics" },
      { href: "/features/runs", label: "Runs" },
      { href: "/features/nutrition", label: "Food" },
      { href: "/features/steps", label: "Steps" },
      { href: "/features/body", label: "Body" },
      { href: "/features/powerlifting", label: "Powerlifting" },
      { href: "/features/community", label: "Community" },
      { href: "/features/import", label: "Import from Hevy and Strong" },
    ],
  },
  {
    title: "Awekn",
    links: [
      { href: "/plans", label: "Plans" },
      { href: "/science", label: "The science" },
      { href: "/pricing", label: "Pricing" },
      { href: "/download", label: "Download" },
      { href: "/web", label: "Web app" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/support", label: "Support" },
      { href: INSTAGRAM, label: "Instagram" },
      { href: `mailto:${CONTACT_EMAIL}`, label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
      { href: "#privacy-choices", label: "Privacy choices" },
      { href: "/delete-account", label: "Delete account" },
    ],
  },
] as const;

export const MENU_GROUPS = [
  // the research is the site's recurring signature (founder brief 2), so the phone menu reaches it in one tap
  {
    title: "Product",
    links: [...NAV_LINKS.slice(0, 3), { href: "/science", label: "The science" }, ...NAV_LINKS.slice(3), { href: "/web", label: "Web app" }],
  },
  {
    title: "More",
    links: [
      { href: "/download", label: "Download" },
      { href: "/support", label: "Support" },
      { href: INSTAGRAM, label: "Instagram" },
    ],
  },
] as const;

export { LOGIN, WEB_APP };
