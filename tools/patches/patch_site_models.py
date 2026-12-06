#!/usr/bin/env python3
"""Add glTF site-model support to the 3D engine (mihr3d-engine.js) inside mihr-rpg-3d.html.

    python3 tools/patches/patch_site_models.py in.html out.html

- Inserts tools/patches/site-models-engine.js (GLB parser, Oc wrapper, mountSiteModels) before
  `window.Mihr3D={`.
- Calls mountSiteModels(F,jt,h) when a zone's scene is built, next to the other mount* hooks.
Each anchor must match exactly once; re-running replaces the earlier insertion.
"""
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
START, END = '// ---- Site models (Sketchfab', '// ---- end site models ----\n'
ANCHOR_API = 'window.Mihr3D={appendPetraFacade,'
ANCHOR_HOOK = 'mountEdfuFalcons(F,jt,H),'
HOOK = 'mountEdfuFalcons(F,jt,H),mountSiteModels(F,jt,h),'


def main():
    src, out = map(Path, sys.argv[1:3])
    s = src.read_text(encoding='utf-8')
    code = (HERE / 'site-models-engine.js').read_text(encoding='utf-8').rstrip('\n') + '\n' + END
    if START in s:
        i = s.index(START)
        j = s.index(END, i) + len(END)
        s = s[:i] + s[j:]
    for anchor in (ANCHOR_API,):
        if s.count(anchor) != 1:
            sys.exit(f'anchor {anchor!r} matched {s.count(anchor)} times')
    s = s.replace(ANCHOR_API, code + ANCHOR_API, 1)
    if HOOK not in s:
        if s.count(ANCHOR_HOOK) != 1:
            sys.exit(f'anchor {ANCHOR_HOOK!r} matched {s.count(ANCHOR_HOOK)} times')
        s = s.replace(ANCHOR_HOOK, HOOK, 1)
    out.write_text(s, encoding='utf-8')
    print(f'site models engine patch -> {out}')


if __name__ == '__main__':
    main()
