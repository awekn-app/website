#!/usr/bin/env bash
# Final encode of a near-lossless loop master into the site's mp4 + webm, raising CRF until under budget.
# usage: scripts/video/pack.sh <ID> <master.mp4> [mp4-start-crf]
# Loops are hard cuts: no dissolve is ever baked in (a dissolve double-exposes when head and tail differ).
set -euo pipefail
ID="$1"; M="$2"; C0="${3:-20}"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; OUTV="$ROOT/public/v4/video"
BUDGET=1500000; [ "$ID" = "V01" ] && BUDGET=1000000
for CRF in $(seq "$C0" 2 36); do
  ffmpeg -v error -y -i "$M" -c:v libx264 -profile:v high -pix_fmt yuv420p -preset slow -crf $CRF -movflags +faststart -an "$OUTV/$ID.mp4"
  [ "$(stat -f %z "$OUTV/$ID.mp4")" -lt "$BUDGET" ] && break
done
for CRF in 30 33 36 40 44 48; do
  ffmpeg -v error -y -i "$M" -c:v libvpx-vp9 -b:v 0 -crf $CRF -row-mt 1 -deadline good -an "$OUTV/$ID.webm"
  [ "$(stat -f %z "$OUTV/$ID.webm")" -lt "$BUDGET" ] && break
done
printf '%s mp4=%s webm=%s\n' "$ID" "$(stat -f %z "$OUTV/$ID.mp4")" "$(stat -f %z "$OUTV/$ID.webm")"
