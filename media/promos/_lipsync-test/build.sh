#!/usr/bin/env bash
# Build a 9.5 s close-up of Volt's moving mouth: ~/Movies/volt-lipsync-test/volt-lipsync-closeup.mp4
# The sound is taken from the finished promo, so build that first (../_shared/build.sh).
# No video is ever written into this repo.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
SECS="${SECS:-9.5}"
SKILL="${KIT_VIDEO_SKILL:-$HOME/.claude/skills/video-of-kit-generator}"
PY="${RENDER_PYTHON:-/usr/local/Caskroom/miniforge/base/envs/mkdocs/bin/python3}"
MOVIES="${VIDEO_OUT_ROOT:-$HOME/Movies}"
PROMO="$MOVIES/beginning-electronics-promo-30s/beginning-electronics-promo-30s-landscape.mp4"
OUT="$MOVIES/volt-lipsync-test/volt-lipsync-closeup.mp4"
[ -f "$PROMO" ] || { echo "missing $PROMO: build the promo first"; exit 1; }
WORK="$(mktemp -d "${TMPDIR:-/tmp}/lipsync.XXXXXX")"
trap 'rm -rf "$WORK"' EXIT
mkdir -p "$(dirname "$OUT")"

"$PY" "$SKILL/scripts/render_frames.py" closeup.html --out "$WORK/f" --secs "$SECS" --workers 5 | tail -1
ffmpeg -nostdin -y -loglevel error -framerate 30 -i "$WORK/f/f_%04d.png" -t "$SECS" -i "$PROMO" \
  -map 0:v -map 1:a -af "afade=t=out:st=$(echo "$SECS - 0.3" | bc):d=0.3" -c:v libx264 -preset slow -crf 16 \
  -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$WORK/closeup.mp4"
mv "$WORK/closeup.mp4" "$OUT"
echo "$OUT"
"$SKILL/scripts/check_no_media_in_repo.sh" "$PWD"
