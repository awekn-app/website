#!/usr/bin/env bash
# Re-cut a clip's posters from its encoded mp4 at a chosen second, for clips whose first frame is an empty or
# in-between state (an empty chat before the question, a menu before the sheet). usage: poster.sh <ID> <seconds> [open]
# open: writes <ID>-open.webp (+ -360) instead, the opening poster a sequence's first clip shows (ScreenVideo).
set -euo pipefail
ID="$1"; AT="$2"; OUT="$ID"; [ "${3:-}" = "open" ] && OUT="$ID-open"; BUDGET=55000; [ "$ID" = "V01" ] && BUDGET=45000; ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
ffmpeg -v error -y -ss "$AT" -i "$ROOT/public/v4/video/$ID.mp4" -frames:v 1 "$TMP/p.png"
Q=80; cwebp -quiet -q $Q "$TMP/p.png" -o "$ROOT/public/v4/poster/$OUT.webp"
while [ "$(stat -f %z "$ROOT/public/v4/poster/$OUT.webp")" -gt $BUDGET ] && [ $Q -ge 20 ]; do Q=$((Q-6)); cwebp -quiet -q $Q "$TMP/p.png" -o "$ROOT/public/v4/poster/$OUT.webp"; done
cwebp -quiet -q 80 -resize 360 0 "$TMP/p.png" -o "$ROOT/public/v4/poster/$OUT-360.webp"
echo "$OUT poster at $AT s: $(stat -f %z "$ROOT/public/v4/poster/$OUT.webp") B"
