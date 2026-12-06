#!/usr/bin/env python3
"""Patch battle quiz layout so furigana (<ruby>) never causes question/choice clipping.

Fixes:
1. #papposAdviceBtn.hidden was rendered as an empty 44x40 box because
   `#viewBattle .battleQuestionTools button { display: inline-flex }` overrode `.hidden`.
2. `.battleQuestionTools` wrapped into 2 rows (100-113px tall) and `#quizProgressBadge`
   stacked 3 lines (57px tall), crushing `#quizQuestionText` down to 6-16px height on
   laptop (1280x600 / 1024x580) and mobile viewports so `overflow: hidden` clipped off
   all kanji/question text and left ONLY the top `<rt>` furigana row visible.
3. `#viewBattle` fixed `58% / 42%` (and compact `270px`) row split starved `#battleDeck`
   on shorter screens; now `#battleDeck` keeps enough height for toolbar + full ruby
   question + 2x2 choices while `#quizQuestionText` never clips mid-line.
4. `.choice-btn` height and line-height account for `<ruby>` `<rt>` height and
   `syncBattleViewport()` tolerates minor ruby ascender overhang (`+6` px) instead of
   falsely flagging 2-line choices as truncated.
"""
import sys

MARKER = "/* V25_QUIZ_FURIGANA_LAYOUT */"

ANCHOR_CSS = """/* スタンプは舞台上部（人物の頭上）に */
.v10Stamp{top:30%}
@media(max-width:767px){.v10Stamp{top:77%}.v10StampMain{font-size:34px}.v10StampSub{font-size:12px}}"""

PATCH_CSS = ANCHOR_CSS + """
""" + MARKER + """
/* Hide hidden toolbar buttons (e.g. #papposAdviceBtn.hidden) despite button display rule */
#viewBattle .battleQuestionTools button.hidden,
#viewBattle .battleQuestionTools [hidden]{display:none!important}
/* Keep battle toolbar single-row and compact so it never crushes the question text */
#viewBattle .battleQuestionTools{flex-wrap:nowrap!important;min-height:34px;gap:6px;overflow-x:auto;scrollbar-width:none}
#viewBattle .battleQuestionTools::-webkit-scrollbar{display:none}
#viewBattle .battleQuestionTools .battleProgressGroup{flex:1 1 auto;min-width:0;gap:8px;flex-wrap:nowrap}
#viewBattle #quizProgressBadge{flex-direction:row;align-items:baseline;gap:7px;padding-right:8px;line-height:1.4}
#viewBattle .battleQuestionTools button,#viewBattle #questionHintBtn{min-width:auto;min-height:34px;height:34px;padding:4px 9px;font-size:12px;line-height:1.25}
/* Never starve #battleDeck on laptop or mobile heights; give ruby-safe room to questions and choices */
#viewBattle.battleView{grid-template-rows:minmax(140px,1fr) minmax(min(305px,58%),44%)!important}
#viewBattle #battleDeck{padding:10px clamp(16px,3vw,40px)!important}
#viewBattle #quizCard{gap:8px}
#viewBattle .battleQuestionArea{gap:6px}
#viewBattle #quizQuestionText{display:block!important;-webkit-line-clamp:unset!important;overflow-y:auto!important;overflow-x:hidden;overscroll-behavior:contain;scrollbar-width:thin;max-height:none!important;min-height:2.4em;padding-top:.28em;font-size:clamp(16px,1.55vw,22px);line-height:1.95!important}
#viewBattle #quizChoicesGrid{grid-auto-rows:minmax(58px,1fr);max-height:172px;gap:8px}
#viewBattle #quizChoicesGrid .choice-btn{min-height:58px;max-height:82px;padding:7px 12px;gap:10px;font-size:14.5px;line-height:1.8}
#viewBattle #quizChoicesGrid .choice-btn>span:last-child{line-height:1.85;max-height:3.85em;padding-top:.22em;-webkit-line-clamp:2}
/* Feedback phase: ruby-safe question & answer lines (no mid-line slicing leaving orphan furigana) */
#viewBattle[data-battle-phase="feedback"] #quizQuestionText{display:block!important;-webkit-line-clamp:unset!important;overflow-y:auto!important;max-height:4.2em!important;min-height:2.1em;font-size:clamp(15px,1.3vw,19px)!important;line-height:1.9!important;padding-top:.22em}
#viewBattle #correctAnswerText{display:block;-webkit-line-clamp:unset;overflow:visible;line-height:1.9;padding-top:.2em}
#viewBattle #selectedAnswerText{display:block;-webkit-line-clamp:unset;overflow:visible;line-height:1.85;padding-top:.15em}
@media(min-width:768px) and (max-height:760px){
 #viewBattle[data-battle-phase="feedback"] #quizQuestionText{max-height:2.15em!important}
}
@media(max-width:767px){
 #viewBattle.battleView{grid-template-rows:minmax(130px,38%) minmax(min(320px,62%),1fr)!important}
 #viewBattle #battleDeck{padding:8px 12px!important}
 #viewBattle .battleQuestionTools{min-height:36px;gap:5px}
 #viewBattle .battleQuestionTools .battleProgressGroup{flex:0 0 auto}
 #viewBattle #quizProgressBadge{gap:5px;padding-right:4px}
 #viewBattle .battleQuestionTools button,#viewBattle #questionHintBtn{min-height:36px;height:36px;padding:4px 8px;font-size:11px}
 #viewBattle #quizQuestionText{font-size:16px;line-height:1.95!important}
 #viewBattle #quizChoicesGrid{grid-auto-rows:minmax(58px,1fr);max-height:148px;gap:7px}
 #viewBattle #quizChoicesGrid .choice-btn{min-height:58px;max-height:70px;padding:6px 9px;gap:8px;font-size:13px;line-height:1.7}
 #viewBattle #quizChoicesGrid .choice-btn>span:last-child{line-height:1.78;max-height:3.75em;padding-top:.2em}
}
@media(max-width:767px) and (max-height:650px){
 #viewBattle.battleView{grid-template-rows:minmax(115px,1fr) minmax(min(305px,66%),66%)!important}
 #viewBattle #quizChoicesGrid{grid-auto-rows:minmax(56px,1fr);max-height:136px;gap:6px}
 #viewBattle #quizChoicesGrid .choice-btn{min-height:56px;max-height:64px;padding:5px 8px;gap:7px;font-size:12.5px}
 #viewBattle #quizChoicesGrid .choice-btn>span:last-child{line-height:1.72;max-height:3.55em;padding-top:.18em}
}
@media(max-height:540px) and (min-width:600px) and (orientation:landscape){
 #viewBattle.battleView{grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);grid-template-rows:minmax(0,1fr)!important}
 #viewBattle #quizQuestionText{font-size:15.5px;line-height:1.9!important}
 #viewBattle #quizChoicesGrid{grid-auto-rows:minmax(56px,1fr);max-height:140px}
 #viewBattle #quizChoicesGrid .choice-btn{min-height:56px;max-height:66px;padding:5px 8px;font-size:13px}
 #viewBattle #quizChoicesGrid .choice-btn>span:last-child{line-height:1.75;max-height:3.65em;padding-top:.18em}
}"""

