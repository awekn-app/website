#!/usr/bin/env bash
# Repair a clip that was encoded with the old 300/400 ms head-onto-tail dissolve: drop the dissolve frames off the
# tail, hold the last clean frame, and let the loop hard-cut back to the first frame.
# usage: scripts/video/deblend.sh <ID> <tail-frames-to-drop> [hold-seconds]
set -euo pipefail
ID="$1"; K="$2"; HOLD="${3:-0.6}"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; SRC="$ROOT/public/v4/video/$ID.mp4"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
cp "$SRC" "$TMP/src.mp4"
N=$(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 "$TMP/src.mp4")
KEEP=$((N-K))
ffmpeg -v error -y -i "$TMP/src.mp4" -vf "trim=end_frame=${KEEP},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=${HOLD},format=yuv420p" \
  -c:v libx264 -crf 8 -preset veryfast -an "$TMP/m.mp4"
"$(dirname "$0")/pack.sh" "$ID" "$TMP/m.mp4" 18
