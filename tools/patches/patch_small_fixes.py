#!/usr/bin/env python3
"""Road storytellers on eight roads (2026-12-15), found by the sweep of the published game.

  python3 tools/patches/patch_small_fixes.py IN.html OUT.html     (after patch_part3.py)

history-conversations.js places a storyteller on every road whose region it can find; eight roads had none and
only warned in the console. They are given regions that already exist: the road past Najran (from Sanaa north)
to the region of Kush, Aksum and South Arabia; the road of the Hijaz (from Petra south) to Syria and Arabia; the
six roads of Iran and Central Asia (Zagros, Parthia, Margiana, Hindu Kush, Gandhara, Sogdiana) to the Sasanian
region. Their storytellers are labelled with the Iranian plateau and Central Asia, not with the surroundings of
the Sasanian capital.
Running it on its own output changes nothing. Translations: small-fixes-i18n.json (the new label, and the Greek
and Coptic titles of five of those roads).
"""
import sys

src, dst = sys.argv[1], sys.argv[2]
data = open(src, 'rb').read()                        # about 800 MB: work on bytes, write the slices out without joining them
view = memoryview(data)

IR = 'イラン高原と中央アジア'
ZONE_OLD = "const ZONE = {road_libya_coast: 'africa', lake_delta_north: 'delta', road_delta_west: 'delta', road_berenike_edfu: 'redsea', v15_euphrates_path: 'persia'};"
ZONE_NEW = ("const ZONE = {road_libya_coast: 'africa', lake_delta_north: 'delta', road_delta_west: 'delta', road_berenike_edfu: 'redsea', v15_euphrates_path: 'persia',\n"
            "    w_road_najran: 'kush', w_road_hijaz: 'syria',   // 2026-12-15: South Arabia; the Hijaz from Petra\n"
            "    w_road_khorasan: 'persia', w_road_parthia: 'persia', w_road_margiana: 'persia', w_road_hindukush: 'persia', w_road_gandhara: 'persia', w_road_sogdiana: 'persia'};\n"
            "  const ROAD_LABEL = {w_road_khorasan: '%s', w_road_parthia: '%s', w_road_margiana: '%s', w_road_hindukush: '%s', w_road_gandhara: '%s', w_road_sogdiana: '%s'};" % ((IR,) * 6))
ROLE_OLD = "role: '道中の語らい · ' + LABEL[region],"
ROLE_NEW = "role: '道中の語らい · ' + (ROAD_LABEL[z.id] || LABEL[region]),"

edits = []                                           # (start, end, replacement bytes)
def once(old, new, what):
    old, new = old.encode(), new.encode()
    if data.find(new) != -1:
        print(what + ': already there'); return
    i = data.find(old)
    assert i != -1 and data.find(old, i + 1) == -1, what + ' was not found once'
    edits.append((i, i + len(old), new))
once(ZONE_OLD, ZONE_NEW, 'the tables of road regions and labels')
once(ROLE_OLD, ROLE_NEW, 'the label of the road storytellers')
edits.sort()
with open(dst, 'wb') as out:
    pos = 0
    for a, b, rep in edits:
        out.write(view[pos:a]); out.write(rep); pos = b
    out.write(view[pos:])
print('ok', len(edits), 'edits')
