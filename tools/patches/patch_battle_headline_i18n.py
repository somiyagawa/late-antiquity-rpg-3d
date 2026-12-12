#!/usr/bin/env python3
"""The line shown after a correct answer stayed Japanese in English, Koine and Coptic (2026-12-13).

  python3 tools/patches/patch_battle_headline_i18n.py IN.html OUT.html     (after patch_mani_flashback.py)

The line was one string glued from up to six pieces, e.g.
  「論拠を示す」 相手の論勢 −56 初回正解の旅費：アウレウス金貨＋1。
and the translator could not split it. It is now drawn as separate spans (the move, its effect, 「有効な論拠」,
the level-up, the first-answer coin, the red Pappos's support), each of which the dictionary already
translates on its own; the separators between them are Japanese in Japanese and ": ", " · ", " / " otherwise,
and follow a language switch. The Japanese line itself is unchanged, and no dictionary entry is added.
Running it on its own output changes nothing. Translations: battle-headline-i18n.json.
"""
import sys
src, dst = sys.argv[1:]
d = open(src, 'rb').read()


def module(name):
    tag = ('<script data-offline-module="%s">' % name).encode()
    assert d.count(tag) == 1, name
    a = d.index(tag) + len(tag); b = d.index(b'</script>', a)
    return a, b, d[a:b].decode('utf-8')


def swap(js, old, new, label):
    if new in js:
        return js
    assert js.count(old) == 1, (label, js.count(old))
    return js.replace(old, new)


a, b, g = module('game.js')
g = swap(g,
         'b.lastResultHeadline = `「${mv.name}」 ${pressureText}${isSuper ? "・有効な論拠" : ""}${lvText}${coinReward}${companionSupport}`;\n',
         'b.lastResultHeadline = `「${mv.name}」 ${pressureText}${isSuper ? "・有効な論拠" : ""}${lvText}${coinReward}${companionSupport}`;\n'
         '        b.lastResultParts = [["", "", `「${mv.name}」`], [" ", ": ", pressureText], ["・", " · ", isSuper ? "有効な論拠" : ""], [" ／ ", " / ", lvUp ? `${lead.name} Lv.${lead.lv}` : ""], [" ", " · ", String(coinReward || "").trim()], [" ／ ", " / ", String(companionSupport || "").replace(/^\\s*／\\s*/, "")]];\n'
         '        b.lastResultPartsFor = b.lastResultHeadline;\n',
         'headline parts')
g = swap(g,
         'document.getElementById("quizResultHeadline").textContent = b.lastResultHeadline || "";',
         '{ const hl = document.getElementById("quizResultHeadline"); const parts = b.lastResultHeadline && b.lastResultPartsFor === b.lastResultHeadline && Array.isArray(b.lastResultParts) ? b.lastResultParts : null;'
         ' if (parts) { hl.replaceChildren(); for (const [sep, sepX, t] of parts) { if (!t) continue; if (sep && hl.childNodes.length) { const q = document.createElement("span"); q.className = "mhHlSep"; q.dataset.ja = sep; q.dataset.xx = sepX; q.textContent = mhHeadlineSep(sep, sepX); hl.append(q); } const s = document.createElement("span"); s.textContent = t; hl.append(s); } }'
         ' else hl.textContent = b.lastResultHeadline || ""; }',
         'render')
g = swap(g, 'function awardQuestionCoin(q){',
         '/*mh-headline-sep*/function mhHeadlineSep(sep, other){ const l = typeof I18N !== "undefined" && I18N.lang ? I18N.lang() : "ja"; return l === "ja" ? sep : other; }\n'
         'window.addEventListener("adda-lang-change", () => { for (const q of document.querySelectorAll(".mhHlSep")) q.textContent = mhHeadlineSep(q.dataset.ja || "", q.dataset.xx || ""); });\n'
         'function awardQuestionCoin(q){', 'sep helper')
g = swap(g, 'delete copy.lastResultHeadline;', 'delete copy.lastResultHeadline;delete copy.lastResultParts;delete copy.lastResultPartsFor;', 'save')
d = d[:a] + g.encode('utf-8') + d[b:]
open(dst, 'wb').write(d)
print('battle headline: written', dst)
