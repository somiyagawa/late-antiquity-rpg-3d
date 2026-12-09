#!/usr/bin/env python3
"""Tidy the menus, the header and the field buttons (2026-12-09, the author: 「メニューとか設定とかが崩れてきているので、きれいにしてください」).

  python3 tools/patches/patch_ui_tidy.py IN.html OUT.html

1. tools/ui/ui-tidy.css goes in a <style id="mhUiTidy"> just before </body>, after every other style, so that it
   decides the parts that several earlier fixes had pulled different ways (replaced in place when run again).
2. i18n.js (ui-tidy-text.txt): on a narrow screen the header language switch shows only the language in use; a tap
   on it moves to the next language (elsewhere a tap on a language chooses it, as before).
Running it on its own output changes nothing.
"""
import os, subprocess, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__)); tools = os.path.dirname(here)
tmp = dst + '.pairs'
subprocess.run([sys.executable, os.path.join(here, 'patch_text_pairs.py'), src, tmp, os.path.join(here, 'ui-tidy-text.txt')], check=True)
d = open(tmp, 'rb').read(); os.remove(tmp)
css = open(os.path.join(tools, 'ui', 'ui-tidy.css'), 'rb').read()
block = b'<style id="mhUiTidy">\n' + css + b'</style>\n'
start = b'<style id="mhUiTidy">'
if start in d:
    i = d.index(start); j = d.index(b'</style>\n', i) + len(b'</style>\n')
    d = d[:i] + block + d[j:]
else:
    assert d.count(b'</body>') == 1
    k = d.rindex(b'</body>')
    d = d[:k] + block + d[k:]
open(dst, 'wb').write(d)
print('ok', dst, len(d))
