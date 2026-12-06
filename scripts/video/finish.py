#!/usr/bin/env python3
"""Finish a phone clip in place, in one pass (one re-encode):

  --orange   the app's orange (a full-width Start, Share or Open key, a chart point, a route marker) goes to its own
             luminance as grey, so the only heat on a page is the site's primary key. Hue-selective: gold (records)
             and the green set tick are left exactly as they are, unlike grade.sh's full desaturation.
  --blue     iOS system blue (a text-selection highlight and its handles, a keyboard's Search key) goes to grey the
             same way: the app itself has no blue.
  --paint x0,y0,x1,y1  fill that box with the ground round it on every frame where that ground is one flat colour
             (the "EN HI" language label on a keyboard's space bar; skipped on frames without the keyboard).
  --battery  the status bar's battery is drawn full on every clip: some takes were recorded on charge (a grey glyph
             with a bolt), others not, so the icon changed from clip to clip in the same grid. The full glyph is taken
             from V17's first frame and laid on the clip's own status bar ground.

Then pack.sh re-encodes to budget and poster.sh re-cuts the posters at the clip's posterAt (clips.json, else 0.05 s).
Live workout clips (V01 to V04) keep their orange: they are the live session the founder brief puts first.
Needs numpy. usage: scripts/video/finish.py <ID> [--orange] [--blue] [--paint x0,y0,x1,y1] [--battery]
"""
import json, os, subprocess, sys, tempfile
import numpy as np

ID = sys.argv[1]
ORANGE, BLUE, BATTERY = '--orange' in sys.argv, '--blue' in sys.argv, '--battery' in sys.argv
PAINT = [int(v) for v in sys.argv[sys.argv.index('--paint') + 1].split(',')] if '--paint' in sys.argv else None
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
V = os.path.join(ROOT, 'public', 'v4', 'video')
SRC = os.path.join(V, ID + '.mp4')
BOX = (41, 75, 592, 653)       # the battery glyph's box at 720 wide (y0, y1, x0, x1); the glyph spans x 596 to 648
RING = [(586, 591), (654, 660)]  # columns either side of it: the status bar's own ground


def probe(p):
    o = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', p],
                       capture_output=True, check=True, text=True).stdout.strip().split(',')
    return int(o[0]), int(o[1])


def first_frame(p, w, h):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                       capture_output=True, check=True).stdout
    return np.frombuffer(r, np.uint8).reshape(h, w, 3)


FW, FH = probe(SRC)
if BATTERY:
    assert FW == 720, 'the battery box is set for 720 wide phone clips'
    y0, y1, x0, x1 = BOX
    ref = first_frame(os.path.join(V, 'V17.mp4'), 720, 1566)[y0:y1, x0:x1].astype(np.float32).max(axis=2)
    alpha = np.clip((ref - 3) / 249, 0, 1)[..., None]

with tempfile.TemporaryDirectory() as tmp:
    dec = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', SRC, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    m = os.path.join(tmp, 'm.mp4')
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{FW}x{FH}', '-r', '30',
                            '-i', '-', '-c:v', 'libx264', '-crf', '8', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', m],
                           stdin=subprocess.PIPE)
    n, touched = 0, 0
    while True:
        buf = dec.stdout.read(FW * FH * 3)
        if len(buf) < FW * FH * 3: break
        f = np.frombuffer(buf, np.uint8).reshape(FH, FW, 3).astype(np.float32)
        if ORANGE:
            r, g, b = f[..., 0], f[..., 1], f[..., 2]
            mx, mn = f.max(axis=2), f.min(axis=2)
            sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1), 0)
            # hue in degrees for red-dominant pixels (orange sits near 20, gold near 45, green far away)
            hue = np.where(r >= mx, 60 * (g - b) / np.maximum(mx - mn, 1), 999)
            w = np.clip((34 - hue) / 6, 0, 1) * (hue >= -8) * np.clip((sat - 0.35) / 0.15, 0, 1)
            if w.any():
                touched += 1
                lum = (0.2126 * r + 0.7152 * g + 0.0722 * b)[..., None]
                f = f * (1 - w[..., None]) + lum * w[..., None]
        if BLUE:
            r, g, b = f[..., 0], f[..., 1], f[..., 2]
            mx, mn = f.max(axis=2), f.min(axis=2)
            sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1), 0)
            # blue-dominant pixels: hue from 190 to 250 degrees
            hue = np.where(b >= mx, 240 + 60 * (r - g) / np.maximum(mx - mn, 1), -999)
            w = np.clip((hue - 185) / 8, 0, 1) * np.clip((258 - hue) / 8, 0, 1) * np.clip((sat - 0.3) / 0.15, 0, 1)
            if w.any():
                touched += 1
                lum = (0.2126 * r + 0.7152 * g + 0.0722 * b)[..., None]
                f = f * (1 - w[..., None]) + lum * w[..., None]
        if PAINT:
            x0, y0, x1, y1 = PAINT
            ring = np.concatenate([f[y0 - 4:y0, x0:x1].reshape(-1, 3), f[y1:y1 + 4, x0:x1].reshape(-1, 3),
                                   f[y0:y1, x0 - 6:x0].reshape(-1, 3)], axis=0)
            if float(ring.std(axis=0).max()) < 4:
                f[y0:y1, x0:x1] = np.median(ring, axis=0)
        if BATTERY:
            y0, y1, x0, x1 = BOX
            ring = np.concatenate([f[y0:y1, a:b] for a, b in RING], axis=1)
            ground = np.median(ring.reshape(-1, 3), axis=0)
            f[y0:y1, x0:x1] = ground * (1 - alpha) + 255 * alpha
        enc.stdin.write(np.clip(f, 0, 255).astype(np.uint8).tobytes()); n += 1
    enc.stdin.close(); enc.wait(); dec.wait()
    print(f'{ID}: {n} frames, colour graded on {touched}, battery {"drawn full" if BATTERY else "untouched"}')
    subprocess.run([os.path.join(ROOT, 'scripts', 'video', 'pack.sh'), ID, m, '18'], check=True)
at = json.load(open(os.path.join(ROOT, 'scripts', 'video', 'clips.json')))[ID].get('posterAt', 0.05)
subprocess.run([os.path.join(ROOT, 'scripts', 'video', 'poster.sh'), ID, str(at)], check=True)
