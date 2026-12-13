#!/usr/bin/env python3
"""Part 3 — Bēth Lapaṭ: a new module part3.js, built like finale.js (2026-12-13).

  python3 tools/patches/patch_part3.py IN.html OUT.html     (after patch_battle_headline_i18n.py)

Puts tools/patches/part3.template.js in as <script data-offline-module="part3.js"> right after
finale.js, with the story paintings s11–s19 (tools/story/illustrations.json) as data URIs, and calls
initPart3World() from initializeGame() after the finale. It also gives Kartir his own words in the
post-battle panel (battle-reactions.js). Part 3 opens when the five seals of Part 2
are collected (window.MH_STORY.part2, set by patch_story_order.py). The chapter runs from the audience
at court through the debate with Kartir and the prison to the epilogue on the way west.
Running it on its own output changes nothing. Translations: part3-i18n.json.
"""
import base64, json, os, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__))
repo = os.path.dirname(os.path.dirname(here))
d = open(src, 'rb').read()

TAG = b'<script data-offline-module="part3.js">'
if TAG not in d:
    scenes = json.load(open(os.path.join(repo, 'tools/story/illustrations.json'), encoding='utf-8'))['scenes']
    def uri(key):
        data = open(os.path.join(repo, scenes[key]['file']), 'rb').read()
        return 'data:image/webp;base64,' + base64.b64encode(data).decode('ascii')
    js = open(os.path.join(here, 'part3.template.js'), encoding='utf-8').read()
    for ph, key in (('__ART_ROOF__', 's11_roof_prayer'), ('__ART_AUDIENCE__', 's12_audience_bahram'), ('__ART_KARTIR__', 's13_kartir_fire'),
                    ('__ART_WOMEN__', 's14_three_women'), ('__ART_LETTER__', 's15_seal_letter'), ('__ART_FAREWELL__', 's16_farewell'),
                    ('__ART_CELL__', 's17_empty_cell'), ('__ART_ROAD__', 's18_road_west'), ('__ART_PHAROS__', 's19_return_pharos')):
        assert js.count(ph) == 1, ph
        js = js.replace(ph, uri(key))
    assert '</script' not in js
    fin = b'<script data-offline-module="finale.js">'
    assert d.count(fin) == 1
    end = d.index(b'</script>', d.index(fin)) + len(b'</script>')
    d = d[:end] + b'\n' + TAG + js.encode('utf-8') + b'</script>' + d[end:]

tag = b'<script data-offline-module="game.js">'
assert d.count(tag) == 1
a = d.index(tag) + len(tag); b = d.index(b'</script>', a)
g = d[a:b].decode('utf-8')
old = "if(typeof initFinaleWorld==='function')initFinaleWorld();"
new = old + "if(typeof initPart3World==='function')initPart3World();"
if new not in g:
    assert g.count(old) == 1
    g = g.replace(old, new)
d = d[:a] + g.encode('utf-8') + d[b:]
# Kartir's own words after the debate (the post-battle 「相手の言葉」 panel); invented lines.
tag = b'<script data-offline-module="battle-reactions.js">'
assert d.count(tag) == 1
a = d.index(tag) + len(tag); b = d.index(b'</script>', a)
r = d[a:b].decode('utf-8')
line = "    'part3-kartir': ['岩に刻んだ言葉を、よく読んだな。だが、王の判決は変わらない。', '碑文を読み直してから来るがよい。火の祭壇は、まだそこにある。'],\n"
anchor = "    practice: ['よく考えて答えましたね。"
if line not in r:
    assert r.count(anchor) == 1
    r = r.replace(anchor, line + anchor)
d = d[:a] + r.encode('utf-8') + d[b:]
open(dst, 'wb').write(d)
print('part3: written', dst)
