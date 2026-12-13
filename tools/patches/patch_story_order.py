#!/usr/bin/env python3
"""The new order of the story: the journey starts at Alexandria (2026-12-12).

  python3 tools/patches/patch_story_order.py IN.html OUT.html     (after patch_veh_ardashir.py)

Step 2 of the story plan (claude.ai project doc claude/物語の構成案.md):
  Part 1 「エジプトの年月」  1 Alexandria, 2 Memphis, 3 Narmouthis, 4 Kellis, 5 Lycopolis, 6 Panopolis,
                            7 Elephantine, 8 Myos Hormos (a side trip)
  Part 2 「東へ」            9 Pelusium, 10 Palmyra, 11 Dura, 12 Karkā, 13 Ctesiphon
The city bosses keep their questions; the level, stage and difficulty of each place follow its new
position. A new game starts in Alexandria. The Alexandria final chapter (the scraped minutes) opens with
the eight seals of Part 1 and becomes the end of Part 1. The prologue gains a last page with the
arrival at Alexandria (painting: tools/story/illustrations.json, s01).
Running it on its own output changes nothing. Translations: story-order-i18n.json (add_dict_entries.py).
"""
import base64, json, os, re, sys
src, dst = sys.argv[1:]
here = os.path.dirname(os.path.abspath(__file__))
repo = os.path.dirname(os.path.dirname(here))
d = open(src, 'rb').read()

ORDER = ['alexandria', 'memphis', 'narmouthis', 'kellis', 'lycopolis', 'panopolis', 'elephantine', 'myoshormos',
         'pelusium', 'palmyra', 'dura', 'kirkuk', 'ctesiphon']


SPEECH = '根拠を確かめて、答えを選ぼう。'
STRABO = ('https://websites.uta.edu/hunnicut/reading-list/readings-western-civilization/strabo-description-of-alexandria',
          'Strabo, Geography 17.1（英訳抄、UTA “Readings in Western Civilization”）')
INTRO = [
    {'q': 'アレクサンドリアの町の名は、誰にちなむ？', 'choices': ['アレクサンドロス大王', '皇帝アウグストゥス'], 'answer': 0,
     'explanation': '町の名は、この町を建てたアレクサンドロス大王にちなむ。ストラボンは、大王がこの地の利を見て、港に面して町を建てると決めたと書く。',
     'sourceUrl': STRABO[0], 'sourceLabel': STRABO[1], 'sourceKey': 'pharos', 'category': '入門 · 町の名',
     'hint': '町の名前の中に、答えが入っています。'},
    {'q': 'ファロス島の高い塔は、何のための建物？', 'choices': ['船を導く灯台', '王の墓所'], 'answer': 0,
     'explanation': '古典史料は、ファロスの塔を航海の目印として記す。灯台を意味する語「ファロス」は、この島の名から生まれた。',
     'sourceUrl': 'https://pharos.cealex.org/les-phares-antiques/', 'sourceLabel': 'Centre d’Études Alexandrines, Les Phares antiques',
     'sourceKey': 'harbours', 'category': '入門 · 港の目印', 'hint': '港に入る船の身になって考えよう。'},
    {'q': '3世紀なかばのアレクサンドリアで、教会を率いた司教は？', 'choices': ['ディオニュシオス', 'アウグスティヌス'], 'answer': 0,
     'explanation': 'ディオニュシオスは247/248年ごろから264/265年ごろまでアレクサンドリアの司教だった。エウセビオス『教会史』7巻が、その書簡を多く伝える。アウグスティヌスは4〜5世紀の北アフリカの人。',
     'sourceUrl': 'https://www.newadvent.org/fathers/250107.htm', 'sourceLabel': 'Eusebius, Church History 7（NPNF 2/1, A. C. McGiffert 訳）',
     'sourceKey': 'eusebius', 'category': '入門 · 町の人', 'hint': 'エウセビオス『教会史』7巻が、多くの書簡を伝える人です。'},
    {'q': '宣教史が、アッダーらが着いたと伝えるエジプトの町は？', 'choices': ['アレクサンドリア', 'テーベ'], 'answer': 0,
     'explanation': '中期イラン語の宣教史は、アッダーらのアレクサンドリア到達を伝える。どの道を通り、いつ着いたかは分からない。',
     'sourceUrl': 'https://www.iranicaonline.org/articles/adda-one-of-the-earliest-disciples-of-mani-to-judge-from-the-cologne-mani-codex-p/',
     'sourceLabel': 'Werner Sundermann, “Addā”, Encyclopaedia Iranica (1983)', 'sourceKey': 'adda', 'category': '入門 · 史料を読む',
     'hint': 'いま立っている町の名前を思い出そう。'},
]
for k, q in enumerate(INTRO):
    q.update({'speech': SPEECH, 'id': 'alexandria-intro-%d' % (k + 1), 'level': 1, 'nodeId': 'alexandria'})

