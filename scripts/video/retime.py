#!/usr/bin/env python3
"""Re-time a clip in place: drop the repeated frames that a screen capture leaves in a scroll (one still frame
every 3 to 6 moving ones reads as judder), and optionally hold the last frame before the loop point.

A frame is dropped only when it barely differs from the one before while both of its neighbours move: static holds
and settled ends are never touched. The kept frames play at a steady 30 fps (the scroll gets that much quicker).

usage: scripts/video/retime.py <ID> [--hold <seconds>] [--head <seconds>] [--trim-tail <frames>] [--no-dedupe]
  --trim-tail  cut this many frames off the end first (a baked dissolve), then --hold holds the clean last frame
  --hold   append this much of the last frame unless the clip already ends on a still that long
  --head   open on this much of the first frame unless the clip already starts on a still that long, so the hard
           cut at the loop point lands on a beat of stillness before the screen moves again
Re-encodes public/v4/video/<ID>.mp4 + .webm through pack.sh (posters are left alone).
"""
import os, subprocess, sys, tempfile

ID = sys.argv[1]
HOLD = float(sys.argv[sys.argv.index('--hold') + 1]) if '--hold' in sys.argv else 0.0
HEAD = float(sys.argv[sys.argv.index('--head') + 1]) if '--head' in sys.argv else 0.0
DEDUPE = '--no-dedupe' not in sys.argv
TRIM = int(sys.argv[sys.argv.index('--trim-tail') + 1]) if '--trim-tail' in sys.argv else 0
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SRC = os.path.join(ROOT, 'public', 'v4', 'video', ID + '.mp4')
W, H = 90, 196


def probe(p):
    out = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height',
                          '-of', 'csv=p=0', p], capture_output=True, check=True, text=True).stdout.strip()
    w, h = out.split(',')
    return int(w), int(h)


FW, FH = probe(SRC)
g = subprocess.run(['ffmpeg', '-v', 'error', '-i', SRC, '-vf', f'scale={W}:{H},format=gray', '-f', 'rawvideo', '-'],
                   capture_output=True, check=True).stdout
fr = [g[i:i + W * H] for i in range(0, len(g), W * H)]
if TRIM: fr = fr[:-TRIM]
d = [0.0] + [sum(abs(a - b) for a, b in zip(fr[i], fr[i - 1])) / (W * H) for i in range(1, len(fr))]
N = len(fr)

drop = set()
if DEDUPE:
    for i in range(1, N - 1):
        prev_move, next_move = d[i - 1], d[i + 1]
        if prev_move > 3 and next_move > 3 and d[i] < 0.25 * min(prev_move, next_move):
            drop.add(i)

# the clip already ends on a still this long?
tail = 0
for i in range(N - 1, 0, -1):
    if d[i] < 0.3: tail += 1
    else: break
add = max(0, round(HOLD * 30) - tail) if HOLD else 0
lead = 0
for i in range(1, N):
    if d[i] < 0.3: lead += 1
    else: break
pre = max(0, round(HEAD * 30) - lead) if HEAD else 0

with tempfile.TemporaryDirectory() as tmp:
    src = os.path.join(tmp, 'src.mp4'); subprocess.run(['cp', SRC, src], check=True)
    dec = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', src, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    m = os.path.join(tmp, 'm.mp4')
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{FW}x{FH}', '-r', '30',
                            '-i', '-', '-c:v', 'libx264', '-crf', '8', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', m],
                           stdin=subprocess.PIPE)
    n, last = 0, None
    while True:
        buf = dec.stdout.read(FW * FH * 3)
        if len(buf) < FW * FH * 3: break
        if n >= N: n += 1; continue  # past a trimmed tail: drain the decoder
        if n == 0:
            for _ in range(pre): enc.stdin.write(buf)
        if n not in drop:
            enc.stdin.write(buf); last = buf
        n += 1
    for _ in range(add):
        enc.stdin.write(last)
    enc.stdin.close(); enc.wait(); dec.wait()
    print(f'{ID}: {n} frames, dropped {len(drop)} repeats, opened on a {lead}-frame still (+{pre}), ended on a {tail}-frame still (+{add})')
    subprocess.run([os.path.join(ROOT, 'scripts', 'video', 'pack.sh'), ID, m, '18'], check=True)
