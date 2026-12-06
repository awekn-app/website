#!/usr/bin/env python3
"""Cut a page-scroll loop (V28, the home screen) from a dense slow-drag capture, so the scroll reads like a hand,
not a script: a scripted swipe moves at one speed, starts from rest at full speed and stops dead, and the simulator
capture drops and repeats frames on top of that.

The raw take is one slow drag down the page (idb ui swipe --delta 1, about 8 s per swipe, so the content moves about
2 px per captured frame). Every captured frame's content offset is measured (a vertical match of the band between the
header and the tab bar against the frame before). The output then follows an eased curve: a still opening beat, a
smootherstep move to each stop with a still beat at each, then one eased move back to the top and a still beat, so
the loop's hard cut lands on two identical top-of-page frames. Each output frame is the real captured frame whose
measured offset is nearest the curve (error under 1 px); nothing is interpolated or shifted.

Only the first pass down the page is used, after one warm-up pass, so every card's first-seen motion has already
played and no card changes state between picked frames. Stops at or past the page's resting bottom are refused
(those frames are the rubber band).

usage: scripts/video/scrollcut.py <raw.mp4> <master-out.mp4> <stop1,stop2,...>   (stops in 720 px offsets)
V28: raw2/HOME-morning-1207-drag.mp4, stops 470,940,1400,1740 (the last one ends on "Customize home" above the tab bar; the footer line stays off screen).
Then: pack.sh <ID> <master> 18 and finish.py <ID> (grading, battery, posters). Needs numpy.
"""
import json, subprocess, sys
import numpy as np

SRC, OUT, STOPS = sys.argv[1], sys.argv[2], [float(x) for x in sys.argv[3].split(',')]
FPS, W, H = 30, 720, 1566
MW, MH, A, B = 360, 783, 150, 600  # measuring scale and the band between the header and the tab bar

pts = [float(x.strip(',')) for x in subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'frame=pts_time',
                                                     '-of', 'csv=p=0', SRC], capture_output=True, text=True).stdout.split()]
r = subprocess.run(['ffmpeg', '-v', 'error', '-i', SRC, '-vf', f'scale={MW}:{MH}', '-fps_mode', 'passthrough', '-f', 'rawvideo',
                    '-pix_fmt', 'gray', '-'], capture_output=True).stdout
g = np.frombuffer(r, np.uint8).reshape(-1, MH, MW).astype(np.float32)
n = min(len(g), len(pts))
S, RES = [0.0], [0.0]
for k in range(1, n):
    costs = np.array([np.abs(g[k][A:B, 20:340] - g[k - 1][A + s:B + s, 20:340]).mean() for s in range(-40, 41)])
    RES.append(float(costs.min()))
    i = int(np.argmin(costs)); sub = 0.0
    if 0 < i < len(costs) - 1:
        c0, c1, c2 = costs[i - 1], costs[i], costs[i + 1]; d = c0 - 2 * c1 + c2
        if d > 1e-6: sub = 0.5 * (c0 - c2) / d
    S.append(S[-1] + (0.0 if costs.min() > costs[40] - 0.05 else (i - 40) + sub))
S = np.array(S) * (W / MW)

# the downward pass ends where the offset peaks (the rubber band past the bottom); the resting bottom is where it
# settles after the release
peak = int(np.argmax(S))
rest = float(np.median(S[peak:][-10:]))
# a frame the frame before it cannot explain by a pure scroll is not a scroll frame: the finger's touch-down lights
# the card under it for a moment (the press highlight), and the frame where it goes out again
RES = np.array(RES)
moving = RES[np.abs(np.diff(S, prepend=0)) > 0.5]
odd = RES > np.median(moving) * 2.5 + 0.3
odd = odd | np.roll(odd, -1)
lib = np.where((np.arange(n) <= peak) & (S <= rest) & ~odd)[0]
print(f'{int(odd[:peak + 1].sum())} touch frames left out')
assert max(STOPS) < rest, f'stops must sit above the resting bottom ({rest:.0f} px)'


def ss(x): return x * x * x * (x * (x * 6 - 15) + 10)


plan, cur = [(0.0, 0.0, 0.8)], 0.0
for i, t in enumerate(STOPS):
    plan.append((cur, t, max(1.0, min(1.6, 0.75 + (t - cur) / 900))))
    plan.append((t, t, 1.3 if i == len(STOPS) - 1 else 0.9)); cur = t
plan += [(cur, 0.0, 2.6), (0.0, 0.0, 0.7)]
targets = []
for a, b, dur in plan:
    m = int(round(dur * FPS))
    targets += [a + (b - a) * ss((j + 1) / m) if a != b else a for j in range(m)]
pick = [int(lib[np.argmin(np.abs(S[lib] - t))]) for t in targets]
err = [abs(S[p] - t) for p, t in zip(pick, targets)]
print(f'resting bottom {rest:.0f} px; {len(pick)} frames ({len(pick) / FPS:.2f} s), offset error max {max(err):.2f} px')

need, F, keep = set(pick), W * H * 3, {}
dec = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', SRC, '-vf', f'scale={W}:{H}:flags=lanczos', '-fps_mode', 'passthrough',
                        '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
for k in range(max(need) + 1):
    b = dec.stdout.read(F)
    if len(b) < F: break
    if k in need: keep[k] = b
dec.kill()
enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                        '-c:v', 'libx264', '-crf', '8', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', OUT], stdin=subprocess.PIPE)
for p in pick: enc.stdin.write(keep[p])
enc.stdin.close(); enc.wait()
