#!/usr/bin/env node
/**
 * The /download QR code, generated at build time with no library (docs/v4/PLAN.md 4.7). A QR code of version 3,
 * error correction M, byte mode: up to 42 bytes, enough for the App Store's short link. Writes
 * src/app/v4/pages/qr.generated.ts (the dark modules as one SVG path) and, with --png <file>, a PNG to test-scan.
 *
 *   node scripts/make-qr.mjs            regenerate the module
 *   node scripts/make-qr.mjs --png x.png  also write a PNG (for checking the code scans)
 */
import { writeFileSync } from "node:fs";
import { deflateSync } from "node:zlib";
import path from "node:path";

const TEXT = "https://apps.apple.com/app/id6762414034";
const VERSION = 3, SIZE = 17 + 4 * VERSION, DATA_CW = 44, ECC_CW = 26; // version 3-M: one block of 44 + 26

/* ---------- GF(256) and Reed-Solomon ---------- */
const EXP = new Array(512), LOG = new Array(256);
for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11d; }
for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
const mul = (a, b) => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);
function generator(deg) {
  let g = [1];
  for (let i = 0; i < deg; i++) {
    const next = new Array(g.length + 1).fill(0);
    for (let j = 0; j < g.length; j++) { next[j] ^= g[j]; next[j + 1] ^= mul(g[j], EXP[i]); }
    g = next;
  }
  return g;
}
function rsEncode(data, deg) {
  const g = generator(deg);
  const res = [...data, ...new Array(deg).fill(0)];
  for (let i = 0; i < data.length; i++) {
    const c = res[i];
    if (c !== 0) for (let j = 0; j < g.length; j++) res[i + j] ^= mul(g[j], c);
  }
  return res.slice(data.length);
}

/* ---------- data codewords ---------- */
const bytes = [...Buffer.from(TEXT, "utf8")];
if (bytes.length > 42) throw new Error("too long for version 3-M");
const bits = [];
const put = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push((v >>> i) & 1); };
put(0b0100, 4); put(bytes.length, 8); bytes.forEach((b) => put(b, 8));
put(0, Math.min(4, DATA_CW * 8 - bits.length));
while (bits.length % 8) bits.push(0);
const data = [];
for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(""), 2));
for (let p = 0; data.length < DATA_CW; p++) data.push(p % 2 ? 0x11 : 0xec);
const codewords = [...data, ...rsEncode(data, ECC_CW)];

