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
    title: "Product",
    links: [
      { href: "/features/workout-tracker", label: "Workout tracker" },
      { href: "/zeno", label: "Zeno" },
      { href: "/plans", label: "Plans" },
      { href: "/features/analytics", label: "Analytics" },
      { href: "/features/nutrition", label: "Food" },
      { href: "/features/runs", label: "Runs" },
      { href: "/pricing", label: "Pricing" },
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
      { href: "/delete-account", label: "Delete account" },
    ],
  },
] as const;

export const MENU_GROUPS = [
  { title: "Product", links: [...NAV_LINKS, { href: "/web", label: "Web app" }] },
  {
    title: "More",
    links: [
      { href: "/support", label: "Support" },
      { href: INSTAGRAM, label: "Instagram" },
    ],
  },
] as const;

export { LOGIN, WEB_APP };
