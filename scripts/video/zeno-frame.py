#!/usr/bin/env python3
"""Cut a Zeno clip from a raw take as a framed chat window, so Zeno's words are in view for the whole loop.

The raw chat is bottom-anchored: a new thread sits at the foot of the screen under a tall empty band, and a phone
tray that shows the top of the screen sees mostly black. This cut drops the status bar (one look across every Zeno
clip, no battery glyph), keeps the header (Zeno, its live status line and the menu key on a clean plate, the quota chip left out), and under it a
window onto the thread. The tab bar and the composer are dropped.

How the window moves (round 10: no one-frame snaps, ever):
  1. The app's own scroll is measured frame to frame (a 2D match of the thread area), and summed into one content
     offset S(t). Every position below is derived from S, never from a per-frame detection that can drop out.
  2. The app's one-line disclosure under the "Today" pill is found where the detector sees it, and its path between
     sightings is carried by S (a sighting re-anchors the path only when it agrees with it), so it is known on every
     frame, including the frames the detector misses. It is blacked out from that path wherever it is in the window.
  3. The ideal window top pins the question just under the disclosure while the thread fits, else follows the foot
     of the thread (the composer line), exactly as the app scrolls.
  4. The app scrolls in whole-line snaps (one 41 px jump per streamed line). In content space the window path is
     eased over 12 frames, looking ahead for an upward snap and behind for a downward one, so lines glide instead of
     snapping, and the window only ever gives way downwards (onto empty ground under the last line), never up into
     the header.
The last frame holds, then the loop hard-cuts to the first, which holds 0.3 s before anything moves.

Needs numpy (any python3 with it, e.g. `uv run --with numpy scripts/video/zeno-frame.py ...`).

usage: scripts/video/zeno-frame.py <ID> <raw.mp4> <start-s> <end-s> [hold-s=3] [--settle <lines>] [--fit] [--max-still <frames>] [--rest-status <s>] [--settle-actions <s>] [--snap-status] [--trace]
  start/end are decoded seconds in the raw take. Writes public/v4/video/<ID>.mp4 + .webm (pack.sh); posters are
  cut after with poster.sh.
  --settle  for a take that ends while the reply's last words are still fading in: over the first 6 frames of the
            hold, the bottom <lines> lines of text finish that fade to full white, so the hold rests on settled text.
  --fit     a short exchange that ends with the question still pinned: the window is cut to the settled thread's
            height, so no black band is left under the reply (the clip is shorter than 1180).
  --rest-status <s>  the status line's last change switches in one frame (no two lines crossfading) to the status
            line of the raw take at <s> seconds, which the clip then holds.
  --settle-actions <s>  for a take that ends on the app's one-frame relayout, where the action row ("Make that change")
            is still pinned over the composer and the line above it has run down onto it: over the first EASE frames of
            the hold the action row takes its settled distance under that line (measured in the raw take at <s>
            seconds, after the relayout) and the thread glides up, so the hold rests with the row ACT_M px clear of
            the clip's foot and the window's top edge in a gap between lines.
  --snap-status  every change of the header's status line ("Thinking", "Got it", "Logging your food") switches in
            one frame: the app crossfades each change over a few frames, which reads as two lines double-exposed; the
            frames of each short change (8 frames at most; two changes 3 frames apart or less count as one) show the
            line it leaves, then from its midpoint the line it lands on (in step with the thread's own status line).
  --max-still <frames>  a wait in the take (nothing on screen changes) is cut to this many frames.
  --trace   print the per-frame content offset, disclosure row and window top.
"""
import os, subprocess, sys, tempfile
import numpy as np

