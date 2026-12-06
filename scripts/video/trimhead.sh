#!/usr/bin/env bash
# Drop the first N frames of an encoded clip (a loop that opened on an in-between state), then re-encode to budget.
# usage: scripts/video/trimhead.sh <ID> <frames>
set -euo pipefail
ID="$1"; K="$2"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
cp "$ROOT/public/v4/video/$ID.mp4" "$TMP/src.mp4"
ffmpeg -v error -y -i "$TMP/src.mp4" -vf "trim=start_frame=${K},setpts=PTS-STARTPTS,format=yuv420p" -c:v libx264 -crf 8 -preset veryfast -an "$TMP/m.mp4"
"$(dirname "$0")/pack.sh" "$ID" "$TMP/m.mp4" 18
