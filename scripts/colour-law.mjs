// THE COLOUR LAW on awekn.com (the web app's src/app/colourLaw.test.ts, ported): no green anywhere. Every colour
// literal in src (hex of 3, 4, 6 or 8 digits, rgb and rgba, hsl and hsla, the CSS named greens) is parsed, and a hue
// of 70 to 175 degrees with saturation over 0.2 fails; the word "green" or "emerald" in copy fails too. The legal
// pages are scanned like the rest. The app screenshots in public/ are images and are not read here.
// Run: npm run check:colour (exit 1 with the hits).
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import assert from "node:assert/strict";

const ROOT = new URL("..", import.meta.url).pathname;
const SRC = join(ROOT, "src");

function hslOf([r, g, b]) {
  const [R, G, B] = [r / 255, g / 255, b / 255];
  const max = Math.max(R, G, B), min = Math.min(R, G, B), c = max - min, l = (max + min) / 2;
  if (c === 0) return { h: 0, s: 0, c: 0 };
  const h = max === R ? 60 * (((G - B) / c) % 6) : max === G ? 60 * ((B - R) / c + 2) : 60 * ((R - G) / c + 4);
  return { h: (h + 360) % 360, s: c / (1 - Math.abs(2 * l - 1)), c };
}
const isGreen = (rgb) => { const { h, s, c } = hslOf(rgb); return h >= 70 && h <= 175 && s > 0.2 && c >= 6 / 255; };
function hslToRgb(h, s, l) {
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0) * 255, f(8) * 255, f(4) * 255];
}
const channel = (v) => (v.endsWith("%") ? (parseFloat(v) / 100) * 255 : parseFloat(v));
const NAMED = "green|lime|limegreen|seagreen|forestgreen|darkgreen|mediumseagreen|springgreen|mediumspringgreen|lawngreen|chartreuse|greenyellow|yellowgreen|olivedrab|darkolivegreen|lightgreen|palegreen|darkseagreen|lightseagreen|aquamarine|mediumaquamarine|mintcream|honeydew|olive";

export function greensIn(line, css) {
  const out = [];
  for (const m of line.matchAll(/(?<![&\w])#([0-9A-Fa-f]{8}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{3,4})(?![0-9A-Za-z_])/g)) {
    const h = m[1].length <= 4 ? m[1].slice(0, 3).split("").map((x) => x + x).join("") : m[1].slice(0, 6);
    if (isGreen([0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)))) out.push(m[0]);
  }
  for (const m of line.matchAll(/\brgba?\(\s*([\d.]+%?)\s*(?:,|\s)\s*([\d.]+%?)\s*(?:,|\s)\s*([\d.]+%?)/gi)) {
    if (isGreen([channel(m[1]), channel(m[2]), channel(m[3])])) out.push(m[0]);
  }
  for (const m of line.matchAll(/\bhsla?\(\s*(-?[\d.]+)(deg|turn|rad)?\s*(?:,|\s)\s*([\d.]+)%\s*(?:,|\s)\s*([\d.]+)%/gi)) {
    const deg = m[2] === "turn" ? parseFloat(m[1]) * 360 : m[2] === "rad" ? (parseFloat(m[1]) * 180) / Math.PI : parseFloat(m[1]);
    if (isGreen(hslToRgb(((deg % 360) + 360) % 360, parseFloat(m[3]) / 100, parseFloat(m[4]) / 100))) out.push(m[0]);
  }
  const named = css ? new RegExp(`:\\s*[^;{}]*?(?<![\\w-])(${NAMED})(?![\\w-])`, "gi") : new RegExp(`(['"\`])(${NAMED})\\1`, "gi");
  for (const m of line.matchAll(named)) out.push(m[0]);
  return out;
}

// the law catches every way of writing a green, and no neutral, accent or warning hue
for (const s of ["'#22C55E'", "'#30D158'", "'#30D15880'", "'#0F0'", "'rgba(48, 209, 88, 0.14)'", "'rgb(34 197 94 / 0.2)'", "'hsl(140 70% 45%)'", "'green'"]) assert.ok(greensIn(s, false).length > 0, s);
assert.equal(greensIn(".ok { color: lime; }", true).length, 1);
for (const s of ["'#DCDCE1'", "'#F5F5F7'", "'#FF5712'", "'#0A84FF'", "'#E0855A'", "'#FFD60A'", "'var(--done)'", "'&#123;'", "'Set #100'"]) assert.deepEqual(greensIn(s, false), [], s);

function walk(dir, out = []) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(tsx?|css|mjs)$/.test(n)) out.push(p);
  }
  return out;
}

const hits = [];
for (const f of walk(SRC)) {
  const rel = relative(ROOT, f);
  readFileSync(f, "utf8").split("\n").forEach((l, i) => {
    const at = `${rel}:${i + 1}`;
    for (const g of greensIn(l, f.endsWith(".css"))) hits.push(`${at} ${g}`);
    if (/\b(?:green|emerald)\b/i.test(l)) hits.push(`${at} the word`);
  });
}
if (hits.length) {
  console.error(`colour law: ${hits.length} green(s)\n${hits.join("\n")}`);
  process.exit(1);
}
console.log("colour law: no green in src");
