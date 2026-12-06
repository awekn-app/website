#!/usr/bin/env python3
"""Cut a Zeno clip from a raw take as a framed chat window, so Zeno's words are in view for the whole loop.

The raw chat is bottom-anchored: a new thread sits at the foot of the screen under a tall empty band, and a phone
tray that shows the top of the screen sees mostly black. This cut drops the status bar (one look across every Zeno
clip, no battery glyph), keeps the header (Zeno and its live status line, the quota chip painted out), and under it a
window onto the thread that pins the question just below the header while the reply streams in, then follows the
newest line once the thread outgrows the window, exactly as the app scrolls. The tab bar and the composer are dropped.
The app's one-line disclosure under the "Today" pill is never in the window while pinned and is blacked out wherever
it shows after that (same detector as zeno-fix.py). The last frame holds, then the loop hard-cuts to the first.

usage: scripts/video/zeno-frame.py <ID> <raw.mp4> <start-s> <end-s> [hold-s=3] [--settle <lines>]
  start/end are decoded seconds in the raw take. Writes public/v4/video/<ID>.mp4 + .webm (pack.sh); posters are
  cut after with poster.sh.
  --settle  for a take that ends while the reply's last words are still fading in: over the first 6 frames of the
            hold, the bottom <lines> lines of text finish that fade to full white, so the hold rests on settled text.
"""
import os, subprocess, sys, tempfile

ID, RAW, SS, TO = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
HOLD = float(sys.argv[5]) if len(sys.argv) > 5 and not sys.argv[5].startswith('--') else 3.0
SETTLE = int(sys.argv[sys.argv.index('--settle') + 1]) if '--settle' in sys.argv else 0
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
FW, FH = 720, 1566            # the raw take scaled to the site's phone width
HEAD = (96, 216)              # the header rows: under the status bar, over the thread
ZB = 1305                     # the thread's foot: the composer starts here
HW = 1060                     # window height; the clip is 720 x (120 + 1060)
CHIP = (450, 128, 158, 62)    # the quota chip in the header (x, y, w, h)
GAP = 30                      # pinned: the window's top sits this far under the disclosure line
OUT_H = (HEAD[1] - HEAD[0]) + HW
W, H = 180, 392               # detector scale (zeno-fix.py)


def rowok(r):
    m = max(r)
    if m < 55 or m > 115: return False
    xs = [x for x in range(W) if r[x] > 40]
    if not (len(xs) >= 18 and 12 <= xs[0] < 50 and xs[-1] > 130 and abs(xs[0] + xs[-1] - (W - 1)) <= 14): return False
    # the disclosure is dim text on the black ground; a row inside a question bubble or a logged card sits on grey
    span = r[xs[0]:xs[-1] + 1]
    return sum(1 for v in span if 16 <= v <= 50) < 0.35 * len(span)


def bands(f):
    res, y = [], 55
    while y < 320:
        if rowok(f[y * W:(y + 1) * W]):
            i, j = y, y
            while j < H and 15 < max(f[j * W:(j + 1) * W]) <= 115: j += 1
            while i > 0 and 15 < max(f[(i - 1) * W:i * W]) <= 115: i -= 1
            if 3 <= j - i <= 10: res.append((i, j - 1))
            y = j + 1
        else:
            y += 1
    return res


