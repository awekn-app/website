/**
 * A QR code for a link, drawn on the server with no library (the same encoder as scripts/make-qr.mjs, which draws the
 * fixed /download code, widened to versions 1 to 10 so a door page can show a code for its own address). Byte mode,
 * error correction M (a phone reads it off a laptop screen at an angle), the best of the eight masks.
 * Up to 213 bytes: a shared link or a paywall link is under 120.
 */

// version -> [error correction codewords per block, [blocks, data codewords per block][]] at level M
const BLOCKS: Record<number, [number, [number, number][]]> = {
  1: [10, [[1, 16]]],
  2: [16, [[1, 28]]],
  3: [26, [[1, 44]]],
  4: [18, [[2, 32]]],
  5: [24, [[2, 43]]],
  6: [16, [[4, 27]]],
  7: [18, [[4, 31]]],
  8: [22, [[2, 38], [2, 39]]],
  9: [22, [[3, 36], [2, 37]]],
  10: [26, [[4, 43], [1, 44]]],
};
const ALIGN: Record<number, number[]> = {
  1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34], 7: [6, 22, 38], 8: [6, 24, 42], 9: [6, 26, 46], 10: [6, 28, 50],
};

/* GF(256) and Reed-Solomon */
const EXP = new Array<number>(512);
const LOG = new Array<number>(256);
for (let i = 0, x = 1; i < 255; i++) {
  EXP[i] = x;
  LOG[x] = i;
  x <<= 1;
  if (x & 0x100) x ^= 0x11d;
}
for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
const mul = (a: number, b: number) => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);

function rsEncode(data: number[], deg: number): number[] {
  let g = [1];
  for (let i = 0; i < deg; i++) {
    const next = new Array<number>(g.length + 1).fill(0);
    for (let j = 0; j < g.length; j++) {
      next[j] ^= g[j];
      next[j + 1] ^= mul(g[j], EXP[i]);
    }
    g = next;
  }
  const res = [...data, ...new Array<number>(deg).fill(0)];
  for (let i = 0; i < data.length; i++) {
    const c = res[i];
    if (c !== 0) for (let j = 0; j < g.length; j++) res[i + j] ^= mul(g[j], c);
  }
  return res.slice(data.length);
}

