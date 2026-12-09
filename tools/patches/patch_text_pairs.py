"""Replace exact passages in the game, module by module.
usage: python3 patch_text_pairs.py IN OUT PAIRS.txt [PAIRS.txt ...]
IN is mihr-rpg-3d.html or one module (e.g. monument-sites.js). Works on bytes.

A pairs file is a list of sections:
  @@ monument-sites.js
  old text
  ----
  new text
  ====
  (next pair; a pair belongs to the module named by the last @@ line)
When IN is the single HTML, each pair is applied inside its module's <script data-offline-module="..."> block;
when IN is a module file, only the pairs of that module (by file name) are applied.
Each old text must occur exactly once in its module, unless the pair was applied before (the new text is there and
the old one is not, or, when the new text contains the old one, the new text is there once): running it again changes
nothing. Otherwise nothing is written.
"""
import os, sys, re
src, dst, *pair_files = sys.argv[1:]
d = open(src, 'rb').read()
pairs = []                                   # (module, old, new)
for pf in pair_files:
    module = None
    for chunk in open(pf, encoding='utf-8').read().split('\n====\n'):
        lines = chunk.split('\n')
        while lines and lines[0].startswith('@@ '):
            module = lines.pop(0)[3:].strip()
        body = '\n'.join(lines).strip('\n')
        if not body: continue
        if '\n----\n' not in body: raise SystemExit('pair without ----: %r' % body[:60])
        old, new = body.split('\n----\n')
        if module is None: raise SystemExit('pair before any @@ module line')
        pairs.append((module, old.encode(), new.encode()))
single = b'<script data-offline-module="' in d
def apply(block, old, new, where):
    done = block.count(new) == 1 if old in new else (block.count(new) >= 1 and block.count(old) == 0)
    if done: return block                    # applied before
    n = block.count(old)
    if n != 1: raise SystemExit('%s: marker found %d times: %r' % (where, n, old[:70]))
    return block.replace(old, new)
if single:
    for module, old, new in pairs:
        tag = b'<script data-offline-module="%s">' % module.encode()
        if d.count(tag) != 1: raise SystemExit('module not found once: ' + module)
        a = d.index(tag) + len(tag); b = d.index(b'</script>', a)
        d = d[:a] + apply(d[a:b], old, new, module) + d[b:]
else:
    name = os.path.basename(src)
    mine = [(m, o, n) for m, o, n in pairs if m == name]
    if not mine: raise SystemExit('no pairs for ' + name)
    for module, old, new in mine: d = apply(d, old, new, module)
open(dst, 'wb').write(d)
print('ok', dst, len(d))
