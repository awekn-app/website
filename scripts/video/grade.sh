#!/usr/bin/env bash
# Grade a clip to the site's monochrome law in place: the app's orange (a step bar, a capsule, a Take key, the tab
# bar's active icon) goes to its own luminance as grey, so the only heat on a page is the primary key. The app's
# screens are otherwise black, grey and white, so a full desaturation changes nothing else.
# usage: scripts/video/grade.sh <ID> [poster-seconds=0.05]
set -euo pipefail
ID="$1"; AT="${2:-0.05}"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
ffmpeg -v error -y -i "$ROOT/public/v4/video/$ID.mp4" -vf "hue=s=0,format=yuv420p" -c:v libx264 -crf 8 -preset veryfast -an "$TMP/m.mp4"
"$ROOT/scripts/video/pack.sh" "$ID" "$TMP/m.mp4" 18
"$ROOT/scripts/video/poster.sh" "$ID" "$AT"
