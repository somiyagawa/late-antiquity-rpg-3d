# Sahidic Coptic Glossary (`cop` — Ⲧⲙⲛ̄ⲧⲣⲙ̄ⲛ̄ⲕⲏⲙⲉ ⲛ̄ⲥⲁϩⲓⲇ)
# For 古代末期エジプト・メソポタミア冒険RPG (Late Antiquity RPG)

Setting: 240s–270s AD (Roman Egypt, Syria, Mesopotamia, and the Sasanian Empire).
Dialect & Register: Authentic, clear, scholarly **Sahidic Coptic** (standard Classical Sahidic of Crum *A Coptic Dictionary* & Layton *A Coptic Grammar*, as attested in Nag Hammadi, Pachomian/Shenoutean texts, and Upper Egyptian Manichaean circles).

## Script & Orthography Rules (CRITICAL!)
1. **PURE UNICODE COPTIC BLOCK ONLY**: Always use true Coptic Unicode codepoints `U+2C80–U+2CFF` (`Ⲁⲁ Ⲃⲃ Ⲅⲅ Ⲇⲇ Ⲉⲉ Ⲋⲋ Ⲍⲍ Ⲏⲏ Ⲑⲑ Ⲓⲓ Ⲕⲕ Ⲗⲗ Ⲙⲙ Ⲛⲛ Ⲝⲝ Ⲟⲟ Ⲡⲡ Ⲣⲣ Ⲥⲥ Ⲧⲧ Ⲩⲩ Ⲫⲫ Ⲭⲭ Ⲯⲯ Ⲱⲱ`) plus the 6 Sahidic Demotic-derived letters (`Ϣϣ Ϥϥ Ϩϩ Ϫϫ Ϭϭ Ϯϯ`).
2. **SAHIDIC DIALECT STRICTLY**: Use `ϩ` (hori) — NEVER Bohairic `ϧ` (khai). Use Sahidic grammar (`ⲙⲛ̄`, `ⲛ̄ⲧⲉ`, `ϩⲛ̄`, `ⲉⲧⲃⲉ`, `ϫⲉ`, `ⲡⲉ/ⲧⲉ/ⲛⲉ`, `ⲁϥ-`, `ϥ-`, `ⲛⲁ-`, `ⲙ̄ⲡⲉ-`, `ⲧⲙ̄-`), and use standard Sahidic supralinear stroke `̄` (U+0304) on syllabic consonants (`ⲙ̄`, `ⲛ̄`, `ⲣ̄`, `ⲗ̄`, `ⲧ̄`, `ⲕ̄`, `ⲥ̄`, `ⲡ̄`, `ⲃ̄`).
3. **NEVER use Greek Unicode letters (`α-ω`, `Α-Ω`) inside Coptic text** — even Greek loanwords in Coptic MUST be written in Coptic Unicode (`ⲡⲟⲗⲓⲥ`, `ⲅⲛⲱⲥⲓⲥ`, `ⲉⲡⲓⲥⲧⲟⲗⲏ`, `ⲁⲡⲟⲥⲧⲟⲗⲟⲥ`, `ⲫⲓⲗⲟⲥⲟⲫⲟⲥ`, `ϩⲓⲥⲧⲟⲣⲓⲁ`, `ⲉⲕⲕⲗⲏⲥⲓⲁ`).
4. **Preserve ALL placeholders, numbers, symbols, and historical distinctions strictly**:
   - Keep `${0}`, `${1}`, `${2}`, `{to}`, `{from}`, `{s}` verbatim with identical count and names!
   - Keep Arabic numerals, Latin scholarly identifiers/URLs/stats (`HP`, `SP`, `PP`, `Lv.`, `3D`, `ON`, `OFF`, `ŠKZ`, `Wikipedia, ...`), and UI icons (`◇ ★ ✓ · / → — …`).
   - ZERO Japanese characters (`[ぁ-ゖァ-ヺ一-鿿々]`) may remain in ANY translated string!
   - Keep the distinction between attested historical sources and invented game content crystal clear:
     - 史料 / 〔史料〕 → `Ⲛⲙⲛ̄ⲧⲙⲛ̄ⲧⲣⲉ` / `[Ⲙⲛ̄ⲧⲙⲛ̄ⲧⲣⲉ]`
     - 〔後の歴史〕 → `[Ⲑⲓⲥⲧⲟⲣⲓⲁ ⲙⲛ̄ⲛ̄ⲥⲱⲥ]`
     - 出典 → `Ⲡⲏⲅⲏ` / `Ⲙⲛ̄ⲧⲙⲛ̄ⲧⲣⲉ`
     - 創作（ゲーム用） → `ⲡⲗⲁⲥⲙⲁ ⲙ̄ⲡⲥⲱⲃⲉ`
     - 創作の人物 → `ⲣⲱⲙⲉ ⲙ̄ⲡⲗⲁⲥⲙⲁ`
     - 想像図 / 復元図 → `ϩⲓⲕⲱⲛ ⲙ̄ⲙⲉⲉⲩⲉ` / `ⲁⲛⲁⲡⲗⲁⲥⲓⲥ`
     - 推定 → `ⲕⲁⲧⲁ ⲟⲩⲙⲉⲉⲩⲉ`
     - 不確実 / 諸説 → `ⲛϥ̄ⲟⲩⲟⲛϩ̄ ⲁⲛ ⲉⲃⲟⲗ` / `ϩⲉⲛⲅⲛⲱⲙⲏ ⲉⲩϣⲟⲃⲉ`