/* ---------- matrix ---------- */
const mod = Array.from({ length: SIZE }, () => new Array(SIZE).fill(false));
const fn = Array.from({ length: SIZE }, () => new Array(SIZE).fill(false));
const set = (r, c, v) => { mod[r][c] = v; fn[r][c] = true; };
function finder(r0, c0) {
  for (let r = -1; r <= 7; r++) for (let c = -1; c <= 7; c++) {
    const rr = r0 + r, cc = c0 + c;
    if (rr < 0 || cc < 0 || rr >= SIZE || cc >= SIZE) continue;
    const inRing = r >= 0 && r <= 6 && c >= 0 && c <= 6 && (r === 0 || r === 6 || c === 0 || c === 6);
    const inCore = r >= 2 && r <= 4 && c >= 2 && c <= 4;
    set(rr, cc, inRing || inCore);
  }
}
finder(0, 0); finder(0, SIZE - 7); finder(SIZE - 7, 0);
for (let i = 8; i < SIZE - 8; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
// alignment pattern at (22, 22) for version 3
for (let r = -2; r <= 2; r++) for (let c = -2; c <= 2; c++) set(22 + r, 22 + c, Math.max(Math.abs(r), Math.abs(c)) !== 1);
set(4 * VERSION + 9, 8, true); // the dark module
// reserve the format areas
for (let i = 0; i < 9; i++) { if (!fn[8][i]) set(8, i, false); if (!fn[i][8]) set(i, 8, false); }
for (let i = 0; i < 8; i++) { set(8, SIZE - 1 - i, false); if (!fn[SIZE - 1 - i][8]) set(SIZE - 1 - i, 8, false); }

// place the data, zigzag from the bottom right, skipping the timing column
const dataBits = [];
codewords.forEach((cw) => { for (let i = 7; i >= 0; i--) dataBits.push((cw >>> i) & 1); });
let k = 0;
for (let right = SIZE - 1; right >= 1; right -= 2) {
  if (right === 6) right = 5;
  for (let vert = 0; vert < SIZE; vert++) {
    for (let j = 0; j < 2; j++) {
      const c = right - j;
      const upward = ((right + 1) & 2) === 0;
      const r = upward ? SIZE - 1 - vert : vert;
      if (!fn[r][c]) { mod[r][c] = k < dataBits.length ? dataBits[k] === 1 : false; k++; }
    }
  }
}

const MASKS = [
  (r, c) => (r + c) % 2 === 0, (r) => r % 2 === 0, (r, c) => c % 3 === 0, (r, c) => (r + c) % 3 === 0,
  (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0, (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
  (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0, (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
];

function formatBits(mask) {
  const data = (0b00 << 3) | mask; // level M = 00
  let rem = data;
  for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
  return ((data << 10) | rem) ^ 0x5412;
}
function drawFormat(m, mask) {
  const b = formatBits(mask), bit = (i) => ((b >>> i) & 1) === 1;
  for (let i = 0; i <= 5; i++) m[i][8] = bit(i);
  m[7][8] = bit(6); m[8][8] = bit(7); m[8][7] = bit(8);
  for (let i = 9; i < 15; i++) m[8][14 - i] = bit(i);
  for (let i = 0; i < 8; i++) m[8][SIZE - 1 - i] = bit(i);
  for (let i = 8; i < 15; i++) m[SIZE - 15 + i][8] = bit(i);
  m[SIZE - 8][8] = true;
}
function apply(mask) {
  const m = mod.map((row, r) => row.map((v, c) => (fn[r][c] ? v : v !== MASKS[mask](r, c))));
  drawFormat(m, mask);
  return m;
}
function penalty(m) {
  let p = 0;
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i < SIZE; i++) {
    let run = 1;
    for (let j = 1; j <= SIZE; j++) {
      const a = pass ? m[j - 1]?.[i] : m[i][j - 1], b = j < SIZE ? (pass ? m[j][i] : m[i][j]) : null;
      if (b === a) run++; else { if (run >= 5) p += run - 2; run = 1; }
    }
  }
  for (let r = 0; r < SIZE - 1; r++) for (let c = 0; c < SIZE - 1; c++) {
    const v = m[r][c]; if (v === m[r][c + 1] && v === m[r + 1][c] && v === m[r + 1][c + 1]) p += 3;
  }
  const pat = [true, false, true, true, true, false, true, false, false, false, false];
  const rev = [...pat].reverse();
  for (let r = 0; r < SIZE; r++) for (let c = 0; c <= SIZE - 11; c++) for (const q of [pat, rev]) {
    if (q.every((v, i) => m[r][c + i] === v)) p += 40;
    if (q.every((v, i) => m[c + i][r] === v)) p += 40;
  }
  const dark = m.flat().filter(Boolean).length;
  p += Math.floor(Math.abs((dark * 20) / (SIZE * SIZE) - 10)) * 10;
  return p;
}
let best = null;
for (let i = 0; i < 8; i++) { const m = apply(i); const pen = penalty(m); if (!best || pen < best.pen) best = { m, pen, i }; }
const M = best.m;

/* ---------- outputs ---------- */
let d = "";
for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) if (M[r][c]) d += `M${c} ${r}h1v1h-1z`;
const out = path.join(path.dirname(new URL(import.meta.url).pathname), "..", "src", "app", "v4", "pages", "qr.generated.ts");
writeFileSync(
  out,
  `// GENERATED by scripts/make-qr.mjs. Do not edit by hand.\n` +
    `/** A QR code (version 3, level M, mask ${best.i}) for ${TEXT} */\n` +
    `export const QR_TEXT = ${JSON.stringify(TEXT)};\nexport const QR_SIZE = ${SIZE};\nexport const QR_PATH = ${JSON.stringify(d)};\n`,
);
console.log(`wrote ${path.relative(process.cwd(), out)} (mask ${best.i})`);

const pngAt = process.argv.indexOf("--png");
if (pngAt > 0) {
  const scale = 10, quiet = 4, W = (SIZE + quiet * 2) * scale;
  const raw = Buffer.alloc((W + 1) * W);
  for (let y = 0; y < W; y++) {
    raw[y * (W + 1)] = 0;
    for (let x = 0; x < W; x++) {
      const r = Math.floor(y / scale) - quiet, c = Math.floor(x / scale) - quiet;
      const dark = r >= 0 && c >= 0 && r < SIZE && c < SIZE && M[r][c];
      raw[y * (W + 1) + 1 + x] = dark ? 0 : 255;
    }
  }
  const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k2 = 0; k2 < 8; k2++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = (buf) => { let c = 0xffffffff; for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([len, td, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(W, 4); ihdr[8] = 8; ihdr[9] = 0; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  writeFileSync(process.argv[pngAt + 1], Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", deflateSync(raw)), chunk("IEND", Buffer.alloc(0))]));
  console.log(`wrote ${process.argv[pngAt + 1]}`);
}
