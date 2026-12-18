#!/usr/bin/env bash
# Build the 30-second promos for the ten most-visited books (site analytics, GA4 page views,
# 90 days to 2026-12-01), each into its own folder in ~/Movies: ~/Movies/{book}-promo-30s/.
#
#   build-all.sh                    all ten, full quality, both formats
#   build-all.sh ecology biology    only these books
#   build-all.sh --preview          any build.sh option is passed on to every book
#
# Nine recipes live here (media/promos/{book}/). The tenth, microsims, is the original
# Bounce template and keeps its own recipe in the microsims repo (media/promo-30s/).
set -uo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WS="$(cd "$HERE/../../.." && pwd)"
RANKED=(ecology beginning-electronics intro-to-physics-course learning-python circuits
        search-microsims biology learning-micropython ibook-skills microsims)
BOOKS=(); OPTS=()
for a in "$@"; do case "$a" in --*) OPTS+=("$a") ;; *) BOOKS+=("$a") ;; esac; done
[ ${#BOOKS[@]} -gt 0 ] || BOOKS=("${RANKED[@]}")

FAILED=()
for b in "${BOOKS[@]}"; do
  echo; echo "################ $b"
  if [ "$b" = microsims ]; then
    VIDEO_OUT_DIR="$HOME/Movies/microsims-promo-30s" "$WS/microsims/media/promo-30s/build.sh" ${OPTS[@]+"${OPTS[@]}"} || FAILED+=("$b")
    rm -f "$HOME/Movies/microsims-promo-30s/"*-silent.mp4   # no silent versions are kept
  else
    "$HERE/_shared/build.sh" "$HERE/$b" ${OPTS[@]+"${OPTS[@]}"} || FAILED+=("$b")
  fi
done
echo
[ ${#FAILED[@]} -eq 0 ] && echo "== all built" || { echo "== FAILED: ${FAILED[*]}"; exit 1; }
