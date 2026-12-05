#!/usr/bin/env bash
# Rotate an encoded loop so it starts at a chosen second (its best frame), and optionally paint out a box.
# For the Zeno clips: their raw first frame is an empty chat, so a hero showed a black screen until the reply
# streamed in. The loop already crossfades its tail into its head, so cutting at <at> and putting the head after
# the tail keeps the seam clean. The quota chip in Zeno's header ("48 left") is painted out with the header's own
# black, because a page selling Zeno should not show a quota.
# The rotated loop also opens on a hold of that best frame (HOLD seconds, default 3), so a hero shows the full reply
# long enough to read before the chat clears and builds again; the hold is the frame itself, so the seam stays clean.
# usage: scripts/video/rotate.sh <ID> <at-seconds> [drawbox x:y:w:h] [hold-seconds]
set -euo pipefail
ID="$1"; AT="$2"; BOX="${3:-}"; HOLD="${4:-3}"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
OUTV="$ROOT/public/v4/video"; OUTP="$ROOT/public/v4/poster"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
SRC="$TMP/src.mp4"; cp "$OUTV/$ID.mp4" "$SRC"
MASK=""; if [ -n "$BOX" ]; then IFS=: read -r BX BY BW BH <<<"$BOX"; MASK=",drawbox=x=$BX:y=$BY:w=$BW:h=$BH:color=black:t=fill"; fi
ffmpeg -v error -y -i "$SRC" -filter_complex \
  "[0:v]split[a][b];[a]trim=start=${AT},setpts=PTS-STARTPTS,tpad=start_mode=clone:start_duration=${HOLD}[t];[b]trim=end=${AT},setpts=PTS-STARTPTS[h];[t][h]concat=n=2:v=1[c];[c]format=yuv420p${MASK}[v]" \
  -map "[v]" -c:v libx264 -crf 10 -preset veryfast -an "$TMP/loop.mp4"
BUDGET=1500000
for CRF in 20 22 24 26 28 30 32 34 36; do
  ffmpeg -v error -y -i "$TMP/loop.mp4" -c:v libx264 -profile:v high -pix_fmt yuv420p -preset slow -crf $CRF -movflags +faststart -an "$OUTV/$ID.mp4"
  S=$(stat -f %z "$OUTV/$ID.mp4"); [ "$S" -lt "$BUDGET" ] && break
done
for CRF in 30 33 36 40 44 48; do
  ffmpeg -v error -y -i "$TMP/loop.mp4" -c:v libvpx-vp9 -b:v 0 -crf $CRF -row-mt 1 -deadline good -an "$OUTV/$ID.webm"
  S=$(stat -f %z "$OUTV/$ID.webm"); [ "$S" -lt "$BUDGET" ] && break
done
"$(dirname "$0")/poster.sh" "$ID" 0.05
printf '%s rotated at %s: mp4=%s webm=%s\n' "$ID" "$AT" "$(stat -f %z "$OUTV/$ID.mp4")" "$(stat -f %z "$OUTV/$ID.webm")"
