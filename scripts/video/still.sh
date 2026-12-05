#!/usr/bin/env bash
# Cut one still from a raw capture for the stacks (the Runners section's fanned cards), with the same status-bar
# desaturation encode.sh uses (the charging battery is green; no green on the site).
# usage: scripts/video/still.sh <name> <raw-input> <seconds>  ->  public/v4/still/<name>-360.webp
set -euo pipefail
NAME="$1"; IN="$2"; AT="$3"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; OUT="$ROOT/public/v4/still"; mkdir -p "$OUT"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
ffmpeg -v error -y -ss "$AT" -i "$IN" -frames:v 1 \
  -filter_complex "split[m][t];[t]crop=iw:ih*150/1566:0:0,hue=s=0[g];[m][g]overlay=0:0,scale=720:1566:flags=lanczos" "$TMP/p.png"
cwebp -quiet -q 80 -resize 360 0 "$TMP/p.png" -o "$OUT/$NAME-360.webp"
echo "$NAME: $(stat -f %z "$OUT/$NAME-360.webp") B"
