#!/usr/bin/env python3
"""Music from ancient notation (ancient-music.js), played by the game's synthesiser like the other tracks: four pieces
whose melodies survive in Greek notation, an instrumental piece of the Berlin papyrus P.Berol. 6870, and the Hurrian
hymn h.6 from Ugarit in two readings (the last two added later on 2026-12-09).

  game.js: ancient-music.js before the soundtrack table (SOUNDTRACKS), the tracks added to the table, a branch at
           the head of the arranger (arrange) for them, and a branch in the choice of music by scene
           (contextualSoundtrack): Oxyrhynchus and Caesarea, the Library and Mouseion of Alexandria, the towns of the
           Fayum, the Greek and Roman towns and their inns and houses (the Hurrian hymn only when chosen).
  page:    the note under the music menu (19 tracks; which ones come from ancient notation and what is estimated),
           from either earlier version of the note.
The titles, places, descriptions and the note go into the dictionaries with add_dict_entries.py and
ancient-music-i18n.json (new keys only).

  python3 tools/patches/patch_ancient_music.py mihr-rpg-3d.html out.html
  python3 tools/patches/add_dict_entries.py out.html out2.html tools/patches/ancient-music-i18n.json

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

TABLE = b'// Original soundtrack written for the game; no claim to reconstruct ancient performance.\nconst SOUNDTRACKS=Object.freeze({'
SWAPS = [
 ('the tracks in the table',
  b"chords:[[48,55,64],[53,60,69],[45,52,60],[48,55,64]]}\n});",
  b"chords:[[48,55,64],[53,60,69],[45,52,60],[48,55,64]]},\n /*mh-ancient-tracks*/...MH_ANCIENT_TRACKS/*mh-ancient-tracks-end*/\n});"),
 ('the arranger', b'function arrange(track,step,at){',
  b'function arrange(track,step,at){/*mh-ancient-arrange*/if(SOUNDTRACKS[track.mode]&&SOUNDTRACKS[track.mode].ancient){mhAncientArrange(track,SOUNDTRACKS[track.mode],step,at,note);return;}/*mh-ancient-arrange-end*/'),
 ('the music of the scene', b"if(zone.interiorKind==='tomb')return 'tomb';",
  b"if(zone.interiorKind==='tomb')return 'tomb';\n /*mh-ancient-scene*/const mhAncient=mhAncientScene(zone);if(mhAncient)return mhAncient;/*mh-ancient-scene-end*/"),
]

def patch_game(d):
    d = block(d, b'// Music from ancient notation (2026-12-09).', b'// end of the ancient music\n', TABLE, read('ancient-music.js'))
    for what, old, new in SWAPS: d = swap(d, old, new, what)
    return d

d = within(d, b'game.js', TABLE, patch_game)
NOTE_OLD = '<p class="musicHelp">全12曲。自動を選ぶと、地図を開いたときや、船に乗ったときにも曲が切り替わります。古代音楽の復元ではありません。</p>'.encode()
NOTE_16 = ('<p class="musicHelp">全16曲。自動を選ぶと、地図を開いたときや、船に乗ったときにも曲が切り替わります。'
           '「古代の楽譜から」とある4曲は、残された旋律を現代の転写に従って鳴らしたもので、速さ・楽器・伴奏は推定です。'
           'ほかの12曲はこのゲームのための新作で、古代音楽の復元ではありません。</p>').encode()   # 2026-12-09, first version
NOTE_NEW = ('<p class="musicHelp">全19曲。自動を選ぶと、地図を開いたときや、船に乗ったときにも曲が切り替わります。'
            '「古代の楽譜から」とある7曲は、残された楽譜を現代の読みに従って鳴らしたもので、速さ・楽器・伴奏は推定です。'
            'フルリ人の讃歌は楽譜の読み方そのものが定まっていないので、2つの読みを入れ、選んだときだけ鳴らします。'
            'ほかの12曲はこのゲームのための新作で、古代音楽の復元ではありません。</p>').encode()
if NOTE_NEW in d: pass
elif NOTE_16 in d: d = swap(d, NOTE_16, NOTE_NEW, 'the note under the music menu')
elif NOTE_OLD in d: d = swap(d, NOTE_OLD, NOTE_NEW, 'the note under the music menu')
else: print('note: no music menu in this file')
open(dst, 'wb').write(d)
print('written', dst, len(d))