# Memphis is now the second city (stage 入門): four introductory questions for its city boss too (2026-12-13).
# The facts are those of its existing questions and their sources (UCL Digital Egypt, UNESCO, British Museum).
UCL_MEMPHIS = ('https://www.ucl.ac.uk/museums-static/digitalegypt/memphis/background.html',
               'UCL Digital Egypt, Memphis: background information')
MEMPHIS_INTRO = [
    {'q': 'メンフィスで最も重んじられた神は？', 'choices': ['プタハ', 'アメン'], 'answer': 0,
     'explanation': 'メンフィスの主神は工芸の神プタハで、古王国の時代から大きな神殿が捧げられていた。アメンは南のテーベで重んじられた神。',
     'sourceUrl': UCL_MEMPHIS[0], 'sourceLabel': UCL_MEMPHIS[1], 'category': '入門 · 町の神', 'hint': '職人の技と結びついた神です。'},
    {'q': 'サッカラは、メンフィスにとってどんな場所？', 'choices': ['死者を葬る墓域', '船の集まる港'], 'answer': 0,
     'explanation': 'サッカラは、市街から西へ離れた砂漠台地にあるメンフィスの墓域。人々は川に近い市街に住み、死者を西の砂漠台地に葬った。',
     'sourceUrl': UCL_MEMPHIS[0], 'sourceLabel': UCL_MEMPHIS[1], 'category': '入門 · 町と墓域', 'hint': '市街から見て、西の砂漠台地にあります。'},
    {'q': 'アッダーの時代（3世紀）から見て、サッカラにあるジェセル王の階段ピラミッドは？', 'choices': ['二千年以上前の記念物', '建てられて間もない建物'], 'answer': 0,
     'explanation': 'ジェセル王の階段ピラミッドは古王国第3王朝の遺構で、3世紀には、すでに二千年以上前の記念物だった。',
     'sourceUrl': 'https://whc.unesco.org/en/list/86/', 'sourceLabel': 'UNESCO World Heritage Centre, Memphis and its Necropolis',
     'sourceKey': 'memphis', 'category': '入門 · 年代の区別', 'hint': '古王国は、3世紀からどれほど前の時代か考えよう。'},
    {'q': 'ロゼッタ・ストーンに刻まれた勅令を出したのは？', 'choices': ['メンフィスに集まった神官会議', 'アレクサンドリアの司教'], 'answer': 0,
     'explanation': '前196年、プトレマイオス5世の治世に、メンフィスに集まった神官会議が出した勅令である。アッダーの時代より四百年以上前の資料なので、3世紀の場面では比較資料として扱う。',
     'sourceUrl': 'https://www.britishmuseum.org/sites/default/files/2022-10/Hieroglyphs_unlocking_ancient_Egypt_large_print_guide_The_British_Museum_2.pdf',
     'sourceLabel': 'British Museum, Hieroglyphs: Unlocking Ancient Egypt, exhibition guide (2022)', 'sourceKey': 'rosetta',
     'category': '入門 · 碑文を読む', 'hint': 'この勅令は「メンフィス勅令」とも呼ばれます。'},
]
for k, q in enumerate(MEMPHIS_INTRO):
    q.update({'speech': SPEECH, 'id': 'memphis-intro-%d' % (k + 1), 'level': 1, 'nodeId': 'memphis'})