ID, RAW, SS, TO = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
HOLD = float(sys.argv[5]) if len(sys.argv) > 5 and not sys.argv[5].startswith('--') else 3.0
SETTLE = int(sys.argv[sys.argv.index('--settle') + 1]) if '--settle' in sys.argv else 0
FIT = '--fit' in sys.argv
REST = float(sys.argv[sys.argv.index('--rest-status') + 1]) if '--rest-status' in sys.argv else None
SNAP = '--snap-status' in sys.argv
ACTS = float(sys.argv[sys.argv.index('--settle-actions') + 1]) if '--settle-actions' in sys.argv else None
ACT_M = (24, 64)              # --settle-actions: the action row rests this far (px, range) above the clip's foot
MAXSTILL = int(sys.argv[sys.argv.index('--max-still') + 1]) if '--max-still' in sys.argv else 0
TRACE = '--trace' in sys.argv
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
FW, FH = 720, 1566            # the raw take scaled to the site's phone width
HEAD = (96, 216)              # the header rows: under the status bar, over the thread
ZB = 1305                     # the thread's foot: the composer starts here
HW = 1060                     # window height; the clip is 720 x (120 + 1060)
HDR_KEEP = [(118, 175, 28, 184), (169, 200, 86, 352), (114, 204, 606, 692)]  # header boxes kept (y0, y1, x0, x1):
                              # the logo and "Zeno", the status line, the menu key; the quota chip (x 475-576) is not
GAP = 30                      # pinned: the window's top sits this far under the disclosure line
REST_DROP = 48                # the most the window settles lower at the end to rest its top edge between lines
FADE = 18                     # the window's top edge fades in over this many rows (fits a gap between lines)
RAMP = (0.5 - 0.5 * np.cos(np.pi * (np.arange(FADE) + 0.5) / FADE)).astype(np.float32)
LEAD = 9                      # the first frame holds 0.3 s, so the loop's hard cut lands on stillness
EASE = 12                     # frames over which a scroll snap is eased (0.4 s)
W, H = 180, 392               # disclosure detector scale (zeno-fix.py)
TW, TH = 360, 783             # scroll tracker scale (half)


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


def gray(path, w, h):
    g = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-vf', f'scale={w}:{h}:flags=area,format=gray', '-f', 'rawvideo', '-'],
                       capture_output=True, check=True).stdout
    return g


def match(a, b, y0, y1, shifts, minrows):
    """mean abs difference of b against a moved up by s, for each s (rows y0..y1 of b's frame)"""
    errs = {}
    for s in shifts:
        lo, hi = max(y0, y0 - s), min(y1, y1 - s)
        if hi - lo < minrows: continue
        errs[s] = float(np.abs(b[lo:hi] - a[lo + s:hi + s]).mean()) + 0.002 * abs(s)
    return errs


