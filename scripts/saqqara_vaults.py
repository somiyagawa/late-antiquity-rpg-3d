"""Hosted English labels for the Saqqara Serapeum Greater Vaults.

The standalone archive is very large, so these additions are applied to the
small i18n module during the reversible release transform instead of copying
the whole HTML through the older dictionary patcher.
"""
import json
from pathlib import Path


_ALL = json.loads((Path(__file__).parents[1] / 'tools' / 'patches' /
                   'saqqara-serapeum-i18n.json').read_text(encoding='utf-8'))['en']
_STOP = 'サッカラのセラペイオン（アピスの牡牛の墓所）へ向かうスフィンクスの参道、詩人と哲学者の像の半円、ドロモス（参道の奥の道）を、3世紀中葉の旅人が見たであろう姿として、1マス2 mで描いた推定図です。セラペイオンがローマ時代の初め（前30年以後）に閉じられ、その後に荒らされたこと、参道に370〜380体のスフィンクスが並んだこと、地下の大回廊の長さ（約350 m）、スフィンクスの側面のギリシア語の落書き、詩人と哲学者の像の年代は、示した出典によります。参道のうち描いた長さ、スフィンクスの間隔、道と壁の幅、半円の形と場所、ドロモスの動物の像の並び、周壁と門、門の奥の神殿、砂の積もり方、人物、遠くの階段ピラミッドまでの距離（北西へ約800 m）はすべて推定です。'
_NEW = {}
for _key, _value in _ALL.items():
    if _key == _STOP:
        break
    _NEW[_key] = _value
_INSERT = (json.dumps(_NEW, ensure_ascii=False, separators=(',', ':'))[1:-1] + ',').encode()
_MARK = b'window.I18N_EN_DICT = {'


def saqqara_vaults(name, body, restore=False):
    if name != 'i18n-en.js':
        return body
    hosted = _MARK + _INSERT
    before, after = (hosted, _MARK) if restore else (_MARK, hosted)
    if body.count(before) != 1:
        raise ValueError(('saqqara vault i18n', body.count(before)))
    return body.replace(before, after)
