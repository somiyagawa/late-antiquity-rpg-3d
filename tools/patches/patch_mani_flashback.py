#!/usr/bin/env python3
"""Ctesiphon: Mani's trial becomes a recollection (2026-12-13).

  python3 tools/patches/patch_mani_flashback.py IN.html OUT.html     (after patch_story_order.py)

Step 3 of the story plan (claude.ai project doc claude/物語の構成案.md). In the new story Addā reaches
Ctesiphon at the end of Part 2 (about 273), when Mani has already been summoned to Bēt Lapaṭ. The
historical boss npc_boss_mani stays where it is, but the scene now opens in the present (the teacher is no
longer in the city) and turns into a memory; the figure on the map is labelled 「マニ（回想）」.
Two choices are added from the Dublin (Chester Beatty) Kephalaia (claude/物語の本文案.md, third draft):
  - 338 (pp. 400–408): Kardel son of Artaban tells Shapur of Mani and is sent to bring him; the debate with
    the sage Iodasphes, with Goundesh and nobles present (summary after U. Weber's prosopography and the
    Encyclopaedia Iranica; the published text was not seen).
  - 337 (390.14–400.23): the twelve teachers and seventy-two bishops, after Jesus' choice of the twelve and
    the seventy-two (Kephalaion 1).
The questions are unchanged (save files check them). Running it on its own output changes nothing.
Translations: mani-flashback-i18n.json (add_dict_entries.py).
"""
import json, sys
src, dst = sys.argv[1:]
d = open(src, 'rb').read()


def module(name):
    tag = ('<script data-offline-module="%s">' % name).encode()
    assert d.count(tag) == 1, name
    a = d.index(tag) + len(tag); b = d.index(b'</script>', a)
    return a, b, d[a:b].decode('utf-8')


OPENING = ('師はもうこの町にいない。王のいる東のベート・ラパトへ召されたと、町の人は言う。ティグリスの岸に立つと、昔の日がよみがえる。'
           'あの日、川から戻ったマニが、あなたを手招きした。\n\n'
           '「アッダー、旅を急ぐ前に少し話そう。川の流れも、人の言葉も、よく見て聞かねば道を誤る。出発の支度はできたか。」')
COURT = {'id': 'court', 'label': '王の前で問答をしたというのは、本当ですか。',
         'reply': '王のそばに、私の名を申し上げた者がいた。アルタバンの子カルデールだ。王は、私を連れて来るよう彼に命じた。賢者たちとの問答には、インドから来たゴウンデーシュも耳を傾けていた。',
         'trust': 1}
TWELVE = {'id': 'twelve', 'label': '教師と司教を、なぜその数で選ぶのですか。',
          'reply': 'イエスは、自分の十二人と七十二人を選んだ。私の教会も、十二人の教師と七十二人の司教で立つ。言葉が遠くの町まで届くように。',
          'trust': 1}
EVIDENCE_ADD = (' 回想の場面で、アルタバンの子カルデールが王に師のことを伝え、賢者ゴウンデーシュも同席した問答は、ダブリン（チェスター・ビーティ）本『ケファライア』338章（400〜408頁）の要約による。'
                '十二人の教師と七十二人の司教は同337章（390.14–400.23）。刊行版の本文は未確認で、台詞は創作。'
                'この町でマニに会う場面は、第2部の時点（273年ごろ）では回想として描く。')
NEW_SOURCES = [
    {'title': 'Ursula Weber, Prosopographie des Sāsānidenreiches im 3. Jh.: Kerdīr, Sohn des Ardawān (2023)',
     'url': 'https://www.dr-ursula-weber.de/Prosopographie/web/files/Kerdir_Sohn.pdf'},
    {'title': '“Kephalaia”, Encyclopaedia Iranica', 'url': 'https://www.iranicaonline.org/articles/kephalaia/'},
]

a, b, g = module('game.js')
i = g.index('{"id":"boss_mani"')
depth, j = 0, i
while True:
    c = g[j]
    if c == '{':
        depth += 1
    elif c == '}':
        depth -= 1
        if depth == 0:
            break
    j += 1
boss = json.loads(g[i:j + 1])
sc = boss['scene']
sc['opening'] = OPENING
ids = [c['id'] for c in sc['choices']]
for extra in (COURT, TWELVE):
    if extra['id'] not in ids:
        sc['choices'].insert(len(sc['choices']) - 1, extra)     # before the closing choice "trial"
if EVIDENCE_ADD.strip() not in boss['evidence']:
    boss['evidence'] += EVIDENCE_ADD
urls = {s['url'] for s in boss['sources']}
boss['sources'] += [s for s in NEW_SOURCES if s['url'] not in urls]
g = g[:i] + json.dumps(boss, ensure_ascii=False, separators=(',', ':')) + g[j + 1:]

old = 'dialogueSceneId:boss.id,name:boss.name,line:boss.intro'
new = "dialogueSceneId:boss.id,name:boss.id==='boss_mani'?'マニ（回想）':boss.name,line:boss.intro"
if new not in g:
    assert g.count(old) == 1
    g = g.replace(old, new)
d = d[:a] + g.encode('utf-8') + d[b:]
open(dst, 'wb').write(d)
print('mani flashback: written', dst)
