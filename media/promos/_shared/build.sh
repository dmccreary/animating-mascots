#!/usr/bin/env bash
# Build one book's 30-second promo, narrated by its mascot, in two formats:
# portrait (default: YouTube Shorts, TikTok, Reels) and landscape (YouTube, LinkedIn).
# The MP4s go to ~/Movies/{name}/, never into this repo.
#
#   build.sh RECIPE_DIR                     both formats, full quality, voice + music
#   build.sh RECIPE_DIR --format portrait   only the portrait video (1080x1920, 9:16)
#   build.sh RECIPE_DIR --format landscape  only the landscape video (1920x1080, 16:9)
#   build.sh RECIPE_DIR --preview           half-size 10 fps check of the whole pipeline
#   build.sh RECIPE_DIR --keep              keep the work folder (frames, voice, music)
#
# Steps: 1. the mascot's voice with Kokoro, and narration.js + video.json (prepare.py, `tts` env)
#        2. picture + music with the video-of-kit-generator skill (build_video.sh)
#        3. voice mixed over the music, the music ducking under the voice
# This is the microsims/media/promo-30s (Bounce) template, shared by every book.
set -euo pipefail
SHARED="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILL="${KIT_VIDEO_SKILL:-$HOME/.claude/skills/video-of-kit-generator}"
CONDA="${CONDA_BASE:-/usr/local/Caskroom/miniforge/base}"
TTS_PY="${TTS_PYTHON:-$CONDA/envs/tts/bin/python}"      # has kokoro
RENDER_BIN="${RENDER_BIN:-$CONDA/envs/mkdocs/bin}"        # python3 with playwright + numpy
MOVIES="${VIDEO_OUT_ROOT:-$HOME/Movies}"

RECIPE=""; FORMAT="all"; PREVIEW=0; KEEP=0; PASS=()
while [ $# -gt 0 ]; do
  case "$1" in
    --format) FORMAT="$2"; PASS+=(--format "$2"); shift ;;
    --preview) PREVIEW=1; PASS+=(--preview) ;;
    --keep) KEEP=1 ;;
    -h|--help) sed -n '2,16p' "$0"; exit 0 ;;
    *) RECIPE="$1" ;;
  esac
  shift
done
[ -n "$RECIPE" ] || { sed -n '2,16p' "$0"; exit 2; }
RECIPE="$(cd "$RECIPE" && pwd)"
BOOK="$(basename "$RECIPE")"

WORK="$(mktemp -d "${TMPDIR:-/tmp}/promo-$BOOK.XXXXXX")"
cleanup() { if [ "$KEEP" = 1 ]; then echo "kept    : $WORK"; else rm -rf "$WORK"; fi; }
trap cleanup EXIT

echo "== $BOOK 1. voice, narration.js and video.json"
"$TTS_PY" "$SHARED/prepare.py" "$RECIPE" "$WORK" 2> >(grep -v -i warn >&2)

if grep -Eq '"lipsync": *true' "$RECIPE/promo.json"; then   # the mouth: places and times (mouth.js)
  "$RENDER_BIN/python3" "$SHARED/make_mouth.py" "$RECIPE"
fi

NAME="$(python3 -I -c 'import json,sys;print(json.load(open(sys.argv[1]))["output"]["name"])' "$RECIPE/video.json")"
OUT_DIR="$MOVIES/$NAME"
mkdir -p "$OUT_DIR"

echo "== $BOOK 2. picture and music -> $OUT_DIR"
PATH="$RENDER_BIN:$PATH" VIDEO_OUT_DIR="$OUT_DIR" "$SKILL/scripts/build_video.sh" "$RECIPE" --work-dir "$WORK/video" ${PASS[@]+"${PASS[@]}"}

echo "== $BOOK 3. voice over music"
[ "$PREVIEW" = 1 ] && NAME="$NAME-preview"
for F in portrait landscape; do
  [ "$FORMAT" = all ] || [ "$FORMAT" = "$F" ] || continue
  SUF=""; [ "$F" = landscape ] && SUF="-landscape"
  SILENT="$OUT_DIR/$NAME$SUF-silent.mp4"; OUT="$OUT_DIR/$NAME$SUF.mp4"
  [ -f "$SILENT" ] || { echo "missing $SILENT"; exit 1; }
  ffmpeg -nostdin -y -loglevel error -i "$SILENT" -i "$WORK/video/soundtrack.wav" -i "$WORK/narration.wav" \
    -filter_complex "[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.25[m];\
[2:a]aresample=48000,aformat=channel_layouts=stereo,asplit=2[v][sc];\
[m][sc]sidechaincompress=threshold=0.03:ratio=4:attack=15:release=400[md];\
[md][v]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$WORK/$F.mp4"
  mv "$WORK/$F.mp4" "$OUT"
  rm -f "$SILENT"   # the picture-only video was only an input to the mix: no silent versions are kept
  LOUD="$(ffmpeg -nostdin -hide_banner -nostats -i "$OUT" -vn -af "ebur128=peak=true:framelog=quiet" -f null - 2>&1 | sed -n '/Summary/,$p')"
  echo "$F: $OUT  ($(du -h "$OUT" | cut -f1)), $(echo "$LOUD" | awk '/I:/ {print $2" LUFS"; exit}'), true peak $(echo "$LOUD" | awk '/Peak:/ {print $2" dBFS"; exit}')"
done
"$SKILL/scripts/check_no_media_in_repo.sh" "$RECIPE"