const MASKS: ((r: number, c: number) => boolean)[] = [
  (r, c) => (r + c) % 2 === 0,
  (r) => r % 2 === 0,
  (_r, c) => c % 3 === 0,
  (r, c) => (r + c) % 3 === 0,
  (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
  (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
  (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
  (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
];

function bch(data: number, gen: number, genBits: number): number {
  let rem = data << (genBits - 1);
  for (let i = 31 - Math.clz32(rem); i >= genBits - 1; i--) if ((rem >>> i) & 1) rem ^= gen << (i - genBits + 1);
  return rem;
}

/** The modules of the code for `text` (true is dark), and the version and mask chosen. */
export function qrMatrix(text: string): { size: number; modules: boolean[][]; version: number; mask: number } {
  const bytes = [...new TextEncoder().encode(text)];
  let version = 0;
  for (let v = 1; v <= 10; v++) {
    const cap = BLOCKS[v][1].reduce((n, [b, d]) => n + b * d, 0);
    if (4 + (v < 10 ? 8 : 16) + bytes.length * 8 <= cap * 8) { version = v; break; }
  }
  if (!version) throw new Error("qr: too long");
  const [eccPer, groups] = BLOCKS[version];
  const dataCw = groups.reduce((n, [b, d]) => n + b * d, 0);
  const size = 17 + 4 * version;

  // the data codewords: mode, count, bytes, terminator, padding
  const bits: number[] = [];
  const put = (v: number, n: number) => { for (let i = n - 1; i >= 0; i--) bits.push((v >>> i) & 1); };
  put(0b0100, 4);
  put(bytes.length, version < 10 ? 8 : 16);
  bytes.forEach((b) => put(b, 8));
  put(0, Math.min(4, dataCw * 8 - bits.length));
  while (bits.length % 8) bits.push(0);
  const data: number[] = [];
  for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(""), 2));
  for (let p = 0; data.length < dataCw; p++) data.push(p % 2 ? 0x11 : 0xec);

  // split into blocks, add error correction, interleave
  const blocks: number[][] = [];
  let at = 0;
  for (const [count, len] of groups) for (let i = 0; i < count; i++) { blocks.push(data.slice(at, at + len)); at += len; }
  const ecc = blocks.map((b) => rsEncode(b, eccPer));
  const codewords: number[] = [];
  const longest = Math.max(...blocks.map((b) => b.length));
  for (let i = 0; i < longest; i++) for (const b of blocks) if (i < b.length) codewords.push(b[i]);
  for (let i = 0; i < eccPer; i++) for (const e of ecc) codewords.push(e[i]);

  // the function patterns
  const mod = Array.from({ length: size }, () => new Array<boolean>(size).fill(false));
  const fn = Array.from({ length: size }, () => new Array<boolean>(size).fill(false));
  const set = (r: number, c: number, v: boolean) => { mod[r][c] = v; fn[r][c] = true; };
  const finder = (r0: number, c0: number) => {
    for (let r = -1; r <= 7; r++) for (let c = -1; c <= 7; c++) {
      const rr = r0 + r, cc = c0 + c;
      if (rr < 0 || cc < 0 || rr >= size || cc >= size) continue;
      const ring = r >= 0 && r <= 6 && c >= 0 && c <= 6 && (r === 0 || r === 6 || c === 0 || c === 6);
      const core = r >= 2 && r <= 4 && c >= 2 && c <= 4;
      set(rr, cc, ring || core);
    }
  };
  finder(0, 0);
  finder(0, size - 7);
  finder(size - 7, 0);
  for (let i = 8; i < size - 8; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  const al = ALIGN[version];
  for (const ar of al) for (const ac of al) {
    if ((ar === 6 && ac === 6) || (ar === 6 && ac === al[al.length - 1]) || (ar === al[al.length - 1] && ac === 6)) continue;
    for (let r = -2; r <= 2; r++) for (let c = -2; c <= 2; c++) set(ar + r, ac + c, Math.max(Math.abs(r), Math.abs(c)) !== 1);
  }
  set(4 * version + 9, 8, true); // the dark module
  for (let i = 0; i < 9; i++) { if (!fn[8][i]) set(8, i, false); if (!fn[i][8]) set(i, 8, false); }
  for (let i = 0; i < 8; i++) { set(8, size - 1 - i, false); if (!fn[size - 1 - i][8]) set(size - 1 - i, 8, false); }
  // version information (7 and up): two 6 x 3 blocks
  if (version >= 7) {
    const vb = (version << 12) | bch(version, 0x1f25, 13);
    for (let i = 0; i < 18; i++) {
      const v = ((vb >>> i) & 1) === 1;
      const a = Math.floor(i / 3), b = (i % 3) + size - 11;
      set(a, b, v);
      set(b, a, v);
    }
  }

  // the data, zigzag from the bottom right, skipping the timing column
  const dataBits: number[] = [];
  codewords.forEach((cw) => { for (let i = 7; i >= 0; i--) dataBits.push((cw >>> i) & 1); });
  let k = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) {
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        const upward = ((right + 1) & 2) === 0;
        const r = upward ? size - 1 - vert : vert;
        if (!fn[r][c]) { mod[r][c] = k < dataBits.length ? dataBits[k] === 1 : false; k++; }
      }
    }
  }

  const drawFormat = (m: boolean[][], mask: number) => {
    const d = (0b00 << 3) | mask; // level M
    const b = ((d << 10) | bch(d, 0x537, 11)) ^ 0x5412;
    const bit = (i: number) => ((b >>> i) & 1) === 1;
    for (let i = 0; i <= 5; i++) m[i][8] = bit(i);
    m[7][8] = bit(6);
    m[8][8] = bit(7);
    m[8][7] = bit(8);
    for (let i = 9; i < 15; i++) m[8][14 - i] = bit(i);
    for (let i = 0; i < 8; i++) m[8][size - 1 - i] = bit(i);
    for (let i = 8; i < 15; i++) m[size - 15 + i][8] = bit(i);
    m[size - 8][8] = true;
  };
  const penalty = (m: boolean[][]) => {
    let p = 0;
    for (let pass = 0; pass < 2; pass++) for (let i = 0; i < size; i++) {
      let run = 1;
      for (let j = 1; j <= size; j++) {
        const a = pass ? m[j - 1][i] : m[i][j - 1];
        const b = j < size ? (pass ? m[j][i] : m[i][j]) : null;
        if (b === a) run++;
        else { if (run >= 5) p += run - 2; run = 1; }
      }
    }
    for (let r = 0; r < size - 1; r++) for (let c = 0; c < size - 1; c++) {
      const v = m[r][c];
      if (v === m[r][c + 1] && v === m[r + 1][c] && v === m[r + 1][c + 1]) p += 3;
    }
    const pat = [true, false, true, true, true, false, true, false, false, false, false];
    const rev = [...pat].reverse();
    for (let r = 0; r < size; r++) for (let c = 0; c <= size - 11; c++) for (const q of [pat, rev]) {
      if (q.every((v, i) => m[r][c + i] === v)) p += 40;
      if (q.every((v, i) => m[c + i][r] === v)) p += 40;
    }
    const dark = m.reduce((n, row) => n + row.filter(Boolean).length, 0);
    return p + Math.floor(Math.abs((dark * 20) / (size * size) - 10)) * 10;
  };

  let best: { m: boolean[][]; pen: number; mask: number } | null = null;
  for (let mask = 0; mask < 8; mask++) {
    const m = mod.map((row, r) => row.map((v, c) => (fn[r][c] ? v : v !== MASKS[mask](r, c))));
    drawFormat(m, mask);
    const pen = penalty(m);
    if (!best || pen < best.pen) best = { m, pen, mask };
  }
  return { size, modules: best!.m, version, mask: best!.mask };
}

/** The dark modules as one SVG path (one unit per module) and the code's size in modules. */
export function qrPath(text: string): { size: number; d: string } {
  const { size, modules } = qrMatrix(text);
  let d = "";
  for (let r = 0; r < size; r++) {
    // a run of dark modules is one rectangle: a short path even for a version 7 code
    for (let c = 0; c < size; c++) {
      if (!modules[r][c]) continue;
      let w = 1;
      while (c + w < size && modules[r][c + w]) w++;
      d += `M${c} ${r}h${w}v1h-${w}z`;
      c += w - 1;
    }
  }
  return { size, d };
}
