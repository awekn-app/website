#!/usr/bin/env bash
# Encode one app clip for the v4 site.
# usage: scripts/video/encode.sh <ID> <input> <start-seconds> <end-seconds> [crop-filter]
#   crop-filter is an optional ffmpeg filter applied before scaling (e.g. "crop=1206:2622:0:0").
# Output: public/v4/video/<ID>.mp4 + .webm, public/v4/poster/<ID>.webp + <ID>-360.webp
# Loops: a 300 ms crossfade of the tail onto the head so the loop seams cleanly.
set -euo pipefail
ID="$1"; IN="$2"; SS="$3"; TO="$4"; PRE="${5:-}"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
OUTV="$ROOT/public/v4/video"; OUTP="$ROOT/public/v4/poster"
mkdir -p "$OUTV" "$OUTP"
W=720; H=1566
[ "$ID" = "V24" ] && { W=1280; H=800; }
DUR=$(python3 -c "print(round($TO-$SS,3))")
XF=0.3
BODY=$(python3 -c "print(round($DUR-$XF,3))")
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
PREF=""; [ -n "$PRE" ] && PREF="$PRE,"
# 1) trim + scale to a lossless-ish intermediate
# The iOS status bar battery glyph is green while charging: the top strip is desaturated (no green, house law).
SB=150; [ "$ID" = "V24" ] && SB=0
if [ "$SB" -gt 0 ]; then
  VF="${PREF}split[m][t];[t]crop=iw:${SB}:0:0,hue=s=0[g];[m][g]overlay=0:0,scale=${W}:${H}:flags=lanczos,fps=30,format=yuv420p"
else
  VF="${PREF}scale=${W}:${H}:flags=lanczos,fps=30,format=yuv420p"
fi
ffmpeg -v error -y -ss "$SS" -to "$TO" -i "$IN" \
  -filter_complex "$VF" -c:v libx264 -crf 10 -preset veryfast -an "$TMP/cut.mp4"
# 2) loop seam: the head's first 300 ms is blended under the tail's last 300 ms
ffmpeg -v error -y -i "$TMP/cut.mp4" -filter_complex \
  "[0:v]split[a][b];[a]trim=0:${XF},setpts=PTS-STARTPTS[head];[b]trim=${XF}:${DUR},setpts=PTS-STARTPTS[rest];[rest][head]xfade=transition=fade:duration=${XF}:offset=$(python3 -c "print(round($BODY-$XF,3))"),format=yuv420p[v]" \
  -map "[v]" -c:v libx264 -crf 10 -preset veryfast -an "$TMP/loop.mp4"
# 3) H.264, raise CRF until under budget
BUDGET=1500000; [ "$ID" = "V01" ] && BUDGET=1000000
for CRF in 20 22 24 26 28 30 32 34 36; do
  ffmpeg -v error -y -i "$TMP/loop.mp4" -c:v libx264 -profile:v high -pix_fmt yuv420p -preset slow -crf $CRF -movflags +faststart -an "$OUTV/$ID.mp4"
  S=$(stat -f %z "$OUTV/$ID.mp4"); [ "$S" -lt "$BUDGET" ] && break
done
for CRF in 30 33 36 40 44 48; do
  ffmpeg -v error -y -i "$TMP/loop.mp4" -c:v libvpx-vp9 -b:v 0 -crf $CRF -row-mt 1 -deadline good -an "$OUTV/$ID.webm"
  S=$(stat -f %z "$OUTV/$ID.webm"); [ "$S" -lt "$BUDGET" ] && break
done
# 4) posters at 0.05 s
ffmpeg -v error -y -ss 0.05 -i "$TMP/loop.mp4" -frames:v 1 "$TMP/p.png"
cwebp -quiet -q 80 "$TMP/p.png" -o "$OUTP/$ID.webp"
PS=$(stat -f %z "$OUTP/$ID.webp"); Q=74
while [ "$PS" -gt 45000 ] && [ $Q -ge 40 ]; do cwebp -quiet -q $Q "$TMP/p.png" -o "$OUTP/$ID.webp"; PS=$(stat -f %z "$OUTP/$ID.webp"); Q=$((Q-6)); done
cwebp -quiet -q 80 -resize 360 0 "$TMP/p.png" -o "$OUTP/$ID-360.webp"
printf '%s mp4=%s webm=%s poster=%s dur=%s\n' "$ID" "$(stat -f %z "$OUTV/$ID.mp4")" "$(stat -f %z "$OUTV/$ID.webm")" "$PS" "$BODY"
