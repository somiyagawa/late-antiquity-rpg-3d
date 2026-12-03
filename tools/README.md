# tools — 追加モジュールと英語版の道具

`mihr-rpg-3d.html` の中に入っている次のモジュールの元ファイルと、それを入れ直す・英語辞書を更新するための道具です。

| モジュール | 内容 | 元ファイル |
|---|---|---|
| history-conversations.js | 街と街道の語らい（歴史・思想の話題96題、街道の語り手） | modules/ |
| letter-relay.js | 書簡を預かる家を書簡の取次に（49軒・15種の書簡） | modules/ |
| pappos-companion.js | 旅の友パッポスの会話・ひと言・論戦での相談 | modules/ |
| furigana.js | 画面の漢字すべてへの振り仮名（入／切） | modules/ |
| kuromoji.js | 形態素解析器 kuromoji.js 0.1.2（Apache-2.0）。辞書を埋め込みから読むよう1か所改変 | modules/kuromoji.embedded.js |
| kuromoji-dict.js | IPADIC 辞書（約23 MB）。git に入れず、必要な時に作る | `modules/make_kuromoji_dict.py` |
| i18n.js | 日本語／English の表示切り替え | i18n/ |
| i18n-en.js | 英語辞書（日本語 → 英語、約12,300項目） | i18n/ |

kuromoji と IPADIC の利用条件は `third_party/kuromoji/`（LICENSE-2.0.txt、NOTICE.md）にあります。

## モジュールを入れ直す

単一HTMLを書き換える時は、必ずコピーに対して行い、書き戻す直前にディスク上のファイルが変わっていないことを `cmp` で確かめてください（Codex など別の書き手が同じファイルを書き換えることがあります）。

```sh
cp mihr-rpg-3d.html /tmp/base.html
python3 tools/insert_modules.py /tmp/base.html /tmp/out.html \
  i18n-en.js=tools/i18n/i18n-en.js i18n.js=tools/i18n/i18n.js
cmp -s mihr-rpg-3d.html /tmp/base.html && cp /tmp/out.html mihr-rpg-3d.html
```

`insert_modules.py` は、同名のモジュールがあれば置き換え、なければ `history-conversations.js` の直後に入れます。振り仮名を入れ直す時は、先に `python3 tools/modules/make_kuromoji_dict.py /tmp/kuromoji-dict.js` で辞書を作り、`kuromoji-dict.js=/tmp/kuromoji-dict.js kuromoji.js=tools/modules/kuromoji.embedded.js furigana.js=tools/modules/furigana.js` を渡します。

## 英語辞書を更新する

日本語の文章を足したり直したりすると、その部分は英語表示でも日本語のまま出ます。

1. 表示文字列を抜き出す：`python3 tools/i18n/extract.py mihr-rpg-3d.html tools/i18n`（`units.json` ができます）
2. 英語のない項目を分ける：`python3 tools/i18n/todo.py 3`（`todo_chunk1.json` …）
3. 各チャンクを `glossary.md` に従って英訳し、`todo_out1.json`（`{"id": "English"}`）として保存
4. 辞書に加える：`python3 tools/i18n/build_dict.py tools/i18n/i18n-en.js tools/i18n/todo_out1.json …`（日本語が残る訳や、`${…}` の数が合わない訳は報告して捨てます）
5. 上の手順で `i18n-en.js` を入れ直す

地名だけを手で足す時は `manual_places.json` のように `{日本語: 英語}` を書き、`i18n-en.js` の辞書に加えます。

## 英語表示の仕組み（i18n.js）

- 画面の文字（テキスト、title・aria-label など）、ページ題、キャンバスに描く文字を、表示の時に辞書で置き換えます。元の日本語は残るので、日本語に戻すと元どおりです。
- 1行ごとに「完全一致 → `${…}` を含む文型 → 既知の断片の組み合わせ」の順で探し、1行全体を訳せない時はその行を日本語のままにします。
- 録音済みの音声は日本語のままです（台詞の本文は日本語のまま保たれ、音声と対応します）。英語表示では振り仮名を付けず、タイトルのロゴを英語の文字に差し替えます。
