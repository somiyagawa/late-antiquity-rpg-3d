# Noto Sans Egyptian Hieroglyphs

- Copyright 2022 The Noto Project Authors (https://github.com/notofonts/egyptian-hieroglyphs)
- License: SIL Open Font License, Version 1.1 (`OFL.txt` in this folder)
- Obtained from the npm package `@fontsource/noto-sans-egyptian-hieroglyphs` 5.3.0

The game does not ship the font. `tools/hiero/gen.py` extracts the outlines of about 150 signs, scales them to
500 units per quadrat, and splits each into a filled silhouette and its inner drawing; the result is
`MH_HIERO_GLYPHS` inside `mihr3d-engine.js` (`tools/patches/relief-painter-v2.js`). These outlines are a
modified version of the font software and remain under the SIL Open Font License; they are not sold by themselves
and do not use the reserved font name.
