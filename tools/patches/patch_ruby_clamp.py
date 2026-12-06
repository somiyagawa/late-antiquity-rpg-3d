"""Safari and iPad (WebKit) count the ruby annotation row as one of the lines of -webkit-line-clamp, so a clamped
box with furigana shows only the readings: the quiz choices, the speech line over the battle scene, the battle
outcome title and the place name at the top of the field. When such a box holds ruby, it is cut by a height limit
instead of a line count.
usage: python3 patch_ruby_clamp.py FILE...   (tools/modules/furigana.js, mihr-rpg-3d.html)
"""
import hashlib, os, sys

OLD = "      + '[data-furigana-toggle]{white-space:nowrap}';\n"
NEW = ("      + '[data-furigana-toggle]{white-space:nowrap}'\n"
       "      // WebKit counts the ruby row as a clamped line: boxes with ruby are cut by height, not by line count.\n"
       "      + '#viewBattle #quizChoicesGrid .choice-btn>span:last-child:has(ruby.furi),#viewBattle #battleSpeakerLine:has(ruby.furi),#viewBattle #battleOutcomeTitle:has(ruby.furi),#viewField .zoneHead #localName:has(ruby.furi){display:block!important;-webkit-line-clamp:unset!important;line-clamp:unset!important;overflow:hidden!important}'\n"
       "      + '#viewBattle #battleSpeakerLine:has(ruby.furi){line-height:2.05!important;max-height:4.1em!important}'\n"
       "      + '#viewBattle #battleOutcomeTitle:has(ruby.furi){line-height:1.95!important;max-height:3.9em!important}'\n"
       "      + '#viewField .zoneHead #localName:has(ruby.furi){line-height:1.75!important;max-height:3.5em!important}';\n")


def patch(text, where):
    if NEW in text: raise SystemExit(f'{where}: already patched')
    if where.endswith('.html'):
        tag = '<script data-offline-module="furigana.js">'
        a = text.index(tag) + len(tag); b = text.index('</script>', a)
        return text[:a] + patch(text[a:b], 'furigana.js') + text[b:]
    n = text.count(OLD)
    if n != 1: raise SystemExit(f'{where}: anchor found {n}x')
    return text.replace(OLD, NEW)


for path in sys.argv[1:]:
    raw = open(path, 'rb').read(); before = hashlib.sha256(raw).hexdigest()
    out = patch(raw.decode('utf-8'), path).encode('utf-8')
    if hashlib.sha256(open(path, 'rb').read()).hexdigest() != before: raise SystemExit(f'{path} changed on disk; run again')
    tmp = path + '.tmp-ruby'; open(tmp, 'wb').write(out); os.replace(tmp, path)
    print('patched', path, len(raw), '->', len(out))
