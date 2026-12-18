#!/usr/bin/env bash
# Look at a promo before spending minutes on a full render: render a few moments in both
# formats and tile them into two contact sheets (portrait with the Shorts safe box).
#
#   check.sh RECIPE_DIR [OUT_DIR] [TIMES]
#
# Uses the narration.js already in the recipe (run prepare.py or build.sh first).
# OUT_DIR defaults to a temp folder; TIMES to a spread over the 30 s.
set -euo pipefail
SKILL="${KIT_VIDEO_SKILL:-$HOME/.claude/skills/video-of-kit-generator}"
CONDA="${CONDA_BASE:-/usr/local/Caskroom/miniforge/base}"
PY="${RENDER_BIN:-$CONDA/envs/mkdocs/bin}/python3"
RECIPE="$(cd "${1:?usage: check.sh RECIPE_DIR [OUT_DIR] [TIMES]}" && pwd)"
OUT="${2:-$(mktemp -d "${TMPDIR:-/tmp}/promo-check.XXXXXX")}"
TIMES="${3:-1.2,3.5,6.5,9.5,13,17,21,25,28.5}"
for F in portrait landscape; do
  "$PY" -I "$SKILL/scripts/render_frames.py" "$RECIPE/animation.html" --out "$OUT/$F" --format "$F" --scale 1 --times "$TIMES"
done
"$SKILL/scripts/contact_sheet.sh" "$OUT/portrait" "$OUT/portrait.png" 5 --safe
"$SKILL/scripts/contact_sheet.sh" "$OUT/landscape" "$OUT/landscape.png" 3
echo "sheets: $OUT/portrait.png $OUT/landscape.png"
