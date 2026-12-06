#!/bin/sh
# Rebuilds tools/patches/relief-painter-v2.js from the sources in this folder.
#   npm install @fontsource/noto-sans-egyptian-hieroglyphs   (once, anywhere; pass the .woff to gen.py if it is elsewhere)
#   pip install fonttools
#   sh tools/hiero/build.sh [path/to/font.woff]
set -e
cd "$(dirname "$0")"
python3 gen.py "$@"
{
  printf '%s\n' "// Carved wall decoration for temple faces that have no site photograph." \
    "// Each scene is drawn on a canvas in the conventions of Egyptian relief: registers, figures on the squared" \
    "// grid of the canon, columns of hieroglyphs that can be read. Sunk relief (outer walls, pylons) casts its" \
    "// shadow inside the cut; raised relief (inner walls) outside it. The pictures follow the documented subject" \
    "// of each wall and carry the names of the kings who decorated it; the individual scenes are typical ones," \
    "// not copies of particular blocks."
  cat hiero-data.js hiero.js figures.js scenes.js
} > ../patches/relief-painter-v2.js
node --check ../patches/relief-painter-v2.js
wc -c ../patches/relief-painter-v2.js
