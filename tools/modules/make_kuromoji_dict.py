"""Rebuild kuromoji-dict.js (the IPADIC dictionary used by furigana.js, about 23 MB).
usage: python3 make_kuromoji_dict.py OUT.js
Downloads kuromoji 0.1.2 with `npm pack` into a temporary folder and encodes its dict/*.dat.gz files.
The file is not kept in git because of its size; build it only when the module must be re-inserted.
"""
import base64, json, os, subprocess, sys, tarfile, tempfile

out = sys.argv[1]
with tempfile.TemporaryDirectory() as tmp:
    subprocess.run(['npm', 'pack', 'kuromoji@0.1.2', '--silent'], cwd=tmp, check=True)
    with tarfile.open(os.path.join(tmp, 'kuromoji-0.1.2.tgz')) as tar:
        members = [m for m in tar.getmembers() if m.name.startswith('package/dict/') and m.name.endswith('.dat.gz')]
        data = {os.path.basename(m.name): base64.b64encode(tar.extractfile(m).read()).decode() for m in members}
body = ('/* IPADIC dictionary for kuromoji.js (gzip, base64). Source: kuromoji 0.1.2 (Apache-2.0); '
        'IPADIC license in tools/third_party/kuromoji/NOTICE.md. */\nwindow.KUROMOJI_DICT = '
        + json.dumps(dict(sorted(data.items())), separators=(',', ':')) + ';')
open(out, 'w').write(body)
print(out, len(data), 'files', os.path.getsize(out), 'bytes')
