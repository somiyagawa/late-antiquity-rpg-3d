"""Title screen: the English, Greek and Coptic text wordmarks were all shown in every language, because the
opening's rule `.openingRoot #storyTitle .openingGameLogo > span {display:block}` outranks i18n.js's
`.addaLogoEn,.addaLogoGrc,.addaLogoCop{display:none}`. The stacked wordmarks pushed the buttons down and covered
them, so the lower part of the opening could not be clicked. Hide every wordmark whose language is not active.
usage: python3 patch_titlelogo.py IN.html OUT.html  (also applied to tools/i18n/i18n.js)
"""
import sys
OLD = "'.addaLogoEn,.addaLogoGrc,.addaLogoCop{display:none}' +"
NEW = ("'.addaLogoEn,.addaLogoGrc,.addaLogoCop{display:none}' +\n"
       "        'html:not(.lang-en) .addaLogoEn,html:not(.lang-grc) .addaLogoGrc,html:not(.lang-cop) .addaLogoCop{display:none!important}' +")


def fix(js, where):
    if 'html:not(.lang-en) .addaLogoEn' in js: raise SystemExit(where + ': already patched')
    if js.count(OLD) != 1: raise SystemExit(f'{where}: anchor found {js.count(OLD)}x')
    return js.replace(OLD, NEW)


if __name__ == '__main__':
    src, dst = sys.argv[1:]
    d = open(src, 'rb').read().decode('utf-8')
    tag = '<script data-offline-module="i18n.js">'
    a = d.index(tag) + len(tag); b = d.index('</script>', a)
    d = d[:a] + fix(d[a:b], 'i18n.js') + d[b:]
    open(dst, 'wb').write(d.encode('utf-8'))
    print('patched')