# Narmouthis is the third city (stage 基礎): four basic questions with three choices (2026-12-13).
# The facts are those of its existing questions and their sources (University of Pisa; Gardner, “Kephalaia”).
PISA = ('https://egittologia.cfs.unipi.it/en/research/concluded-excavations/eng-medinet-madi/', 'University of Pisa, Medinet Madi')
KEPH = ('https://www.iranicaonline.org/articles/kephalaia/', 'Iain Gardner, “Kephalaia”, Encyclopaedia Iranica (2018)')
NARMOUTHIS_BASIC = [
    {'q': 'アッダーの時代（3世紀）、ナルムティスの神殿はどんな建物だった？',
     'choices': ['中王国に建てられ、のちに増築された古い神殿', '3世紀に建てられたばかりの神殿', 'マニ教徒が建てた集会所'], 'answer': 0,
     'explanation': '神殿の中核は中王国の建物で、プトレマイオス・ローマ期に増築が加えられた。3世紀には、すでに長い歴史をもつ神殿だった。マニ教の写本は、神殿とは別の時期の資料として扱う。',
     'sourceUrl': PISA[0], 'sourceLabel': PISA[1], 'sourceKey': 'madi', 'category': '基礎 · 神殿の歴史',
     'hint': 'エジプトの神殿は、何百年もかけて建て増しされることが多い。'},
    {'q': 'メディネト・マーディ出土とされるマニ教写本が、世に知られたのは？',
     'choices': ['1929年、カイロの古物市場に現れたとき', '3世紀、アッダーが神殿に納めたとき', '前196年、メンフィスの神官会議のとき'], 'answer': 0,
     'explanation': 'コプト語で書かれた大型のパピルス写本は、1929年にカイロの古物市場に現れ、メディネト・マーディの出土とされる。写本が作られたのは400年ごろで、アッダーの時代より百年以上あと。',
     'sourceUrl': KEPH[0], 'sourceLabel': KEPH[1], 'sourceKey': 'kephalaia', 'category': '基礎 · 写本の発見',
     'hint': '写本が見つかったのは、ずっと後の時代です。'},
    {'q': 'クヌムとサテトは、ナルムティスの神々ではない。どこで祀られた神々？',
     'choices': ['エレファンティネ', 'アレクサンドリア', 'クテシフォン'], 'answer': 0,
     'explanation': 'ナルムティスの神殿はレネヌテトとソベクに捧げられた。クヌムとサテトは、ナイルを上った南の果てエレファンティネの神々。',
     'sourceUrl': PISA[0], 'sourceLabel': PISA[1], 'sourceKey': 'madi', 'category': '基礎 · 町の神々',
     'hint': '第1部の旅で、ナイルを上った南の果ての町です。'},
    {'q': 'マニの教えを論点ごとにまとめた書物で、ナルムティスの写本に含まれるのは？',
     'choices': ['『ケファライア』', '『エンネアデス』', '『ストロマテイス』'], 'answer': 0,
     'explanation': '『ケファライア』はギリシア語・コプト語で「章」「要点」を意味し、マニの教説を論点ごとにまとめた形をとる。『エンネアデス』はプロティノスの、『ストロマテイス』はアレクサンドリアのクレメンスの著作。',
     'sourceUrl': KEPH[0], 'sourceLabel': KEPH[1], 'sourceKey': 'kephalaia', 'category': '基礎 · 写本を読む',
     'hint': '書名は「章」「要点」を意味します。'},
]
for k, q in enumerate(NARMOUTHIS_BASIC):
    q.update({'speech': SPEECH, 'id': 'narmouthis-basic-%d' % (k + 1), 'level': 2, 'nodeId': 'narmouthis'})

def module(name):
    tag = ('<script data-offline-module="%s">' % name).encode()
    assert d.count(tag) == 1, name
    a = d.index(tag) + len(tag); b = d.index(b'</script>', a)
    return a, b, d[a:b].decode('utf-8')


def swap(js, old, new, label):
    if old == new:
        return js
    if js.count(old) == 0 and js.count(new) >= 1:
        return js            # already done
    assert js.count(old) == 1, (label, js.count(old))
    return js.replace(old, new)


# ---------------------------------------------------------------- game.js
a, b, g = module('game.js')
block = ("/*mh-story-order*/;(function(){\n"
         "  // Story order (2026-12-12): Part 1 in Egypt from Alexandria, Part 2 east to Ctesiphon.\n"
         "  // Each place takes the level, difficulty and stage label of its new position.\n"
         "  const ORDER=" + json.dumps(ORDER) + ";\n"
         "  const by={};for(const n of NODES)by[n.id]=n;\n"
         "  if(ORDER.length!==NODES.length||ORDER.some(id=>!by[id]))return;\n"
         "  const steps=NODES.slice().sort((p,q)=>p.order-q.order).map(n=>[n.gymLv,n.difficulty,n.stageLabel]);\n"
         "  NODES.length=0;\n"
         "  ORDER.forEach((id,i)=>{const n=by[id];n.order=i+1;[n.gymLv,n.difficulty,n.stageLabel]=steps[i];NODES.push(n);});\n"
         "  // Alexandria is now the first city: four introductory questions (two choices) for its city boss.\n"
         "  const alex=by.alexandria;\n"
         "  if(alex&&!alex.questions.some(q=>q.id==='alexandria-intro-1'))alex.questions.push(..." + json.dumps(INTRO, ensure_ascii=False) + ");\n"
         "  const mem=by.memphis;\n"
         "  if(mem&&!mem.questions.some(q=>q.id==='memphis-intro-1'))mem.questions.push(..." + json.dumps(MEMPHIS_INTRO, ensure_ascii=False) + ");\n"
         "  const nar=by.narmouthis;\n"
         "  if(nar&&!nar.questions.some(q=>q.id==='narmouthis-basic-1'))nar.questions.push(..." + json.dumps(NARMOUTHIS_BASIC, ensure_ascii=False) + ");\n"
         "  window.MH_STORY={part1:ORDER.slice(0,8),part2:ORDER.slice(8),start:'alexandria'};\n"
         "})();/*mh-story-order-end*/\n")
if '/*mh-story-order*/' in g:
    i = g.index('/*mh-story-order*/'); j = g.index('/*mh-story-order-end*/\n', i) + len('/*mh-story-order-end*/\n')
    g = g[:i] + block + g[j:]
else:
    i = g.index('const NODES = ['); j = g.index('];', i) + 2
    assert g[j] == '\n'
    g = g[:j + 1] + block + g[j + 1:]