def scroll_offsets(path):
    """S[k]: how far (full-scale px) the thread content has moved up since frame 0, from a 2D match per frame pair:
    coarse at quarter scale over up to 660 px either way (a card landing can jump the thread 400 px in one frame),
    then fine at half scale."""
    G = np.frombuffer(gray(path, TW, TH), np.uint8).reshape(-1, TH, TW).astype(np.float32)
    C = G.reshape(len(G), TH // 2, 2, TW // 2, 2)[:, :, 0, :, 0] if TH % 2 == 0 else G[:, ::2, ::2]
    y0, y1 = HEAD[1] // 2, ZB // 2
    S = [0.0]
    for k in range(1, len(G)):
        ce = match(C[k - 1], C[k], y0 // 2, y1 // 2, range(-165, 166), 50)
        c = min(ce, key=ce.get)
        errs = match(G[k - 1], G[k], y0, y1, range(2 * c - 3, 2 * c + 4), 100)
        s = min(errs, key=errs.get)
        frac = 0.0
        if s - 1 in errs and s + 1 in errs:  # sub-pixel: a parabola through the three errors
            e0, e1, e2 = errs[s - 1], errs[s], errs[s + 1]
            den = e0 - 2 * e1 + e2
            if den > 1e-6: frac = max(-0.5, min(0.5, 0.5 * (e0 - e2) / den))
        S.append(S[-1] + 2 * (s + frac))
    return np.array(S)


VF = f'scale={FW}:{FH}:flags=lanczos,fps=30'
with tempfile.TemporaryDirectory() as tmp:
    cut = os.path.join(tmp, 'cut.mp4')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(SS), '-to', str(TO), '-i', RAW, '-vf', VF + ',format=yuv420p',
                    '-c:v', 'libx264', '-crf', '6', '-preset', 'veryfast', '-an', cut], check=True)
    S = scroll_offsets(cut)
    g = gray(cut, W, H)
    grays = [g[i:i + W * H] for i in range(0, len(g), W * H)]
    N = min(len(S), len(grays))
    S = S[:N]
    # --max-still: a wait in the take (the lifter typing, nothing on screen changing) is cut to this many frames
    # and a lone repeated capture frame between two that change (judder while the reply streams) is dropped
    ga = [np.frombuffer(f, np.uint8).reshape(H, W)[HEAD[0] // 4:ZB // 4].astype(np.int16) for f in grays[:N]]  # header and thread only
    dif = [99.0] + [float(np.abs(ga[k] - ga[k - 1]).mean()) for k in range(1, N)]
    still = [d < 0.35 for d in dif]
    keep, run = [], 0
    for k in range(N):
        run = run + 1 if still[k] else 0
        lone = 0 < k < N - 1 and still[k] and dif[k - 1] > 1.0 and dif[k + 1] > 1.0
        if lone or (MAXSTILL and run > MAXSTILL): continue
        keep.append(k)
    if len(keep) < N:
        S = S[keep]
        grays = [grays[k] for k in keep]
        print(f'{ID}: cut {N - len(keep)} still or repeated frames')
        N = len(keep)
    keepset = set(keep)
    snap = {}
    if SNAP:
        y0, y1, x0, x1 = HDR_KEEP[1]
        cb = subprocess.run(['ffmpeg', '-v', 'error', '-i', cut, '-vf', f'format=rgb24,crop={x1 - x0}:{y1 - y0}:{x0}:{y0}', '-f', 'rawvideo',
                             '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout
        sz = (y1 - y0) * (x1 - x0) * 3
        crops = [np.frombuffer(cb[k * sz:(k + 1) * sz], np.uint8).reshape(y1 - y0, x1 - x0, 3) for k in keep]
        sd = [0.0] + [float(np.abs(crops[k].astype(np.int16) - crops[k - 1]).mean()) for k in range(1, len(crops))]
        k, runs = 1, []
        while k < len(crops):
            if sd[k] > 1.5:
                a = k
                while k < len(crops) and sd[k] > 1.5: k += 1
                if k - a <= 8 and k < len(crops): runs.append((a, k))
            k += 1
        merged = []  # two changes a few frames apart (a status shown for a beat, never settling) are one change
        for a, b in runs:
            if merged and a - merged[-1][1] <= 3 and b - merged[-1][0] <= 12: merged[-1] = (merged[-1][0], b)
            else: merged.append((a, b))
        runs = merged
        if runs and runs[0][0] == 1: runs[0] = (0, runs[0][1])  # a take that opens mid-change opens on the line it lands on
        for a, b in runs:  # the first half of a change holds the line it leaves, the second half the line it lands on
            mid = (a + b) // 2 if a > 0 else 0
            for j in range(a, b): snap[j] = crops[a - 1] if j < mid else crops[b]
        print(f'{ID}: status line snaps on {len(snap)} frames ({len(runs)} changes: {runs})')

    # the disclosure's path: sightings (full scale rows), carried between them by the content offset
    seen = []
    for f in grays[:N]:
        b = bands(f)
        seen.append(b)
    disc = [None] * N
    first = next((k for k in range(N) if seen[k]), None)
    if first is not None:
        t0, b0 = seen[first][0][0] * 4, (seen[first][0][1] + 1) * 4
        tall = b0 - t0
        anchor = (first, t0)
        for k in range(first, N):
            pred = anchor[1] - (S[k] - S[anchor[0]])
            hit = [c[0] * 4 for c in seen[k] if abs(c[0] * 4 - pred) <= 20]
            if hit:
                y = min(hit, key=lambda v: abs(v - pred))
                anchor = (k, y)
                disc[k] = float(y)
            else:
                disc[k] = float(pred)
        for k in range(first - 1, -1, -1):
            disc[k] = disc[first] - (S[k] - S[first])
    else:
        tall = 0
    # the take's last frame runs on for EASE frames (counted out of the hold), so a glide in flight lands before the hold
    N0 = N
    S = np.concatenate([S, np.full(EASE, S[-1])])
    disc = disc + [disc[-1]] * EASE
    N = N0 + EASE

    # the ideal window top, then eased in content space
    def ideal(hw):
        follow = ZB - hw
        return np.array([max(follow, disc[k] + tall + GAP) if disc[k] is not None else follow for k in range(N)], float)

    hw = HW
    if FIT:
        t_end = ideal(HW)[-1]
        if t_end > ZB - HW:
            hw = int(ZB - t_end) // 2 * 2  # even, for the encoder
    top_ideal = ideal(hw)
    Wc = top_ideal + S  # where the window's top sits in content space
    follow = ZB - hw
    if abs(top_ideal[-1] - follow) < 1:
        # the thread ends taller than the window: after its last scroll the window settles up to REST_DROP px lower,
        # where its top edge (the fade) falls in the gap between two lines, so no line rests dimmed in the fade
        k_src = keep[-1]
        g1 = subprocess.run(['ffmpeg', '-v', 'error', '-i', cut, '-vf', f'select=eq(n\\,{k_src}),format=gray', '-frames:v', '1',
                             '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
        lastg = np.frombuffer(g1, np.uint8).reshape(FH, FW).astype(np.float32)
        ink = (lastg[:, 30:690] > 60).sum(axis=1).astype(np.float32)
        cost = [float(ink[follow + dd - 2:follow + dd + FADE + 2].sum()) + 0.01 * dd for dd in range(0, REST_DROP + 1)]
        drop = int(np.argmin(cost))
        moved = [k for k in range(1, N) if abs(S[k] - S[k - 1]) > 0.5]
        kc = moved[-1] if moved else 0
        Wc[kc:] += drop
        print(f'{ID}: settles {drop} px lower after frame {kc}')
    pad = np.concatenate([np.full(EASE, Wc[0]), Wc, np.full(EASE, Wc[-1])])
    kern = 0.5 - 0.5 * np.cos(2 * np.pi * (np.arange(EASE) + 1) / (EASE + 1))
    kern /= kern.sum()
    fwd = np.array([np.dot(kern, pad[EASE + k:EASE + k + EASE]) for k in range(N)])
    bwd = np.array([np.dot(kern[::-1], pad[EASE + k - EASE + 1:EASE + k + 1]) for k in range(N)])
    Ws = np.maximum(fwd, bwd)
    tops = np.maximum(Ws - S, HEAD[1]).round().astype(int)
    OUT_H = (HEAD[1] - HEAD[0]) + hw
    if TRACE:
        for k in range(N):
            print(k, round(float(S[k]), 1), None if disc[k] is None else round(disc[k]), int(round(top_ideal[k])), int(tops[k]))

    if REST is not None:
        g1 = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(REST), '-i', RAW, '-frames:v', '1', '-vf', f'scale={FW}:{FH}:flags=lanczos',
                             '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout
        rest = np.frombuffer(g1, np.uint8).reshape(FH, FW, 3)
        # the status line's last change in the take (the app crossfades it over about 6 frames): from that change's
        # first frame on, the settled line is shown, so it switches in one frame instead of two lines overlapping
        st = [np.frombuffer(f, np.uint8).reshape(H, W)[42:50, 21:88].astype(np.int16) for f in grays]
        d = [0.0] + [float(np.abs(st[k] - st[k - 1]).mean()) for k in range(1, len(st))]
        moving = [k for k in range(len(d)) if d[k] > 1.0]
        SWITCH = moving[-1] if moving else N0
        while SWITCH - 1 in moving: SWITCH -= 1
        print(f'{ID}: status line switches at frame {SWITCH} of {N0}')
    dec = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', cut, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE,
                           stderr=subprocess.DEVNULL)
    master = os.path.join(tmp, 'm.mp4')
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{FW}x{OUT_H}', '-r', '30',
                            '-i', '-', '-c:v', 'libx264', '-crf', '8', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', master],
                           stdin=subprocess.PIPE)
    n, last, masked = 0, None, 0
    src, i = None, 0
    while n < N:
        if n < N0:
            while True:
                buf = dec.stdout.read(FW * FH * 3)
                i += 1
                if len(buf) < FW * FH * 3 or (i - 1) in keepset: break
            if len(buf) < FW * FH * 3: break
            src = buf
        fr = np.frombuffer(src, np.uint8).reshape(FH, FW, 3).copy()
        if disc[n] is not None:
            t, b = int(disc[n]) - 10, int(disc[n]) + tall + 10
            t, b = max(HEAD[1], t), min(FH, b)
            hit = False
            for y in range(t, b):
                # safety: a row with bright content (white text) or a long grey run (a bubble or card ground) is never
                # blacked out, so the mask can only ever remove the dim disclosure line on the black ground
                lum = fr[y].max(axis=1)
                if lum.max() > 200: continue  # the disclosure's glyphs peak near 155; white text is 255
                grey = (lum >= 14) & (lum <= 60)
                run = best = 0
                for v in grey:
                    run = run + 1 if v else 0
                    best = max(best, run)
                if best > 120: continue
                fr[y] = 0; hit = True
            masked += hit
        top = int(tops[n])
        out = np.zeros((OUT_H, FW, 3), np.uint8)
        # the header on a clean black plate: only the title, the status line and the menu key are taken from the take,
        # so nothing the app scrolls under its faded header (the foot of the Today pill or of the disclosure, in the
        # header's last rows) shows through; the quota chip is left out
        for (y0, y1, x0, x1) in HDR_KEEP:
            out[y0 - HEAD[0]:y1 - HEAD[0], x0:x1] = fr[y0:y1, x0:x1]
        lo, hi = top, min(top + hw, ZB)
        if hi > lo:
            out[HEAD[1] - HEAD[0]:HEAD[1] - HEAD[0] + (hi - lo)] = fr[lo:hi]
        if n in snap:
            y0, y1, x0, x1 = HDR_KEEP[1]
            out[y0 - HEAD[0]:y1 - HEAD[0], x0:x1] = snap[n]
        if REST is not None and n >= SWITCH:
            y0, y1, x0, x1 = HDR_KEEP[1]
            out[y0 - HEAD[0]:y1 - HEAD[0], x0:x1] = rest[y0:y1, x0:x1]
        # the window's top edge fades in over FADE rows, as the app fades lines under its header, so a line cut by
        # the window's edge reads as passing under the header, not as a sliced line
        out[HEAD[1] - HEAD[0]:HEAD[1] - HEAD[0] + FADE] = (out[HEAD[1] - HEAD[0]:HEAD[1] - HEAD[0] + FADE]
                                                           * RAMP[:, None, None]).astype(np.uint8)
        last = out.tobytes()
        if n == 0:
            for _ in range(LEAD): enc.stdin.write(last)  # the loop's cut lands on a beat of stillness
        enc.stdin.write(last); n += 1
    dec.stdout.close(); dec.wait()
    held = [last]
    if SETTLE:
        row = FW * 3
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
            for (a, b, x0, x1, gn) in words:
                gain = 1 + (gn - 1) * k / 6
                for y in range(a, b):
                    i0, i1 = y * row + x0 * 3, y * row + x1 * 3
                    fr[i0:i1] = bytes(min(255, int(v * gain)) for v in fr[i0:i1])
            held.append(bytes(fr))
        print(f'{ID}: settled {len(words)} fading words')
    if ACTS is not None:
        def textbands(g, y0, y1):  # bright text bands (rows with a pixel over 90) in rows y0..y1
            lit = (g[y0:y1, 30:690] > 90).any(axis=1)
            res, y = [], 0
            while y < len(lit):
                if lit[y]:
                    a = y
                    while y < len(lit) and lit[y]: y += 1
                    res.append((y0 + a, y0 + y))
                y += 1
            return res
        lastf = np.frombuffer(held[-1], np.uint8).reshape(OUT_H, FW, 3)
        lg = lastf.max(axis=2)
        tb = textbands(lg, HEAD[1] - HEAD[0], OUT_H)
        (l0, l1), (b0, _) = tb[-2], tb[-1]          # the line above the row, and the row's labels
        g1 = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(ACTS), '-i', RAW, '-frames:v', '1', '-vf',
                             f'scale={FW}:{FH}:flags=lanczos,format=gray', '-f', 'rawvideo', '-'],
                            capture_output=True, check=True).stdout
        sg = np.frombuffer(g1, np.uint8).reshape(FH, FW)
        stb = textbands(sg, HEAD[1], ZB)
        (s0, _), (t0, _) = stb[-2], stb[-1]
        delta = (t0 - s0) - (b0 - l0)               # how much further under that line the row sits once settled
        split = l1 + 2                              # rows from here down are the action row
        dim = np.nonzero((lg[split:, 30:690] > 25).any(axis=1))[0]
        foot = split + int(dim[-1]) + 1             # the row's last lit row (its borders)
        ink = (lg[:, 30:690] > 60).sum(axis=1).astype(np.float32)
        top0 = HEAD[1] - HEAD[0]
        best = None
        for m in range(ACT_M[0], ACT_M[1] + 1):
            extra = m - (OUT_H - foot)
            c = delta + extra
            cost = float(ink[top0 + c - 2:top0 + c + FADE + 2].sum()) + 0.01 * abs(m - 32)
            if best is None or cost < best[0]: best = (cost, m, extra, c)
        _, m, extra, c = best
        glide = []
        for k in range(1, EASE + 1):
            e = 0.5 - 0.5 * np.cos(np.pi * k / EASE)
            dc, db = int(round(c * e)), int(round(extra * e))
            out = np.zeros_like(lastf)
            out[:top0] = lastf[:top0]                # the header plate stays
            out[top0:split - dc] = lastf[top0 + dc:split]
            out[split - db:OUT_H - db] = np.maximum(out[split - db:OUT_H - db], lastf[split:OUT_H])
            out[top0:top0 + FADE] = (out[top0:top0 + FADE] * RAMP[:, None, None]).astype(np.uint8)
            glide.append(out.tobytes())
        held = glide
        print(f'{ID}: action row settles {delta} px further under the line above it, the thread rises {c} px, '
              f'the row rests {m} px over the foot')
    for i in range(max(0, round(HOLD * 30) - EASE)):
        enc.stdin.write(held[min(i, len(held) - 1)])
    enc.stdin.close(); enc.wait()
    print(f'{ID}: {n} frames + {max(0, round(HOLD * 30) - EASE)} hold, {FW} x {OUT_H}, window top {tops[0]} -> {tops[-1]}, '
          f'disclosure masked on {masked} frames (first sighting at frame {first})')
    subprocess.run([os.path.join(ROOT, 'scripts', 'video', 'pack.sh'), ID, master, '18'], check=True)
