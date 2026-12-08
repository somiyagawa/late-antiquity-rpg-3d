#!/usr/bin/env python3
"""A daytime-only choice for the time of day of the 3D field (daylight.js).

The menu "時間帯" (time of day) offers: time passes (a day of about 24 minutes), morning, noon, dusk and night. This adds
"昼間だけ時間が流れる（夜にならない）": the hour swings between mid-morning and mid-afternoon, so that the sun moves and
the shadows turn but night never falls. The fixed "noon" stays as it was.

  engine: daylight.js before the engine's factory (O0), and one more branch where the hour is advanced (ca).
  page:   one <option value="day"> in the select #gfxTimeSelect, after "time passes".
The label's English, Koine Greek and Sahidic Coptic go into the dictionaries with add_dict_entries.py and
daylight-i18n.json (new keys only; no translation already in the game is changed).

  python3 tools/patches/patch_daylight.py mihr-rpg-3d.html out.html
  python3 tools/patches/add_dict_entries.py out.html out2.html tools/patches/daylight-i18n.json

Works on bytes, on the standalone file; can be run again on its own output, and stops if a marker is not found
exactly once.
"""
import sys, os
here = os.path.dirname(os.path.abspath(__file__))
src, dst = sys.argv[1], sys.argv[2]
d = open(src, 'rb').read()
read = lambda name: open(os.path.join(here, name), 'rb').read()

def block(d, start, end, anchor, body):
    assert body.startswith(start) and body.endswith(end), (start, 'markers of the block')
    if start in d:
        assert d.count(start) == 1 and d.count(end) == 1, ('old block', start)
        d = d[:d.index(start)] + d[d.index(end) + len(end):]
    assert d.count(anchor) == 1, (anchor[:70], d.count(anchor))
    k = d.index(anchor)
    return d[:k] + body + d[k:]

def swap(d, old, new, what):
    if new in d: return d            # already applied (the new text contains the old one)
    assert d.count(old) == 1, (what, d.count(old))
    return d.replace(old, new)

def within(d, module, probe, fn):
    tag = b'<script data-offline-module="' + module + b'">'
    if tag in d:
        assert d.count(tag) == 1, module
        a = d.index(tag) + len(tag); b = d.index(b'</script>', a)
        return d[:a] + fn(d[a:b]) + d[b:]
    if probe in d: return fn(d)
    print('note: no', module.decode(), 'in this file')
    return d

FACTORY = b'function O0({canvas:i,overlay:e,hooks:t,quality:n="auto",timeMode:s="auto"})'
HOUR_OLD = b'Ke==="auto"?ze=(ze+F*(24/1440))%24:ze+=({morning:8.4,noon:12.6,evening:17.7,night:22.3}[Ke]-ze)*(1-Math.exp(-F*2));'
HOUR_NEW = b'Ke==="auto"?ze=(ze+F*(24/1440))%24:/*mh-daylight*/Ke==="day"?ze=mhDayHour(ze,F):/*mh-daylight-end*/ze+=({morning:8.4,noon:12.6,evening:17.7,night:22.3}[Ke]-ze)*(1-Math.exp(-F*2));'

def patch_engine(d):
    d = block(d, b'// Daytime only (2026-12-09).', b'// end of the daytime\n', FACTORY, read('daylight.js'))
    return swap(d, HOUR_OLD, HOUR_NEW, 'the hour of the day')

d = within(d, b'mihr3d-engine.js', FACTORY, patch_engine)
OPT_OLD = '<option value="auto">時間が流れる（約24分で一日）</option>'.encode()
OPT_NEW = OPT_OLD + '<option value="day">昼間だけ時間が流れる（夜にならない）</option>'.encode()
if OPT_OLD in d: d = swap(d, OPT_OLD, OPT_NEW, 'the choice in the menu')
else: print('note: no time-of-day menu in this file')
open(dst, 'wb').write(d)
print('written', dst, len(d))