# the zone titles carry the place's number
for k, cid in enumerate(ORDER):
    pat = r'("cityNodeId":"%s","badgeType":"[^"]*","title":")(\d+)(\. )' % cid
    assert len(re.findall(pat, g)) == 1, cid
    g = re.sub(pat, lambda m: m.group(1) + str(k + 1) + m.group(3), g)

g = swap(g, "const JOURNEY_CHAPTERS=[{title:'西方への派遣',range:[1,4],lead:'メソポタミアとシリアの町で、旅の手がかりを集める。'}, {title:'ナイルの問い',range:[5,8],lead:'港と河谷を歩き、人々が語る世界に耳を傾ける。'}, {title:'文書の記憶',range:[9,12],lead:'神殿と文書を訪ね、異なる時代の記録を読み分ける。'}, {title:'海に開かれた都',range:[13,13],lead:'アレクサンドリアで、旅の記録をひとつにする。'}];",
         "const JOURNEY_CHAPTERS=[{title:'エジプトの年月',range:[1,8],lead:'アレクサンドリアに着き、ナイルを上って南の果てエレファンティネへ。紅海の港にも寄り、八つの調査印を集める。'}, {title:'東へ',range:[9,13],lead:'七年ののち、師の身を案じてエジプトを発つ。ペルシウムからパルミラ、ドゥラ、カルハーを経て、クテシフォンへ。'}];",
         'chapters')
g = swap(g, "${i===3?'終章':['第一章','第二章','第三章'][i]}", "${['第1部','第2部','第3部'][i]||''}", 'chapter labels')
g = swap(g, '<p class="journeyFinePrint">章立てと都市の順序はゲーム用の構成です。アッダーの実証された旅程を示すものではありません。</p>`',
         '<p class="journeyFinePrint">章立てと都市の順序はゲーム用の構成です。アッダーの実証された旅程を示すものではありません。</p><p class="journeyFinePrint">アッダーが260年代から270年代までエジプトに長く留まる設定は創作です。宣教史が伝えるのはアッダーらのアレクサンドリア到達までで、その後の消息は分かりません。</p>`',
         'fine print')
g = swap(g, 'zoneId: "ctesiphon",\n        px: 4,\n        py: 5,\n        pDir: "up",\n        visitedZones: ["ctesiphon"],',
         # 2026-12-13 (night, 2): the first state is made before the maps exist, so it still names the crossing; the boot
         # and the new-game button move it to the whole map of Alexandria (see below)
         'zoneId: "alexandria",\n        px: 10,\n        py: 7,\n        pDir: "up",\n        visitedZones: ["alexandria"],\n        storyOrder: 5,', 'start')
g = swap(g, "st.zoneId=resolveGameZone(raw.zoneId)?raw.zoneId:'ctesiphon';st.selectedNodeId=NODES.some(n=>n.id===raw.selectedNodeId)?raw.selectedNodeId:resolveGameZone(st.zoneId).cityNodeId||'ctesiphon';",
         "st.zoneId=resolveGameZone(raw.zoneId)?raw.zoneId:'alexandria';st.selectedNodeId=NODES.some(n=>n.id===raw.selectedNodeId)?raw.selectedNodeId:resolveGameZone(st.zoneId).cityNodeId||'alexandria';"
         # 2026-12-13: a save made before the story began at Alexandria starts once at Alexandria; its progress (cleared
         # cities, records, party) is kept. The mark is 3: saves marked 2 by the first form of this rule (which spared saves
         # with cleared cities) are moved once too
         # 2026-12-13 (night): the title's new-game button reset the save and then put the player at Ctesiphon (4, 5);
         # saves made so (mark 3, at Ctesiphon, no city cleared) are moved once too; the mark is now 4
         "const mhOrd=raw.storyOrder|0,mhCity=resolveGameZone(st.zoneId)?.cityNodeId||st.zoneId;"
         "if((mhOrd<3&&mhCity!=='alexandria')||(mhOrd<4&&mhCity==='ctesiphon'&&!st.clearedNodes.length)){st.zoneId='alexandria';st.selectedNodeId='alexandria';raw={...raw,px:10,py:7,pDir:'up',interiorReturn:null};}"
         # 2026-12-13 (night, 2): a save left on the street map of the crossing by the rules above or by a new game (mark < 5)
         # moves once to the place of arrival on the whole map of Alexandria, next to the door of the crossing; the mark is now 5
         "const mhPol=INTERIOR_ZONES.alexandria_polis;if(mhOrd<5&&st.zoneId==='alexandria'&&mhPol&&mhPol.spawn){st.zoneId='alexandria_polis';st.selectedNodeId='alexandria';raw={...raw,px:mhPol.spawn.x,py:mhPol.spawn.y,pDir:'up',interiorReturn:null};}",
         'fallback')
