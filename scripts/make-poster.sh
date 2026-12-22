#!/usr/bin/env bash
# Makes the web picture of an event poster (used as `flyer_image` in events.json).
# Run: bash scripts/make-poster.sh <poster.pdf|jpg|png|webp> <event-id>
# Writes events/flyers/<event-id>-poster.jpg: page 1 only, at most 1600 px on the long side.
set -euo pipefail

if [ $# -ne 2 ]; then echo "Use: bash scripts/make-poster.sh <file> <event-id>" >&2; exit 1; fi
src=$1 id=$2
[ -f "$src" ] || { echo "File not found: $src" >&2; exit 1; }
[[ $id =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}-[a-z0-9-]+$ ]] || { echo "Event id must look like 2027-02-10-airway-day" >&2; exit 1; }
for tool in convert pdftoppm; do
  command -v "$tool" >/dev/null || { echo "Missing tool: $tool (apt-get install imagemagick poppler-utils)" >&2; exit 1; }
done

root=$(cd "$(dirname "$0")/.." && pwd)
out="$root/events/flyers/$id-poster.jpg"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

case "$(file -b --mime-type "$src")" in
  application/pdf) pdftoppm -f 1 -singlefile -scale-to 1600 -png "$src" "$tmp/page"; pic="$tmp/page.png" ;;
  image/jpeg) pic="jpeg:$src" ;;
  image/png) pic="png:$src" ;;
  image/webp) pic="webp:$src" ;;
  *) echo "Not a PDF, JPG, PNG or WEBP: $src" >&2; exit 1 ;;
esac

convert "$pic[0]" -auto-orient -background white -flatten -resize '1600x1600>' -strip -quality 82 "$out"
echo "Saved flyers/$id-poster.jpg"