VF = f'scale={FW}:{FH}:flags=lanczos,fps=30'
with tempfile.TemporaryDirectory() as tmp:
    cut = os.path.join(tmp, 'cut.mp4')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(SS), '-to', str(TO), '-i', RAW, '-vf', VF + ',format=yuv420p',
                    '-c:v', 'libx264', '-crf', '6', '-preset', 'veryfast', '-an', cut], check=True)
    g = subprocess.run(['ffmpeg', '-v', 'error', '-i', cut, '-vf', f'scale={W}:{H},format=gray', '-f', 'rawvideo', '-'],
                       capture_output=True, check=True).stdout
    grays = [g[i:i + W * H] for i in range(0, len(g), W * H)]
    # the disclosure is one line that only ever moves up the screen: track it from its first sighting and accept a
    # detection only near or above where it was last seen (slack for the app's scroll easing), so a dim row inside
    # a question bubble or a logged card further down is never taken for it and never blacked out
    track, prev = [], None
    for b in (bands(f) for f in grays):
        pick = None
        if b:
            if prev is None:
                pick = b[0]
            else:
                ok = [c for c in b if c[0] <= prev[0] + 40]
                pick = max(ok, key=lambda c: c[0]) if ok else None
        if pick: prev = pick
        track.append([pick] if pick else [])
    found = track

    # the window's top, frame by frame: pinned under the disclosure line while the thread fits, else following
    # (a 5-frame median rides over a stray detection or a missed one mid-scroll)
    follow = ZB - HW
    raw = [(b[0][1] + 1) * 4 + GAP if b else None for b in found]
    med = []
    for i in range(len(raw)):
        win = [v for v in raw[max(0, i - 2):i + 3]]
        vals = sorted(v for v in win if v is not None)
        med.append(vals[len(vals) // 2] if len(vals) * 2 > len(win) else None)
    tops, cur = [], None
    for pinned in med:
        t = follow if pinned is None else max(follow, pinned)
        cur = t if cur is None else min(cur, t)  # the thread only moves up
        tops.append(cur)

    dec = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', cut, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    master = os.path.join(tmp, 'm.mp4')
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{FW}x{OUT_H}', '-r', '30',
                            '-i', '-', '-c:v', 'libx264', '-crf', '8', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', master],
                           stdin=subprocess.PIPE)
    row = FW * 3
    n, last, masked = 0, None, 0
    black = bytes(row)
    while True:
        buf = dec.stdout.read(FW * FH * 3)
        if len(buf) < FW * FH * 3: break
        fr = bytearray(buf)
        for (y0, y1) in (found[n] if n < len(found) else []):
            t, b = max(0, y0 * 4 - 8), min(FH, (y1 + 1) * 4 + 8)
            fr[t * row:b * row] = bytes((b - t) * row); masked += 1
        cx, cy, cw, ch = CHIP
        for y in range(cy, cy + ch):
            fr[y * row + cx * 3:y * row + (cx + cw) * 3] = bytes(cw * 3)
        top = tops[min(n, len(tops) - 1)]
        out = bytearray(fr[HEAD[0] * row:HEAD[1] * row])
        for y in range(top, top + HW):
            out += fr[y * row:(y + 1) * row] if y < ZB else black
        last = bytes(out)
        enc.stdin.write(last); n += 1
    held = [last]
    if SETTLE:
        # the bottom SETTLE text lines of the last frame (rows with any lit pixel, grouped)
        lit = [max(last[y * row:(y + 1) * row]) > 60 for y in range(OUT_H)]
        lines, y = [], OUT_H - 1
        while y >= 0 and len(lines) < SETTLE:
            if lit[y]:
                b = y
                while y >= 0 and lit[y]: y -= 1
                lines.append((y + 1, b + 1))
            y -= 1
        # in those lines, each word (columns split by gaps of 6 px or more) still dimmer than white is raised to the
        # white of the settled words, so only the words still fading change
        words = []
        for (a, b) in lines:
            colmax = [max(last[y * row + x * 3] for y in range(a, b)) for x in range(FW)]
            x = 0
            while x < FW:
                if colmax[x] > 24:
                    x0, gap = x, 0
                    while x < FW and gap < 6:
                        gap = gap + 1 if colmax[x] <= 24 else 0
                        x += 1
                    x1 = x - gap
                    peak = max(colmax[x0:x1])
                    if peak < 228: words.append((a, b, x0, x1, 275 / peak))
                else:
                    x += 1
        held = []
        for k in range(1, 7):
            fr = bytearray(last)
            for (a, b, x0, x1, g) in words:
                gain = 1 + (g - 1) * k / 6
                for y in range(a, b):
                    i0, i1 = y * row + x0 * 3, y * row + x1 * 3
                    fr[i0:i1] = bytes(min(255, int(v * gain)) for v in fr[i0:i1])
            held.append(bytes(fr))
        print(f'{ID}: settled {len(words)} fading words')
    for i in range(round(HOLD * 30)):
        enc.stdin.write(held[min(i, len(held) - 1)])
    enc.stdin.close(); enc.wait(); dec.wait()
    print(f'{ID}: {n} frames + {round(HOLD * 30)} hold, {OUT_H} tall, window top {tops[0]} -> {tops[-1]}, masked {masked} bands')
    subprocess.run([os.path.join(ROOT, 'scripts', 'video', 'pack.sh'), ID, master, '18'], check=True)
