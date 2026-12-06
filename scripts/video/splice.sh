#!/usr/bin/env bash
# Cut one clip from several raw segments joined by hard cuts, at 30 fps, with a held last frame (no dissolve).
# usage: scripts/video/splice.sh <ID> <raw-input> "<ss>-<to> <ss>-<to> ..." [extra-filter]
#   Each segment is <ss>-<to> in raw seconds, or <other-raw>@<ss>-<to> to take it from another take of the same screen; raw captures are variable frame rate, so still spans hold naturally.
#   DESAT_Y: rows from the top that are desaturated (status bar battery; default 150 raw px).
#   CTA_Y0/CTA_Y1/CTA_S: optional raw row band whose saturation is lowered to CTA_S (the in-app orange button).
#   HOLD: seconds the last frame holds before the loop cuts back (default 0.6).
set -euo pipefail
ID="$1"; IN="$2"; SEGS="$3"; EXTRA="${4:-}"
DESAT_Y="${DESAT_Y:-150}"; HOLD="${HOLD:-0.6}"; W=720; H=1566
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
i=0; LIST=""
for S in $SEGS; do
  SRC="$IN"; case "$S" in *@*) SRC="${S%@*}"; S="${S#*@}";; esac
  SS="${S%-*}"; TO="${S#*-}"
  ffmpeg -v error -y -i "$SRC" -vf "fps=30,trim=start=${SS}:end=${TO},setpts=PTS-STARTPTS,format=yuv420p" -c:v libx264 -crf 6 -preset veryfast -an "$TMP/s$i.mp4"
  LIST="$LIST[$i:v]"; i=$((i+1))
done
INS=""; for j in $(seq 0 $((i-1))); do INS="$INS -i $TMP/s$j.mp4"; done
F="${LIST}concat=n=$i:v=1:a=0,split[m][t];[t]crop=iw:${DESAT_Y}:0:0,hue=s=0[g];[m][g]overlay=0:0"
if [ -n "${CTA_Y0:-}" ]; then
  F="$F,split[m2][c];[c]crop=iw:$((CTA_Y1-CTA_Y0)):0:${CTA_Y0},hue=s=${CTA_S:-0.45}[cg];[m2][cg]overlay=0:${CTA_Y0}"
fi
[ -n "$EXTRA" ] && F="$F,$EXTRA"
F="$F,scale=${W}:${H}:flags=lanczos,tpad=stop_mode=clone:stop_duration=${HOLD},format=yuv420p"
ffmpeg -v error -y $INS -filter_complex "$F" -c:v libx264 -crf 8 -preset veryfast -an "$TMP/m.mp4"
"$(dirname "$0")/pack.sh" "$ID" "$TMP/m.mp4" 20
"$(dirname "$0")/poster.sh" "$ID" "${POSTER_AT:-0.05}"
