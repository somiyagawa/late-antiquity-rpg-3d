#!/usr/bin/env python3
"""Build tools/modules/site-models.js from optimized GLB files and site-models.json.

    python3 tools/models/build_site_models.py

- tools/models/site-models.json lists each model (file, credit) and its placements.
- Optimized GLBs live in assets-src/models/ (not in git; produced by optimize_models.sh).
- The module embeds every GLB as base64 so the single-file game stays self-contained;
  scripts/build_release.py moves them to public/assets/models/<key>.glb for the hosted build.
"""
import base64
import hashlib
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CONFIG = ROOT / 'tools' / 'models' / 'site-models.json'
MODELS = ROOT / 'assets-src' / 'models'
OUT = ROOT / 'tools' / 'modules' / 'site-models.js'

HEADER = """/* V26: site models. 3D scans and reconstructions from Sketchfab (CC BY / CC0 only), shown in place of
 * the procedural monuments they depict. Credits are listed in the credits page and in tools/models/site-models.json.
 * The procedural monument stays visible if a model cannot be loaded.
 */
"""

RUNTIME = r"""
(() => {
  'use strict';
  const S = window.SITE_MODELS;
  if (!S || !S.credits) return;
  function render() {
    const host = document.getElementById('releaseCredits');
    if (!host || document.getElementById('siteModelCredits') || !S.credits.length) return;
    const sec = document.createElement('section');
    sec.id = 'siteModelCredits';
    const h = document.createElement('h3'); h.textContent = '3Dモデル（Sketchfab）'; sec.appendChild(h);
    const p = document.createElement('p');
    p.textContent = '次の3Dモデルを、作者の許諾条件（CC BY 4.0 / CC0）に従い、面数とテクスチャを縮小し、色調と配置を調整して使用しています。現在の遺構をもとにしたモデルは、3世紀の姿と異なる場合があります。';
    sec.appendChild(p);
    const ul = document.createElement('ul');
    for (const c of S.credits) {
      const li = document.createElement('li'), a = document.createElement('a');
      a.href = c.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.textContent = `${c.title}（${c.author}、${c.license}）`;
      li.appendChild(a);
      if (c.note) li.appendChild(document.createTextNode(' — ' + c.note));
      ul.appendChild(li);
    }
    sec.appendChild(ul);
    host.appendChild(sec);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render, {once: true}); else render();
})();
"""


def main():
    cfg = json.loads(CONFIG.read_text(encoding='utf-8'))
    models, placements, credits = {}, [], []
    for name, m in cfg['models'].items():
        path = MODELS / m['file']
        if not path.exists():
            print(f'  [skip] {name}: {path.relative_to(ROOT)} not found')
            continue
        data = path.read_bytes()
        if data[:4] != b'glTF':
            sys.exit(f'{path} is not a GLB')
        key = hashlib.sha256(data).hexdigest()[:16]
        models[key] = base64.b64encode(data).decode('ascii')
        credits.append({k: m[k] for k in ('title', 'author', 'license', 'url', 'note') if k in m})
        for p in m['placements']:
            placements.append({'model': key, **p})
        print(f'  [ok] {name}: {len(data) / 1e6:.1f} MB, {len(m["placements"])} placement(s)')
    body = 'window.SITE_MODELS = ' + json.dumps({'models': models, 'placements': placements, 'credits': credits},
                                               ensure_ascii=False, separators=(',', ':')) + ';\n'
    if not models:
        # build_release expects a non-empty asset map; an empty game still works without models.
        body = 'window.SITE_MODELS = {"placements":[],"credits":[]};\n'
    OUT.write_text(HEADER + body + RUNTIME, encoding='utf-8')
    print(f'Wrote {OUT.relative_to(ROOT)} ({OUT.stat().st_size / 1e6:.1f} MB, {len(models)} models)')


if __name__ == '__main__':
    main()