## Fixed Terms (Canonical Sahidic Coptic)
| Japanese | English | Sahidic Coptic (`cop`) |
|---|---|---|
| アッダー / マル・アッダー | Addā / Mar Addā | Ⲁⲇⲇⲁ / Ⲙⲁⲣ Ⲁⲇⲇⲁ |
| マニ / マニさま | Mani / Master Mani | Ⲙⲁⲛⲓ / Ⲡⲥⲁϩ Ⲙⲁⲛⲓ |
| パッティーグ / マル・パッティーグ | Pattig / Mar Pattig | Ⲡⲁⲧⲧⲓⲅ / Ⲙⲁⲣ Ⲡⲁⲧⲧⲓⲅ |
| パッポス（赤・青・緑） | Pappos (Red / Blue / Green) | Ⲡⲁⲡⲡⲟⲥ (Ⲉⲧⲧⲣⲉϣⲣⲱϣ / Ⲛ̄ⲕⲩⲁⲛⲟⲩⲛ / Ⲉⲧⲟⲩⲉⲧⲟⲩⲱⲧ) |
| マニ教 / マニ教徒 | Manichaeism / Manichaean(s) | Ⲙⲁⲛⲓⲭⲁⲓⲥⲙⲟⲥ / Ⲙⲁⲛⲓⲭⲁⲓⲟⲥ |
| 光の使徒 | Apostle of Light | Ⲡⲁⲡⲟⲥⲧⲟⲗⲟⲥ ⲙ̄ⲡⲟⲩⲟⲉⲓⲛ |
| 聴聞者 | Hearer(s) | Ⲕⲁⲧⲏⲭⲟⲩⲙⲉⲛⲟⲥ / Ⲣⲉϥⲥⲱⲧⲙ̄ |
| 選ばれた者 | the Elect | Ⲛⲉⲧⲥⲟⲧⲡ̄ |
| 光の教え | teaching of Light | Ⲧⲉⲥⲃⲱ ⲙ̄ⲡⲟⲩⲟⲉⲓⲛ |
| 宣教 / 西方への旅 | mission / journey west | Ⲁⲡⲟⲥⲧⲟⲗⲏ / Ⲡⲙⲟⲟϣⲉ ⲉⲡⲉⲙⲛ̄ⲧ |
| サーサーン朝 | Sasanian Empire | Ⲧⲙⲛ̄ⲧⲣ̄ⲣⲟ ⲛ̄ⲛ̄ⲥⲁⲥⲁⲛⲓⲇⲏⲥ |
| 王の中の王 | King of Kings | Ⲡⲣ̄ⲣⲟ ⲛ̄ⲛ̄ⲣ̄ⲣⲱⲟⲩ |
| ゾロアスター教 / 祭司 | Zoroastrianism / priest | Ⲍⲱⲣⲟⲁⲥⲧⲣⲓⲥⲙⲟⲥ / ⲟⲩⲏⲏⲃ |
| エルカサイ派 | Elchasaites | Ⲛⲉⲗⲭⲁⲥⲁⲓⲧⲏⲥ |
| 都市ボス | City Boss | Ⲡⲁⲣⲭⲱⲛ ⲛ̄ⲧⲡⲟⲗⲓⲥ |
| 調査印 | Survey Seal | Ⲧⲉⲥⲫⲣⲁⲅⲓⲥ ⲙ̄ⲡϣⲓⲛⲉ |
| 論戦 | Debate | Ⲧⲇⲓⲁⲗⲉⲝⲓⲥ / Ⲡⲁⲅⲱⲛ ⲛ̄ϣⲁϫⲉ |
| 論点 / 第1問 | Point / Question 1 | Ⲍⲏⲧⲏⲙⲁ / Ⲡϣⲓⲛⲉ 1 |
| 論勢 | Argument | Ⲧϭⲟⲙ ⲙ̄ⲡϣⲁϫⲉ |
| 霊知 | Gnosis | Ⲡⲥⲟⲟⲩⲛ / Ⲅⲛⲱⲥⲓⲥ |
| 連続正解 | Streak | Ⲛϣⲁϫⲉ ⲉⲧⲥⲟⲩⲧⲱⲛ ⲉⲩⲟⲩⲏϩ |
| 知識 / 知識ポイント / 知識P | Knowledge / Knowledge Points / KP | Ⲡⲥⲟⲟⲩⲛ / Ⲛϣⲓ ⲙ̄ⲡⲥⲟⲟⲩⲛ / ϢⲤ |
| 資料収集券 | Source Pass | Ⲡⲭⲁⲣⲧⲏⲥ ⲛ̄ⲙⲛ̄ⲧⲙⲛ̄ⲧⲣⲉ |
| 旅の手帳 | Travel Journal | Ⲡϫⲱⲱⲙⲉ ⲛ̄ⲧⲉϩⲓⲏ |
| 旅の友 | travel companion | Ⲡϣⲃⲏⲣ ⲛ̄ⲧⲉϩⲓⲏ |
| 書簡を預かる家 / 家人 | Letter House / housekeeper | Ⲡⲏⲓ ⲛ̄ⲛⲉⲡⲓⲥⲧⲟⲗⲏ / Ⲡⲣⲙ̄ⲛ̄ⲏⲓ |
| 旅人の宿 / 宿の主人 | Travellers' Inn / innkeeper | Ⲡⲡⲁⲛⲇⲟⲭⲉⲓⲟⲛ / Ⲡⲡⲁⲛⲇⲟⲭⲉⲩⲥ |
| 探索 / 地図 / メニュー | Explore / Map / Menu | Ϣⲓⲛⲉ / Ⲭⲁⲣⲧⲏⲥ / Ⲡⲓⲛⲁⲝ |
| 周辺案内 / 全景 | Area Guide / Overview | Ⲡⲣⲉϥϫⲓⲙⲟⲉⲓⲧ ⲙ̄ⲡⲙⲁ / Ⲡⲁⲛⲟⲣⲁⲙⲁ |
| 目的地へ | Go to objective | Ⲉⲡⲙⲁ ⲙ̄ⲡϣⲓⲛⲉ |
| 序章 / 終章 | Prologue / Finale | Ⲡⲣⲟⲗⲟⲅⲟⲥ / Ⲑⲁⲏ ⲙ̄ⲡϣⲁϫⲉ |
| ヒント / 技・道具 | Hint / Skills & Items | Ⲧⲙⲁⲉⲓⲛ / Ⲛⲧⲉⲭⲛⲏ ⲙⲛ̄ ⲛ̄ⲥⲕⲉⲩⲏ |
| 全文 / 読み上げ / 声を聞く | Full text / Read aloud / Listen | Ⲡϣⲁϫⲉ ⲧⲏⲣϥ̄ / Ⲱϣ ⲉⲃⲟⲗ / Ⲥⲱⲧⲙ̄ |
| 信頼 / 履歴 | Trust / Log | Ⲡⲓⲥⲧⲓⲥ / Ⲛⲉⲛⲧⲁⲩϣⲱⲡⲉ |
| 会話を終える / ほかの話をする | End conversation / Other topics | Ⲕⲱ ⲉⲃⲟⲗ ⲙ̄ⲡϣⲁϫⲉ / Ⲕⲉϣⲁϫⲉ |
| アウレウス金貨 / ディーナール金貨 | aureus / dinar | ϩⲟⲗⲟⲕⲟⲧⲧⲓⲛⲟⲥ ⲛ̄ⲛⲟⲩⲃ / ⲇⲏⲛⲁⲣⲓⲟⲛ ⲛ̄ⲛⲟⲩⲃ |
| 自動保存 | autosave | ϩⲁⲣⲉϩ ⲙⲁⲩⲁⲁϥ |

