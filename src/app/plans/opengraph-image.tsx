import { og, OG_SIZE } from "../v4/pages/og";
import { PLAN_COUNT } from "../v4/pages/plans";
export const alt = "Awekn's built-in plans, every one with its sources.";
export const size = OG_SIZE;
export const contentType = "image/png";
export default function Image() { return og(`${PLAN_COUNT} plans. Every one cites its sources.`); }