g = swap(g, "const first=OVERWORLD_ZONES.ctesiphon.landmarks[0],steps=[{label:'史料を調べる',detail:'クテシフォンの「西方宣教の史料」を調べる。',done:state.discoveredLandmarks.includes(first.id)}, {label:'最初の都市ボス',detail:'祭司と対話し、都市ボス論戦の4問中3問に正解する。時間制限はありません。',done:state.clearedNodes.includes('ctesiphon')}, {label:'西方への一歩',detail:'街の出口、または地図から次の土地を訪ねる。',done:state.visitedZones.some(id=>OVERWORLD_ZONES[id]&&id!=='ctesiphon')}];",
         "const first=OVERWORLD_ZONES.alexandria.landmarks[0],steps=[{label:'史料を調べる',detail:'アレクサンドリアの「ファロス大灯台の史料」を調べる。',done:state.discoveredLandmarks.includes(first.id)}, {label:'最初の都市ボス',detail:'この町の都市ボスと対話し、論戦の4問中3問に正解する。時間制限はありません。',done:state.clearedNodes.includes('alexandria')}, {label:'ナイルへの一歩',detail:'街の出口、または地図から次の土地を訪ねる。',done:state.visitedZones.some(id=>OVERWORLD_ZONES[id]&&id!=='alexandria')}];",
         'first steps')
g = swap(g, "      const rank = (q) => missed.has(q.id) ? 0 : !mastered.has(q.id) ? 1 : 2;\n",
         "      // 入門の町では level 1、基礎の町では level 2 までの問いを、全部正解するまで先に出す\n"
         "      const cap = node.difficulty <= 1 ? 1 : node.difficulty <= 2 ? 2 : 0, easyQs = cap ? node.questions.filter(q => q.level <= cap) : [];\n"
         "      const easy = easyQs.length > 0 && !easyQs.every(q => mastered.has(q.id));\n"
         "      const rank = (q) => (easy && q.level > cap ? 3 : 0) + (missed.has(q.id) ? 0 : !mastered.has(q.id) ? 1 : 2);\n",
         'boss picks')
g = swap(g, "setFieldDialogue('西方への派遣','西方への旅が始まる。右下の「目的地へ歩く」で、最初の史料を訪ねよう。",
         "setFieldDialogue('アレクサンドリアの港','262年ごろ、アッダーはアレクサンドリアの港に着いた。右下の「目的地へ歩く」で、最初の史料を訪ねよう。",
         'first words')
g = swap(g, " if (state.finale?.completed || zone.indoor) return null;\n const next = NODES.find(node => !state.clearedNodes.includes(node.id));\n if (!next) return {key:'finale', text:'アッダー、十三の調査印がそろったね。旅のメニューから終章を開いてごらん。アレクサンドリアで、君の証言を待つ人がいる。'};\n",
         " if (zone.indoor) return null;\n const next = NODES.find(node => !state.clearedNodes.includes(node.id));\n const part1 = window.MH_STORY?.part1 || [];\n if (!state.finale?.completed && part1.length && part1.every(id => state.clearedNodes.includes(id))) return {key:'finale', text:'アッダー、エジプトの八つの調査印がそろったね。旅のメニューから第1部の終章を開いてごらん。アレクサンドリアで、君の証言を待つ人がいる。'};\n if (!next) return null;\n",
         'mani direction')
d = d[:a] + g.encode('utf-8') + d[b:]

# ---------------------------------------------------------------- finale.js
a, b, f = module('finale.js')
f = swap(f, "const unlocked = (st=state)=>NODES.every(n=>(st.clearedNodes||[]).includes(n.id));",
         "const unlocked = (st=state)=>(window.MH_STORY?.part1||NODES.map(n=>n.id)).every(id=>(st.clearedNodes||[]).includes(id));", 'unlocked')
f = swap(f, "showToast('十三の調査印を集めると、終章が開きます。')", "showToast('エジプトの八つの調査印を集めると、第1部の終章が開きます。')", 'toast 1')
f = swap(f, "showToast('十三の調査印を集めると、ディオニュシオスとの最終論戦へ進めます。')", "showToast('エジプトの八つの調査印を集めると、ディオニュシオスとの最終論戦へ進めます。')", 'toast 2')
f = swap(f, "'終章 — 十三の調査印で解放'", "'第1部の終章 — エジプトの八つの調査印で解放'", 'menu')
f = swap(f, '<p>十三の土地を旅したアッダーは、アレクサンドリアの港で、ある書記に呼び止められる。</p>',
         '<p>ナイルを上り、エジプトの町々を旅して戻ったアッダーは、アレクサンドリアの港で、ある書記に呼び止められる。</p>', 'arrival')
f = swap(f, "'終章・完'", "'第1部・完'", 'end')
d = d[:a] + f.encode('utf-8') + d[b:]

