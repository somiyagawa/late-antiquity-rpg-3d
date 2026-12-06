# tools/hiero — 神殿の浮彫と碑文

`mihr3d-engine.js` の中の浮彫を描く部分（`relief-painter-v2.js`）の元ファイルです。

| ファイル | 内容 |
|---|---|
| texts.py | 碑文の本文。王名（即位名 T・誕生名 E）、称号と決まり文句、神々の名と形容辞を Manuel de Codage で書く |
| mdc.py | Manuel de Codage の読み取り（`-` 連続、`:` 上下、`*` 左右、`&` 合字、`<` `>` カルトゥーシュ） |
| gen.py | 本文を組み、使う文字の輪郭を Noto Sans Egyptian Hieroglyphs から取り出して `hiero-data.js` を作る |
| hiero.js | 方形組み・縦書きと横書き・左右反転・カルトゥーシュの描画 |
| figures.js | 人物像（18方眼の比例。立像・奉献・礼拝・打擲・座像・ミイラ形・跪く捕虜、冠と神々の頭） |
| scenes.js | 場面（オベリスクの面、塔門の打擲図、カデシュの戦い、奉献の段、ナイルの神々、門の脇柱、翼のある日輪、門の書、コム・エル＝シュカーファ）と、神殿ごとの王と神の割り当て（`MH_RELIEF_SITES`） |
| build.sh | 上をまとめて `tools/patches/relief-painter-v2.js` を作る |

## 作り直す

```sh
npm install @fontsource/noto-sans-egyptian-hieroglyphs   # 一度だけ。フォントは git に入れません
pip install fonttools
sh tools/hiero/build.sh node_modules/@fontsource/noto-sans-egyptian-hieroglyphs/files/noto-sans-egyptian-hieroglyphs-egyptian-hieroglyphs-400-normal.woff
cp mihr-rpg-3d.html /tmp/base.html
python3 tools/patches/patch_real_reliefs.py /tmp/base.html /tmp/out.html
cmp -s mihr-rpg-3d.html /tmp/base.html && cp /tmp/out.html mihr-rpg-3d.html
```

## 史料に基づく部分と、そうでない部分

- **王名**は、J. von Beckerath, *Handbuch der ägyptischen Königsnamen*（第2版 1999）の番号と、そこに挙がる出典（Lepsius, *Denkmäler*／Kitchen, *Ramesside Inscriptions*／Calverley, *The Temple of King Sethos I at Abydos* など）で確かめられる書き方から選びました。照合には pharaoh.se の一覧を使っています。各王の出典は `texts.py` の `src` にあります。Unicode にない文字を含む書き方は使っていません（そのためプトレマイオス3世・4世・12世は誕生名だけです）。
- アビュドスのセティ1世の誕生名は、セト神の文字を避けてオシリスの像とイシスの結び目で書く、この神殿の書き方です。
- ローマ皇帝は「アウトクラトール」と個人名の二つの枠で書き、名前が入らなかった枠は「ペル・アア（ファラオ）」とします。デンデラなどで実際に見られる書き方です。コム・エル＝シュカーファの墓は、文字を入れる枠が空のまま残っているので、空のままにしています。
- **称号と決まり文句**（上下エジプト王・二国の主・ラーの息子・冠の主・生命を与えられた者、神の言葉「私はあなたに…を与える」、奉献の題）は神殿の壁の定型文です。どの壁のどの位置にどの文があるかまでは写していません。
- **場面**は、壁ごとの主題（塔門＝敵を打つ王、ルクソール塔門＝カデシュの戦い、壁面＝奉献の段）に合わせた典型的な構図です。個々の石材の図像の写しではありません。カデシュの場面の下の文は『報告文』の書き出し（治世5年、夏季第3月9日）と王名の繰り返しで、本文全体ではありません。
- **オベリスク**は、鷹と宮殿正面の枠に入れたホルス名、即位名、誕生名、奉献文（「彼はその父…のために記念物として造った」）を各面に1列で刻みます。ルクソールはラメセス2世（カー・ネケト・メリ・マアト。現在パリにある1本の北面中央の列の書き方）、カルナクはトトメス1世（第4塔門前の1本）、ヘリオポリスはセンウセレト1世（アンク・メスウト）です。実物の各面の全文ではありません。
- **神殿ごとの王と神**は Porter & Moss, *Topographical Bibliography* と各神殿の奉献碑文に基づく割り当てです（`scenes.js` の `MH_RELIEF_SITES`）。
- **ギリシア語・ラテン語の碑文**（`scenes.js` の `MH_INSCRIPTIONS` と場面 `inscription`）は、見出しだけを本文どおりに刻みます。いま入っているのはアンキュラ神殿の『神君アウグストゥスの業績録』で、ギリシア語の見出し（外壁、21 m × 1.38 m、19欄）とラテン語の見出し（前室の左右の壁、各およそ 4 m × 2.70 m、3欄ずつ）です。本文の文字は実物で 2〜3 cm しかなく、この解像度では描けないので、欄ごとの罫線で表しています。見出しの字は読めるように実物より大きくしてあり、ラテン語見出しの改行位置は石のとおりではありません。本文は Loeb 版（Shipley 1924）と Cooley 2009 で確かめました。
- **王ではない人の奉献**：`MH_RELIEF_SITES` の項目に `priest: true` を付けると、奉献の段の捧げる人が、冠のない長い腰布の神官になり、王名の枠を書きません（トゥナ・エル＝ゲベルのペトシリスの墓）。神の前の文は「〜の言葉」と神名だけです。ペトシリス本人の伝記碑文は写していません。
- **玉座の側面**（場面 `sematawy`）は、二柱のナイルの神が南北の植物を結ぶ「二国の統一」の図と王名です。メムノンの巨像の玉座に使っています。訪問者の落書き（ギリシア語・ラテン語、100点余り）は字が小さいので、北の像の脚に罫線で示すだけです。

## 文字の輪郭

Noto Sans Egyptian Hieroglyphs（© 2022 The Noto Project Authors、SIL Open Font License 1.1）の輪郭を、使う約150字だけ取り出しています。ライセンスは `tools/third_party/noto-egyptian-hieroglyphs/` にあります。
