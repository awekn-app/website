#!/usr/bin/env bash
# Encode a square close-up of part of a raw capture (a detail tray: the rows a line talks about, at reading size).
# usage: scripts/video/closeup.sh <ID> <raw-input> <start> <end> <crop-y> [crop-size] [out-size]
#   The crop is the full raw width (1206) and <crop-size> tall from <crop-y>, so no status bar is in shot.
# Output: public/v4/video/<ID>.mp4 + .webm, posters via poster.sh at 0.05 s. Same 300 ms loop seam as encode.sh.
set -euo pipefail
ID="$1"; IN="$2"; SS="$3"; TO="$4"; CY="$5"; CS="${6:-1206}"; OS="${7:-960}"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; OUTV="$ROOT/public/v4/video"
DUR=$(python3 -c "print(round($TO-$SS,3))"); XF=0.3; BODY=$(python3 -c "print(round($DUR-$XF,3))")
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
ffmpeg -v error -y -ss "$SS" -to "$TO" -i "$IN" -vf "crop=iw:${CS}:0:${CY},scale=${OS}:${OS}:flags=lanczos,fps=30,format=yuv420p" -c:v libx264 -crf 10 -preset veryfast -an "$TMP/cut.mp4"
ffmpeg -v error -y -i "$TMP/cut.mp4" -filter_complex \
  "[0:v]split[a][b];[a]trim=0:${XF},setpts=PTS-STARTPTS[head];[b]trim=${XF}:${DUR},setpts=PTS-STARTPTS[rest];[rest][head]xfade=transition=fade:duration=${XF}:offset=$(python3 -c "print(round($BODY-$XF,3))"),format=yuv420p[v]" \
  -map "[v]" -c:v libx264 -crf 10 -preset veryfast -an "$TMP/loop.mp4"
for CRF in 20 22 24 26 28 30 32; do
  ffmpeg -v error -y -i "$TMP/loop.mp4" -c:v libx264 -profile:v high -pix_fmt yuv420p -preset slow -crf $CRF -movflags +faststart -an "$OUTV/$ID.mp4"
  [ "$(stat -f %z "$OUTV/$ID.mp4")" -lt 1500000 ] && break
done
for CRF in 30 33 36 40 44; do
  ffmpeg -v error -y -i "$TMP/loop.mp4" -c:v libvpx-vp9 -b:v 0 -crf $CRF -row-mt 1 -deadline good -an "$OUTV/$ID.webm"
  [ "$(stat -f %z "$OUTV/$ID.webm")" -lt 1500000 ] && break
done
"$(dirname "$0")/poster.sh" "$ID" 0.05
printf '%s close-up: mp4=%s webm=%s\n' "$ID" "$(stat -f %z "$OUTV/$ID.mp4")" "$(stat -f %z "$OUTV/$ID.webm")"