# ---------------------------------------------------------------- prologue.js
a, b, p = module('prologue.js')
old_mission = '''      "k": "mission",
      "index": "アッダーとして旅立つ",
      "head": "目指すはアレクサンドリア",
      "text": "旅の仲間を一人選んだら、クテシフォンの「周辺案内」から教師パッティーグを訪ねよう。「目的地へ」を押すと、最初の史料「西方宣教の史料」へ向かえる。町々で人と語り、十三の調査印を集めて、アレクサンドリアを目指そう。",
      "src": [
        "m2"
      ],
      "cap": "アレクサンドリアは宣教史に名が残る町です。地図に示す十三の町を結ぶ道筋は、ゲームのために構成しました。"
    }'''
new_mission = '''      "k": "mission",
      "index": "西への長い道",
      "head": "カルハーから、海の向こうへ",
      "text": "パッティーグは一年ののち師のもとへ帰った。アッダーは書記たちとともに西の地方に留まり、町々をめぐって教えを伝えた。やがてアッダーは、海を渡ってエジプトへ向かう。",
      "src": [
        "m2"
      ],
      "cap": "パッティーグの帰還と、師が書記を送ってアッダーを留まらせたことは、中期ペルシア語の宣教史 M 2 I によります。カルハーから海を渡る道筋と、エジプトに長く留まる設定は、ゲームの創作です。"
    },
    {
      "k": "arrival",
      "index": "アッダーとして旅立つ",
      "head": "アレクサンドリアの港へ",
      "text": "262年ごろ、アッダーの船はファロスの灯を目指してアレクサンドリアに入る。旅の仲間を一人選んだら、「目的地へ」で最初の史料へ向かおう。まずナイルを上り、エジプトの町々で人と語って、八つの調査印を集めよう。",
      "src": [
        "m2"
      ],
      "cap": "アッダーらのアレクサンドリア到達は宣教史が伝えます。年と船旅の場面は創作です。地図に示す十三の町を結ぶ道筋は、ゲームのために構成しました。"
    }'''
p = swap(p, old_mission, new_mission, 'prologue pages')
art = json.load(open(os.path.join(repo, 'tools', 'story', 'illustrations.json'), encoding='utf-8'))['scenes']['s01_ship_pharos']['file']
uri = 'data:image/webp;base64,' + base64.b64encode(open(os.path.join(repo, art), 'rb').read()).decode()
if '"arrival":"data:image/webp' not in p:
    p = swap(p, 'const PAINTED_SCENES = {"firstman":', 'const PAINTED_SCENES = {"arrival":"' + uri + '","firstman":', 'painting')
p = swap(p, 'const PAINTING_DESCRIPTIONS = {\n    "worlds":',
         'const PAINTING_DESCRIPTIONS = {\n    "arrival": "夕暮れの海で、船べりのアッダーが遠くのファロスの灯を見つめる想像図。",\n    "worlds":', 'painting text')
d = d[:a] + p.encode('utf-8') + d[b:]

# ---------------------------------------------------------------- the help page
old = '<p>マニに西方へ送り出された司教アッダーとして、3世紀中葉の街々を旅します。街人との会話を楽しみ、同じ時代を生きる人々との論戦で十三の調査印を集めると、アレクサンドリアの終章が開きます。</p></section><ol class="journeyInstructions">'.encode()
new = '<p>マニに西方へ送り出された司教アッダーとして、3世紀中葉の街々を旅します。旅はアレクサンドリアから始まります。街人との会話を楽しみ、同じ時代を生きる人々との論戦でエジプトの八つの調査印を集めると、アレクサンドリアで第1部の終章が開き、そのあと東へ向かいます。</p></section><ol class="journeyInstructions">'.encode()
if d.count(new) == 0:
    assert d.count(old) == 1, d.count(old)
    d = d.replace(old, new)

# ---------------------------------------------------------------- the direction of the journey (2026-12-13, evening)
# The journey now begins at Alexandria and goes east. Texts that still sent Addā west from Ctesiphon or towards Egypt are
# turned round: the opening line, the credits, the help page, the first words of the field dialogue, the map of the
# prologue (now on the page of the arrival at Alexandria, drawn from Alexandria to Ctesiphon), the challenge and the
# questioner at Ctesiphon, Kartir's first words, the people of Ctesiphon who spoke to a traveller setting out, a merchant
# at Palmyra, the title of the end of the journey and the subtitle of Ctesiphon. Translations: story-order-i18n.json.
def edit_module(name, pairs):
    global d
    a, b, t = module(name)
    for old, new, label in pairs:
        if old in t and t.count(old) > 1 and label.endswith('*'):
            t = t.replace(old, new); continue
        t = swap(t, old, new, label)
    d = d[:a] + t.encode('utf-8') + d[b:]