ANCHOR_JS = "const text=btn.querySelector('span:last-child');const truncated=!!text&&text.scrollHeight>text.clientHeight+1;"
PATCH_JS = "const text=btn.querySelector('span:last-child');const truncated=!!text&&text.scrollHeight>text.clientHeight+6;"


def main():
    if len(sys.argv) != 3:
        sys.exit("Usage: patch_quiz_furigana_layout.py <in.html> <out.html>")
    src_path, out_path = sys.argv[1], sys.argv[2]
    with open(src_path, "r", encoding="utf-8") as f:
        s = f.read()

    if MARKER in s:
        # Replace existing V25 block cleanly if re-run
        import re
        s = re.sub(
            r"\n/\* V25_QUIZ_FURIGANA_LAYOUT \*/.*?(?=\n\n/\* The compatible renderer|\n</style>)",
            "",
            s,
            count=1,
            flags=re.S,
        )

    c_css = s.count(ANCHOR_CSS)
    if c_css != 1:
        sys.exit(f"ERROR: CSS anchor matched {c_css} times (expected 1)")
    s = s.replace(ANCHOR_CSS, PATCH_CSS, 1)

    if PATCH_JS not in s:
        c_js = s.count(ANCHOR_JS)
        if c_js != 1:
            sys.exit(f"ERROR: JS anchor matched {c_js} times (expected 1)")
        s = s.replace(ANCHOR_JS, PATCH_JS, 1)

    with open(out_path, "w", encoding="utf-8") as f:
        f.write(s)
    print(f"Patched quiz furigana layout -> {out_path} ({len(s):,} chars)")


if __name__ == "__main__":
    main()
