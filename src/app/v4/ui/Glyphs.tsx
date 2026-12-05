import { useId } from "react";
import { MARK_VIEW, MARK_SHELL, MARK_KEY } from "./brand/paths";

/**
 * Awekn's feature glyphs, drawn in the app's stroke style (24 grid, 1.75 stroke, round joins), in
 * currentColor. Decorative (aria-hidden): every use sits beside words that name the feature.
 * Zeno's mark is the A itself (the app's ForgeMark seats the A's key into its shell).
 */
type GlyphProps = { className?: string; strokeWidth?: number };

function Stroke({ className, strokeWidth = 1.75, children }: GlyphProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/** The A mark, flat (the store key's leading glyph, Zeno's mark). */
export function MarkGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox={MARK_VIEW} className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d={MARK_SHELL} />
      <path d={MARK_KEY} />
    </svg>
  );
}

/** A loaded barbell, side on: the workout tracker. */
export function BarbellGlyph(p: GlyphProps) {
  return (
    <Stroke {...p}>
      <path d="M1.75 12h2.5M20.25 12h2M10 12h4" />
      <rect x="4.25" y="5.5" width="3" height="13" rx="1.1" />
      <rect x="16.75" y="5.5" width="3" height="13" rx="1.1" />
      <rect x="7.25" y="8.25" width="2.75" height="7.5" rx="0.9" />
      <rect x="14" y="8.25" width="2.75" height="7.5" rx="0.9" />
    </Stroke>
  );
}

/** A route with its start and finish: runs. */
export function RouteGlyph(p: GlyphProps) {
  return (
    <Stroke {...p}>
      <path d="M6.25 18.25c3.5 0 3.25-5.25 6.25-5.25s3 3.25 5 1.25-2.5-5.5-5-6.25" />
      <circle cx="5" cy="18.25" r="1.6" fill="currentColor" stroke="none" />
      <path d="M12.5 8V2.75h5.25l-1.5 1.9 1.5 1.85H12.5" />
    </Stroke>
  );
}

/** A bowl with a leaf: food. */
export function FoodGlyph(p: GlyphProps) {
  return (
    <Stroke {...p}>
      <path d="M3 12h18a9 8 0 0 1-18 0Z" />
      <path d="M8.5 21h7" />
      <path d="M12.5 12c-.25-3.25 1.75-6.25 6-7.25.25 3.75-2 6.5-5.25 7" />
      <path d="M9.5 12c0-2-1-3.5-3-4.25" />
    </Stroke>
  );
}

/** Rising bars with a trend: analytics. */
export function ChartGlyph(p: GlyphProps) {
  return (
    <Stroke {...p}>
      <path d="M3.5 20.5h17" />
      <path d="M6.5 16.5v-3M11 16.5v-6M15.5 16.5v-4.5M20 16.5V7" />
      <path d="m4.5 9.5 5-4 4 3 6-5" />
    </Stroke>
  );
}

/**
 * The record coin (the app's CoinGlyph, components/ui/marks): a gold ring, the onyx face, a gold
 * star. The ONLY gold in the site's chrome, because it is a record mark (law 3). Static: no light
 * crosses it. Values: the app's RECORD_GOLD_DARK (constants/recordGold.ts).
 */
export function RecordCoin({ size = 34, className }: { size?: number; className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const s = 100;
  const c = s / 2;
  const ring = 11;
  const faceR = c - ring;
  const starR = s * 0.27;
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 === 0 ? starR : starR * 0.5;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${(c + rr * Math.cos(a)).toFixed(2)} ${(c + rr * Math.sin(a)).toFixed(2)}`);
  }
  return (
    <svg viewBox={`0 0 ${s} ${s}`} width={size} height={size} className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}r`} x1="0.15" y1="0.05" x2="0.85" y2="0.95">
          <stop offset="0" stopColor="#FBE7A8" />
          <stop offset="0.3" stopColor="#E2B85B" />
          <stop offset="0.55" stopColor="#A97A2C" />
          <stop offset="0.68" stopColor="#D2A549" />
          <stop offset="1" stopColor="#6B4A16" />
        </linearGradient>
        <linearGradient id={`${id}f`} x1="0.3" y1="0.08" x2="0.75" y2="1">
          <stop offset="0" stopColor="#30343B" />
          <stop offset="0.45" stopColor="#16181C" />
          <stop offset="1" stopColor="#060708" />
        </linearGradient>
      </defs>
      <circle cx={c} cy={c} r={c} fill={`url(#${id}r)`} />
      <circle cx={c} cy={c} r={faceR} fill={`url(#${id}f)`} />
      <path d={`M${pts.join(" L")} Z`} fill="#EEC874" stroke="#EEC874" strokeWidth={3.5} strokeLinejoin="round" />
      <circle cx={c} cy={c} r={c - 0.25} fill="none" stroke="rgba(0,0,0,.45)" strokeWidth={0.5} />
    </svg>
  );
}
