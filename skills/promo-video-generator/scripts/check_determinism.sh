#!/usr/bin/env bash
# Prove that a promo page draws from the clock it is given and nothing else: render one
# moment on its own, render it again after an earlier one, and compare the two pictures.
#
#   check_determinism.sh RECIPE_DIR [SECONDS]
set -euo pipefail
SKILL="${KIT_VIDEO_SKILL:-$HOME/.claude/skills/video-of-kit-generator}"
CONDA="${CONDA_BASE:-/usr/local/Caskroom/miniforge/base}"
PY="${RENDER_BIN:-$CONDA/envs/mkdocs/bin}/python3"
RECIPE="$(cd "${1:?usage: check_determinism.sh RECIPE_DIR [SECONDS]}" && pwd)"
T="${2:-12.4}"
NAME="$(LC_ALL=C printf 't_%05.2f.png' "$T")"
WORK="$(mktemp -d "${TMPDIR:-/tmp}/promo-det.XXXXXX")"
trap 'rm -rf "$WORK"' EXIT
BAD=0
for F in portrait landscape; do
  "$PY" -I "$SKILL/scripts/render_frames.py" "$RECIPE/animation.html" --out "$WORK/a-$F" --format "$F" --scale 1 --workers 1 --times "$T" >/dev/null
  "$PY" -I "$SKILL/scripts/render_frames.py" "$RECIPE/animation.html" --out "$WORK/b-$F" --format "$F" --scale 1 --workers 1 --times "0.33,$T" >/dev/null
  if cmp -s "$WORK/a-$F/$NAME" "$WORK/b-$F/$NAME"; then echo "$F: OK, frame at $T s matches"
  else echo "$F: DIFFERS at $T s: something on the page remembers or reads a real clock"; BAD=1; fi
done
exit $BAD
