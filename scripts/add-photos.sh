#!/bin/sh
# Copies photos into the site, ready to publish (macOS, uses sips):
# - the longest side shrinks to 1600 px at JPEG quality 72, unless that makes the file bigger;
# - the file name becomes plain ASCII (ä -> ae, ß -> ss, ...): macOS stores umlauts differently,
#   so such names break between machines. Reference the printed target name in the code.
#
# Usage: scripts/add-photos.sh <target dir under public/assets/images> <photo>...
#   e.g. scripts/add-photos.sh public/assets/images/stage4 files_for_claude/new/*.jpg
set -eu
[ $# -ge 2 ] || { sed -n '2,8p' "$0" | cut -c3-; exit 2; }
target=$1; shift
mkdir -p "$target"
for src in "$@"; do
  name=$(basename "$src" | iconv -f UTF-8-MAC -t UTF-8 \
    | sed 's/ä/ae/g; s/ö/oe/g; s/ü/ue/g; s/Ä/Ae/g; s/Ö/Oe/g; s/Ü/Ue/g; s/ß/ss/g' \
    | iconv -f UTF-8 -t ASCII//TRANSLIT)
  out="$target/$name"
  sips -Z 1600 -s formatOptions 72 "$src" --out "$out" >/dev/null
  if [ "$(stat -f %z "$out")" -gt "$(stat -f %z "$src")" ]; then cp "$src" "$out"; fi
  echo "$out ($(( $(stat -f %z "$out") / 1024 )) KB)"
done
