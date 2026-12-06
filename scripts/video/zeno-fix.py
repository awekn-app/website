#!/usr/bin/env python3
"""Repair a Zeno clip in place: drop a baked mid-loop dissolve (frames a..b inclusive) so the two states hard-cut, and
black out the app's one-line disclosure under the "Today" pill wherever it is on screen (a dim, centred single line;
the site never shows it, see docs/v4/raw-video/INDEX-v2.md "Zeno masking").
usage: scripts/video/zeno-fix.py <ID> <drop-from> <drop-to>   (then pack.sh re-encodes to budget)"""
import os, subprocess, sys, tempfile
ID, A, B = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SRC = os.path.join(ROOT, 'public', 'v4', 'video', ID + '.mp4')
FW, FH = 720, 1566
W, H = 180, 392

def gray_frames(p):
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-vf', f'scale={W}:{H},format=gray', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
    return [out[i:i + W * H] for i in range(0, len(out), W * H)]

def rowok(r):
    m = max(r)
    if m < 55 or m > 115: return False
    xs = [x for x in range(W) if r[x] > 40]
    return len(xs) >= 18 and 12 <= xs[0] < 50 and xs[-1] > 130 and abs(xs[0] + xs[-1] - (W - 1)) <= 14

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

with tempfile.TemporaryDirectory() as tmp:
    src = os.path.join(tmp, 'src.mp4'); subprocess.run(['cp', SRC, src], check=True)
    g = gray_frames(src)
    dec = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', src, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    m = os.path.join(tmp, 'm.mp4')
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{FW}x{FH}', '-r', '30', '-i', '-',
                            '-c:v', 'libx264', '-crf', '8', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', m], stdin=subprocess.PIPE)
    n = 0; masked = 0; kept = 0
    row = FW * 3
    while True:
        buf = dec.stdout.read(FW * FH * 3)
        if len(buf) < FW * FH * 3: break
        if A <= n <= B: n += 1; continue
        fr = bytearray(buf)
        for (y0, y1) in bands(g[n]):
            t, b = max(0, y0 * 4 - 8), min(FH, (y1 + 1) * 4 + 8)
            fr[t * row:b * row] = bytes((b - t) * row); masked += 1
        enc.stdin.write(fr); n += 1; kept += 1
    enc.stdin.close(); enc.wait(); dec.wait()
    print(f'{ID}: kept {kept} frames, dropped {A}..{B}, masked {masked} bands')
    subprocess.run([os.path.join(ROOT, 'scripts', 'video', 'pack.sh'), ID, m, '18'], check=True)
