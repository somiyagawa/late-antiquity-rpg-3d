#!/bin/sh
# Optimize Sketchfab downloads for the browser game.
#   assets-src/sketchfab/<name>.glb  (or <name>/scene.gltf)  ->  assets-src/models/<name>.glb
# Usage: sh tools/models/optimize_models.sh [name ...]      (default: every file in assets-src/sketchfab)
# Needs network the first time (npx downloads @gltf-transform/cli).
# The game's loader reads plain GLB (no Draco / meshopt / GPU instancing), WebP or JPEG/PNG textures.
set -eu
ROOT=$(cd "$(dirname "$0")/../.." && pwd)
SRC="$ROOT/assets-src/sketchfab"; OUT="$ROOT/assets-src/models"; mkdir -p "$OUT"
GT="npx -y @gltf-transform/cli@4"
RATIO=${RATIO:-}            # override simplify ratio, e.g. RATIO=0.05
TEX=${TEX:-2048}
names="$*"
[ -n "$names" ] || names=$(ls "$SRC" | sed -e 's/\.glb$//' -e 's/\.gltf$//' | sort -u)
for n in $names; do
  if [ -f "$SRC/$n.glb" ]; then in="$SRC/$n.glb"; elif [ -f "$SRC/$n/scene.gltf" ]; then in="$SRC/$n/scene.gltf"; else echo "skip $n"; continue; fi
  tris=$($GT inspect "$in" --format csv 2>/dev/null | awk -F, 'NR>1 && $0 ~ /TRIANGLES/ {s+=$5} END {print s+0}')
  target=${TARGET:-120000}
  r=$RATIO; [ -n "$r" ] || r=$(awk -v t="$tris" -v g="$target" 'BEGIN { if (t<=g || t==0) print 1; else printf "%.4f", g/t }')
  echo "== $n: $tris triangles -> ratio $r"
  $GT optimize "$in" "$OUT/$n.glb" --compress false --instance false --palette false \
     --simplify true --simplify-ratio "$r" --simplify-error 0.002 \
     --texture-compress webp --texture-size "$TEX"
  ls -la "$OUT/$n.glb"
done