## Canonical Sahidic Coptic Toponyms & Proper Names
- **Egypt & Nile**: `Ⲕⲏⲙⲉ` (Egypt), `Ⲡⲓⲉⲣⲟ` (the Nile), `Ⲧⲙⲛ̄ⲧⲣⲙ̄ⲛ̄ⲕⲏⲙⲉ` (Egyptian/Coptic).
- **13 Cities**: `Ⲕⲧⲏⲥⲓⲫⲱⲛ` (Ctesiphon), `Ⲃⲉⲏ-Ⲁⲣⲇⲁϣⲓⲣ` (Veh-Ardashir), `Ⲕⲁⲣⲭⲁ` / `Ⲕⲓⲣⲕⲟⲩⲕ` (Karkha), `Ⲇⲟⲩⲣⲁ Ⲉⲩⲣⲱⲡⲟⲥ` (Dura-Europos), `Ⲡⲁⲗⲙⲩⲣⲁ` / `Ⲑⲁⲇⲙⲟⲣ` (Palmyra), `Ⲙⲩⲟⲥ Ϩⲟⲣⲙⲟⲥ` (Myos Hormos), `Ⲓⲏⲃ` (Elephantine), `Ϣⲙⲓⲛ` (Panopolis), `Ⲥⲓⲟⲟⲩⲧ` (Lycopolis), `Ⲕⲉⲗⲗⲉ` (Kellis), `Ⲛⲁⲣⲙⲟⲩⲑⲓⲥ` (Narmouthis), `Ⲙⲛ̄ϥⲉ` / `Ⲥⲁⲕⲕⲁⲣⲁ` (Memphis), `Ⲡⲉⲣⲉⲙⲟⲩⲛ` (Pelusium), `Ⲣⲁⲕⲟⲧⲉ` (Alexandria).
- **Other Egyptian & Mediterranean Sites**: `Ⲡⲉⲙϫⲉ` (Oxyrhynchus), `Ϣⲙⲟⲩⲛ` (Hermopolis), `Ⲛⲏ` / `Ⲑⲏⲃⲁⲓⲥ` (Thebes), `Ⲁⲛⲧⲓⲛⲟⲟⲩ` (Antinoopolis), `Ⲉⲃⲱⲧ` (Abydos), `Ⲛⲓⲧⲉⲛⲧⲱⲣⲓ` (Dendera), `Ⲁⲧⲃⲱ` (Edfu), `Ⲡⲓⲗⲁⲕ` (Philae), `Ϣⲓⲏⲧ` (Scetis), `Ⲡⲉⲓⲟⲙ` (Fayum), `Ⲥⲟⲩⲁⲛ` (Aswan/Syene), `Ⲃⲉⲣⲉⲛⲓⲕⲏ` (Berenike), `Ⲥⲓⲟⲩⲁ` (Siwa), `Ⲁⲛⲧⲓⲟⲭⲉⲓⲁ` (Antioch), `Ⲕⲁⲓⲥⲁⲣⲓⲁ` (Caesarea), `Ⲁⲓⲗⲓⲁ Ⲕⲁⲡⲓⲧⲱⲗⲓⲛⲁ` (Aelia Capitolina), `Ⲑⲓⲉⲣⲟⲩⲥⲁⲗⲏⲙ` (Jerusalem), `Ⲡⲉⲧⲣⲁ` (Petra), `Ⲉⲇⲉⲥⲥⲁ` (Edessa), `Ⲛⲓⲥⲓⲃⲓⲥ` (Nisibis), `Ⲉⲫⲉⲥⲟⲥ` (Ephesus), `Ⲡⲉⲣⲅⲁⲙⲟⲛ` (Pergamon), `Ⲥⲙⲩⲣⲛⲁ` (Smyrna), `Ϩⲣⲱⲙⲏ` (Rome), `Ⲁⲑⲏⲛⲁⲓ` (Athens), `Ⲕⲁⲣⲭⲏⲇⲱⲛ` (Carthage), `Ⲙⲉⲣⲟⲏ` (Meroe), `Ⲁⲝⲱⲙⲏ` (Aksum).
- **Monuments & Figures**: `Ⲥⲉⲣⲁⲡⲉⲓⲟⲛ`, `Ⲙⲟⲩⲥⲉⲓⲟⲛ`, `Ⲫⲁⲣⲟⲥ`, `Ⲥⲁⲡⲱⲣⲏⲥ 1`, `Ⲁⲣⲇⲁϣⲓⲣ 1`, `Ⲕⲁⲣⲧⲓⲣ`, `Ⲡⲗⲱⲧⲓⲛⲟⲥ`, `Ⲡⲟⲣⲫⲩⲣⲓⲟⲥ`, `Ⲱⲣⲓⲅⲉⲛⲏⲥ`, `Ⲇⲓⲟⲛⲩⲥⲓⲟⲥ`, `Ⲍⲱⲥⲓⲙⲟⲥ`, `Ⲕⲩⲡⲣⲓⲁⲛⲟⲥ`, `Ⲉⲩⲥⲉⲃⲓⲟⲥ`, `Ⲥⲧⲣⲁⲃⲱⲛ`, `Ϩⲏⲣⲟⲇⲟⲧⲟⲥ`, `Ⲁⲛⲧⲱⲛⲓⲟⲥ`, `Ⲡⲁⲭⲱⲙⲓⲟⲥ`, `Ⲟⲩⲥⲓⲣⲉ` (Osiris), `Ⲏⲥⲉ` (Isis), `Ⲥⲉⲣⲁⲡⲓⲥ`, `Ⲁⲙⲟⲩⲛ` (Amun), `Ⲭⲛⲟⲩⲙ`, `Ⲥⲟⲩⲭⲟⲥ`.
- **1-char direction/colour/status markers**: 北 `Ⲙ` (`ⲙϩⲓⲧ`), 南 `Ⲣ` (`ⲣⲏⲥ`), 東 `Ⲉ` (`ⲉⲓⲉⲃⲧ`), 西 `Ⲁ` (`ⲉⲙⲛ̄ⲧ`), 対 `ⲞⲨⲂⲈ`, 赤 `Ⲧⲣⲉϣ`, 青 `Ⲕⲩⲁⲛ`, 緑 `Ⲟⲩⲱⲧ`, 済 `Ⲁϥϫⲱⲕ`, 宿 `Ⲡⲁⲛ.`, 殿 `Ⲣ̄ⲡⲉ`, 書 `Ϫⲱⲱ.`, 話 `Ϣⲁϫ.`, 門 `Ⲣⲟ`.