edit_module('game.js', [
    ('enterZone("ctesiphon", 4, 5, false);', 'INTERIOR_ZONES.alexandria_polis?.spawn ? enterZone("alexandria_polis", INTERIOR_ZONES.alexandria_polis.spawn.x, INTERIOR_ZONES.alexandria_polis.spawn.y, false) : enterZone("alexandria", 10, 7, false);', 'new game after reset'),
    # 2026-12-13 (night, 2): at the boot, a journey not yet begun (at the crossing's place of arrival, no city cleared) starts on
    # the whole map of Alexandria, at its place of arrival next to the door of the crossing
    ('enterZone(state.zoneId || "ctesiphon", state.px ?? 4, state.py ?? 5, false);',
     '{const P=INTERIOR_ZONES.alexandria_polis;if(P&&P.spawn&&state.zoneId==="alexandria"&&state.px===10&&state.py===7&&!state.clearedNodes.length){state.zoneId="alexandria_polis";state.px=P.spawn.x;state.py=P.spawn.y;state.selectedNodeId="alexandria";}}'
     'enterZone(state.zoneId || "alexandria", state.px ?? 10, state.py ?? 7, false);', 'boot on the whole map'),
    ('"ctesiphon":"西へ向かうのか。ならば、君が誰から何を受け継いだのか、ここで聞かせてもらおう。"',
     '"ctesiphon":"西から戻ってきたのか。ならば、君が誰から何を受け継いだのか、ここで聞かせてもらおう。"', 'ctes challenge'),
    ("intro:'西へ向かう前に、君の教えがどこから来たのかを聞こう。地名と伝承を正しく語れるか。'",
     "intro:'西から戻った君の教えが、どこから来たのかを聞こう。地名と伝承を正しく語れるか。'", 'ctes intro'),
    ("label:'マニの教えを伝えるために、西へ向かう。'", "label:'マニの教えを伝えながら、ここまで旅をしてきた。'", 'ctes commission'),
    ("opening:'出発前の顔だね。荷は整っていても、気持ちはまだ忙しそうだ。宿を探しているなら、ここで話を聞こう。',label:'出発する旅人には、何と声をかける？',reply:'大きなことは言わないよ。「忘れ物はないか」くらいだ。遠い土地の話をする人ほど、足元の荷を忘れることがある。君も、急ぐ前に一度座っていくといい。'",
     "opening:'長い旅から着いた顔だね。荷はほどけても、気持ちはまだ忙しそうだ。宿を探しているなら、ここで話を聞こう。',label:'遠くから着いた旅人には、何と声をかける？',reply:'大きなことは言わないよ。「よく来た」くらいだ。遠い土地の話をする人ほど、足元の疲れを忘れることがある。君も、急ぐ前に一度座っていくといい。'", 'ctes innkeeper'),
    ("西へ向かうと聞いたが、誰かに伝えておきたいことはあるかい。", "西から来たと聞いたが、誰かに伝えておきたいことはあるかい。", 'ctes resident'),
    ("followup:'旅立つ人と話すと、私も普段見ているものを見直すよ。'", "followup:'旅をしてきた人と話すと、私も普段見ているものを見直すよ。'", 'ctes resident followup'),
    ("opening:'まだこの街にいるうちに、荷と体の具合を確かめておこう。西への道を急ぎたいのは分かるけれど。',label:'出発前に、どこを確かめればいい？'",
     "opening:'まだこの街にいるうちに、荷と体の具合を確かめておこう。長い道を来たのだから。',label:'着いたばかりで、どこを確かめればいい？'", 'ctes healer'),
    ('"reply":"エジプトへ向かうのか。長い旅になりそうだな。', '"reply":"東へ向かうのか。長い旅になりそうだな。', 'palmyra merchant'),
    ('titleEl.textContent = "西方への旅、その結び";', 'titleEl.textContent = "十三の町の旅、その結び";', 'end title'),
    ('ティグリス河畔から西方へ', 'ティグリス河畔の王都', 'ctes subtitle*'),
])
edit_module('learning-dialogues.js', [
    ('だが、王の火を守るのはわたしの務めだ。西へ向かう前に、君の言葉を確かめさせてもらおう。',
     'だが、王の火を守るのはわたしの務めだ。西から来た君の言葉を、確かめさせてもらおう。', 'kartir intro'),
    ('君は、誰から何を託されて西へ行く？」', '君は、誰から何を託されて、この都へ来た？」', 'kartir opening'),
    ("label: 'マニの教えを伝えるために、西へ向かう。'", "label: 'マニの教えを伝えながら、ここまで旅をしてきた。'", 'kartir commission'),
])
ROUTE_OLD = "const ROUTE = [['クテシフォン', 33.09, 44.58, 'l', 22], ['カルハー', 35.47, 44.4, 'l', -10], ['ドゥラ', 34.75, 40.73, 'r', -12], ['パルミラ', 34.55, 38.27, 'l', -12], ['アエラ', 29.53, 35.0, 'r', 0], ['ミュオス・ホルモス', 26.15, 34.24, 'r', 0], ['エレファンティネ', 24.09, 32.89, 'r', 6], ['パノポリス', 26.57, 31.75, 'r', 14], ['リュコポリス', 27.18, 31.18, 'r', -6], ['ケリス', 25.52, 29.1, 'l', 0], ['ナルムティス', 29.19, 30.64, 'l', 8], ['メンフィス', 29.85, 31.25, 'r', 4], ['ペルシウム', 31.04, 32.54, 'r', 4], ['アレクサンドリア', 31.2, 29.9, 'l', -14]];"
ROUTE_NEW = "const ROUTE = [['アレクサンドリア', 31.2, 29.9, 'l', -14], ['メンフィス', 29.85, 31.25, 'r', 4], ['ナルムティス', 29.19, 30.64, 'l', 8], ['ケリス', 25.52, 29.1, 'l', 0], ['リュコポリス', 27.18, 31.18, 'r', -6], ['パノポリス', 26.57, 31.75, 'r', 14], ['エレファンティネ', 24.09, 32.89, 'r', 6], ['ミュオス・ホルモス', 26.15, 34.24, 'r', 0], ['ペルシウム', 31.04, 32.54, 'r', 4], ['パルミラ', 34.55, 38.27, 'l', -12], ['ドゥラ', 34.75, 40.73, 'r', -12], ['カルハー', 35.47, 44.4, 'l', -10], ['クテシフォン', 33.09, 44.58, 'l', 22]];"
edit_module('prologue.js', [
    (ROUTE_OLD, ROUTE_NEW, 'route order'),
    ("const showMap = scene.k === 'mission';", "const showMap = scene.k === 'arrival';", 'map page'),
    ('aria-label="クテシフォンからアレクサンドリアまで、ゲームで訪ねる十三の町"', 'aria-label="アレクサンドリアからクテシフォンまで、ゲームで訪ねる十三の町"', 'map label'),
])
for old, new in [
        ('<p class="openingOverline">メソポタミアから、エジプトへ。</p>', '<p class="openingOverline">エジプトから、メソポタミアへ。</p>'),
        ('<span id="fieldSpeakerLabel">西方への旅</span>', '<span id="fieldSpeakerLabel">アッダーの旅</span>'),
        ('<p id="fieldDialogueText">西方へ。エジプトに至るまで。</p>', '<p id="fieldDialogueText">アレクサンドリアから、東へ。</p>'),
        ('<p>' + 'マニによって西方へ送り出された司教アッダーを主人公に、3世紀中葉のメソポタミア、シリア、エジプトを旅する歴史冒険ゲームです。宣教史が伝えるヴェー・アルダシールからの派遣を出発点に、旅の道筋と出会いを創作として描きます。' + '</p>', '<p>' + 'マニによって西方へ送り出された司教アッダーを主人公に、3世紀中葉のエジプト、シリア、メソポタミアを旅する歴史冒険ゲームです。宣教史が伝えるヴェー・アルダシールからの派遣とアレクサンドリアへの到達を背景に、アレクサンドリアから東へ向かう旅の道筋と出会いを創作として描きます。' + '</p>'),
        # the help page: only the paragraph in the page itself (the same sentence is a key of the dictionaries)
        ('<p>' + '選ばれた者の食事と聴聞者：アッダーは選ばれた者（エレクトス）として自分では実を摘まず、聴聞者から施されたメロンとキュウリを食べてHPを回復し、実に閉じ込められた光の粒子を解き放ちます（Sundermann, Encyclopaedia Iranica。アウグスティヌス『告白』3.10.18・『ファウストゥス駁論』5.10は、離反後の批判者としての証言）。創作の論戦相手は、勝つと聴聞者となって施しを差し出します。実在の人物は改宗させません。新しく始めた旅では、序章アニメーション「光と闇、そして使命」が、マニ教の世界観（二つの世界、最初の人と五つの光の元素、世界のしくみ、月と太陽の舟、選ばれた者と聴聞者、終末）と、マニがアッダーをエジプトへ送り、最後にアレクサンドリアで宣教させるという旅の目的を説明します（地図は実際の座標による。経路はゲームの旅程）。' + '</p>', '<p>' + '選ばれた者の食事と聴聞者：アッダーは選ばれた者（エレクトス）として自分では実を摘まず、聴聞者から施されたメロンとキュウリを食べてHPを回復し、実に閉じ込められた光の粒子を解き放ちます（Sundermann, Encyclopaedia Iranica。アウグスティヌス『告白』3.10.18・『ファウストゥス駁論』5.10は、離反後の批判者としての証言）。創作の論戦相手は、勝つと聴聞者となって施しを差し出します。実在の人物は改宗させません。新しく始めた旅では、序章アニメーション「光と闇、そして使命」が、マニ教の世界観（二つの世界、最初の人と五つの光の元素、世界のしくみ、月と太陽の舟、選ばれた者と聴聞者、終末）と、マニがアッダーを西へ送り、アッダーがやがて海を渡ってアレクサンドリアに着くまでを語り、旅がそこから東へ向かうことを説明します（地図は実際の座標による。経路はゲームの旅程）。' + '</p>')]:
    o, n = old.encode(), new.encode()
    if d.count(n) == 0:
        assert d.count(o) == 1, (old[:40], d.count(o))
        d = d.replace(o, n)

open(dst, 'wb').write(d)
print('story order: written', dst)
