import { useId } from "react";
import { ChromeDefs } from "./brand/Brand";
import { MARK_VIEW, MARK_W, MARK_H, MARK_SHELL, MARK_KEY } from "./brand/paths";
import s from "./Forge.module.css";

/**
 * THE FORGE (docs/BRAND_REVAMP_PLAN_2026-09-28.md, heat added in SHOWCASE_POLISH_PLAN_2026-09-28.md):
 * the A mark in chrome. The shell rises out of the dark, the key slides up its diagonal and seats into
 * the crossbar notch WHITE-HOT (the app's orange heat), then cools to chrome while a molten glow
 * settles under the metal. It then simply rests: no light ever crosses it (founder rule 2026-12-04).
 *
 * Server-rendered SVG + CSS: the assembled, cooled mark is the no-JS and reduced-motion state. No CSS
 * filter sits on the animating SVG (the shadow is its own static layer), so a phone never re-rasterises
 * a blur while it settles.
 */
export function Forge() {
  const id = useId().replace(/[^a-zA-Z0-9-]/g, "");

  return (
    <div className={s.forge} aria-hidden="true">
      <div className={s.heat} />
      <div className={s.shadow} />
      <svg viewBox={MARK_VIEW} className={s.mark}>
        <ChromeDefs id={id} w={MARK_W} h={MARK_H} />
        <defs>
          <linearGradient id={`${id}-hot`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFD2B8" />
            <stop offset="0.45" stopColor="#FF7A3D" />
            <stop offset="1" stopColor="#FF5712" />
          </linearGradient>
        </defs>
        <g className={s.shell}>
          <path d={MARK_SHELL} fill={`url(#${id}-face)`} stroke={`url(#${id}-bevel)`} strokeWidth="3" />
        </g>
        <g className={s.key}>
          <path d={MARK_KEY} fill={`url(#${id}-face)`} stroke={`url(#${id}-bevel)`} strokeWidth="3" />
          {/* the key seats white-hot, then cools to chrome */}
          <path className={s.hot} d={MARK_KEY} fill={`url(#${id}-hot)`} />
        </g>
      </svg>
    </div>
  );
}
