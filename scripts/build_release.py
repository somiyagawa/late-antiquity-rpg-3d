#!/usr/bin/env python3
"""Build the hosted game or recover its original standalone HTML, byte for byte.

python3 scripts/build_release.py build /path/to/mihr-rpg-3d.html
python3 scripts/build_release.py restore /tmp/mihr-rpg-3d.html
"""
import argparse
import base64
import hashlib
import json
import re
import tempfile
from pathlib import Path

from landscape import adapt_landscape
from release_art import html_illustrations, illustrations

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public'
MANIFEST = ROOT / 'build-manifest.json'
OPEN = re.compile(rb'<script data-offline-module="([a-z0-9-]+\.js)">')
CLOSE = b'</script>'
MEDIA = {
    'voice-pack.js': ('voices', 'm4a', 'clips', 16),
    'voice-pack-en.js': ('voices-en', 'm4a', 'clips', 16),
    'voice-pack-cop.js': ('voices-cop', 'm4a', 'clips', 16),
    'voice-pack-grc.js': ('voices-grc', 'm4a', 'clips', 16),
    'study-art.js': ('study', 'webp', 'assets', 20),
    'site-models.js': ('models', 'glb', 'models', 16),
}
# Modules whose media map may be absent (e.g. no site models have been added yet).
OPTIONAL_MEDIA = {'site-models.js'}


def has_media(name, body):
    if name not in MEDIA:
        return False
    return name not in OPTIONAL_MEDIA or f'"{MEDIA[name][2]}":{{'.encode() in body

# Hosted source edits are reversible. The offline version retains all original text.
CHANGES = {
    'monument-sites.js': [
        ("        hall: {W: 33, D: 17, H: 15, nx: 6, nz: 4, colH: 13, colR: 1, kind: 'open', screen: true, screenH: 6}, inner: [{W: 28, D: 30, H: 11}]},",
         "        hall: {W: 37, D: 20, H: 15, nx: 6, nz: 4, colH: 11.3, colR: .86, kind: 'open', screen: true, screenH: 6.8}, inner: [{W: 28, D: 30, H: 11}]},"),
        ("scope: '列柱室の柱の数（24本）と装飾の年代は史料に基づき、列柱室の幅・高さ、奥の神殿の大きさと平面は推定です。神官・浮彫師・会話・試問は学習用の創作です。',",
         "scope: '列柱室の柱の数（24本）、外寸37×20×15メートルと装飾の年代は史料に基づきます。奥の神殿の大きさと平面、細部の配色は推定です。神官・浮彫師・会話・試問は学習用の創作です。',"),
    ],
    'study-art.js': [
        ("    if (row.regionKey) return regionalImageSource(row.regionKey) || '';",
         "    if (row.regionKey) return regionalImageSource(row.regionKey) || '';\n"
         "    if (bundle.assets[row.asset]?.startsWith('./assets/study/')) return bundle.assets[row.asset];"),
    ],
    'realistic-voices.js': [
        ("    if (!b64) return '';", "    if (!b64) return '';\n    if (b64.startsWith('./assets/voices/')) return b64;"),
        ('完全オフライン再生で外部通信は行いません。', '音声は必要に応じて読み込みます。'),
        ('21種の声質配役・バトルクイズ全問対応・完全オフライン）', '21種の声質配役・バトルクイズ全問対応）'),
        ('は完全オフラインで再生できます。', 'を再生できます。'),
    ],
}

def digest(content):
    return hashlib.sha256(content).hexdigest()


def tag(name, version='', *, lazy=True):
    url = f'./assets/modules/{name}' + (f'?v={version}' if version else '')
    if lazy and name in ('kuromoji-dict.js', 'kuromoji.js', 'i18n-en.js', 'i18n-grc.js', 'i18n-cop.js', 'voice-pack-en.js', 'voice-pack-grc.js', 'voice-pack-cop.js'):
        # FURIGANA loads the kuromoji files after the page has loaded; I18N loads a language's dictionary and
        # voice pack when that language is chosen.
        return f'<script type="application/json" data-offline-module="{name}" data-src="{url}"></script>'.encode()
    return f'<script data-offline-module="{name}" src="{url}"></script>'.encode()


def adapt(name, body, restore=False):
    if name == 'mihr3d-engine.js':
        body = adapt_landscape(body, restore)
    if name == 'monument-sites.js':
        # Delegate the exterior only. Older engines and offline restores
        # still have the original model and all the interior room links.
        old = b"          { const [x, y] = mid('pharos');"
        new = b"          if (h.portFront) h.portFront(e); else { const [x, y] = mid('pharos');"
        if restore and old in body:
            return body
        before, after = (new, old) if restore else (old, new)
        if body.count(before) != 1:
            raise ValueError("Expected one Pharos exterior")
        body = body.replace(before, after)
    for original, hosted in CHANGES.get(name, []):
        # A newly introduced hosted-only edit may be absent from the previous
        # release being used as the reproducible raw build input.
        if restore and original.encode() in body and hosted.encode() not in body:
            continue
        before, after = (hosted, original) if restore else (original, hosted)
        before, after = before.encode(), after.encode()
        if body.count(before) != 1:
            raise ValueError(f'Expected one matching source edit in {name}: {before[:65]!r}')
        body = body.replace(before, after)
    return body


def media_map(body, name, public, restoring=False):
    folder, ext, field, key_size = MEDIA[name]
    start = body.index(f'"{field}":{{'.encode()) + len(field) + 4
    stop = body.index(b'}', start)
    contents = body[start:stop]
    base = public / 'assets' / folder
    if not restoring:
        base.mkdir(parents=True)
    digests = {}
    value = rb'[^"\s]+'
    pattern = re.compile(rb'"([a-f0-9]{' + str(key_size).encode() + rb'})":"(' + value + rb')"')

    def transform(match):
        key, previous = match.groups()
        key = key.decode('ascii')
        if key in digests:
            raise ValueError(f'Duplicate asset {key}')
        path = base / f'{key}.{ext}'
        relative = f'./assets/{folder}/{key}.{ext}'.encode()
        if restoring:
            if previous != relative:
                raise ValueError(f'Unexpected media URL {previous!r}')
            data = path.read_bytes()
            new = base64.b64encode(data)
        else:
            data = base64.b64decode(previous, validate=True)
            if base64.b64encode(data) != previous:
                raise ValueError(f'Noncanonical base64 in {key}')
            if ext == 'webp' and (data[:4], data[8:12]) != (b'RIFF', b'WEBP'):
                raise ValueError(f'Invalid WebP asset {key}')
            if ext == 'm4a' and data[4:8] != b'ftyp':
                raise ValueError(f'Invalid M4A asset {key}')
            if ext == 'glb' and data[:4] != b'glTF':
                raise ValueError(f'Invalid GLB asset {key}')
            path.write_bytes(data)
            new = relative
        digests[key] = digest(data)
        return b'"' + key.encode() + b'":"' + new + b'"'

    modified, count = pattern.subn(transform, contents)
    if not count or count != contents.count(b',') + 1:
        raise ValueError(f'Unrecognized asset map in {name}')
    summary = {'count': count, 'sha256': digest(json.dumps(digests, sort_keys=True).encode())}
    return body[:start] + modified + body[stop:], summary


def build(source, public):
    raw = source.read_bytes()
    modules = public / 'assets' / 'modules'
    modules.mkdir(parents=True)
    manifest = {'standalone_bytes': len(raw), 'standalone_sha256': digest(raw), 'modules': {}, 'media': {}}
    manifest['illustrations'] = 1
    parts = []
    cursor = 0
    for match in OPEN.finditer(raw):
        name = match[1].decode('ascii')
        if name in manifest['modules'] or match.start() < cursor:
            raise ValueError(f'Unexpected module {name}')
        end = raw.index(CLOSE, match.end())
        body = raw[match.end():end]
        original_hash = digest(body)
        if has_media(name, body):
            body, manifest['media'][name] = media_map(body, name, public)
        body = illustrations(adapt(name, body), public)
        (modules / name).write_bytes(body)
        manifest['modules'][name] = {'standalone_sha256': original_hash, 'hosted_sha256': digest(body), 'hosted_bytes': len(body)}
        parts.extend([raw[cursor:match.start()], tag(name, manifest['modules'][name]['hosted_sha256'][:12])])
        cursor = end + len(CLOSE)
    if not (MEDIA.keys() - OPTIONAL_MEDIA) <= manifest['modules'].keys() or not CHANGES.keys() <= manifest['modules'].keys():
        raise ValueError('Missing expected game modules')
    parts.append(raw[cursor:])
    index = html_illustrations(b''.join(parts), public)
    (public / 'index.html').write_bytes(index)
    manifest['index_sha256'] = digest(index)
    return manifest


def restore(public, manifest, output):
    index = (public / 'index.html').read_bytes()
    if digest(index) != manifest['index_sha256']:
        raise ValueError('Hosted HTML differs from the build manifest')
    if manifest.get('illustrations'):
        index = html_illustrations(index, public, restore=True)
    pos = 0
    checksum = hashlib.sha256()
    def emit(data):
        checksum.update(data)
        output.write(data)
    for name, record in manifest['modules'].items():
        hosted_tag = tag(name, record['hosted_sha256'][:12])
        start = index.find(hosted_tag, pos)
        if start == -1:
            # Older releases used unversioned URLs and eagerly loaded the dictionary.
            hosted_tag = tag(name, lazy=False)
            start = index.index(hosted_tag, pos)
        emit(index[pos:start])
        emit(f'<script data-offline-module="{name}">'.encode())
        body = (public / 'assets' / 'modules' / name).read_bytes()
        if digest(body) != record['hosted_sha256']:
            raise ValueError(f'Hosted module differs from manifest: {name}')
        if manifest.get('illustrations'):
            body = illustrations(body, public, restore=True)
        body = adapt(name, body, restore=True)
        if name in manifest.get('media', {}):
            body, summary = media_map(body, name, public, restoring=True)
            if summary != manifest['media'][name]:
                raise ValueError(f'Media differs from manifest: {name}')
        if digest(body) != record['standalone_sha256']:
            raise ValueError(f'Standalone module differs from manifest: {name}')
        emit(body)
        emit(CLOSE)
        pos = start + len(hosted_tag)
    emit(index[pos:])
    if checksum.hexdigest() != manifest['standalone_sha256']:
        raise ValueError('Recovered HTML differs from original')


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('action', choices=['build','restore'])
    parser.add_argument('standalone', type=Path)
    args = parser.parse_args()
    if args.action == 'restore':
        with args.standalone.open('xb') as output:
            restore(PUBLIC, json.loads(MANIFEST.read_text()), output)
        return
    with tempfile.TemporaryDirectory(dir=ROOT) as work:
        staged = Path(work) / 'public'
        manifest = build(args.standalone, staged)
        with tempfile.TemporaryFile() as recovered:
            restore(staged, manifest, recovered)
        PUBLIC.mkdir(exist_ok=True)
        # A successful reverse build verifies the new files before replacing the old ones.
        for name in ('assets', 'index.html'):
            previous = PUBLIC / name
            if previous.exists():
                if not MANIFEST.is_file():
                    raise FileExistsError(f'Refusing to overwrite unmanaged {previous}')
                previous.rename(Path(work) / ('previous-' + name))
            (staged / name).rename(previous)
        MANIFEST.write_text(json.dumps(manifest, indent=2) + '\n')
    print(f"Verified {len(manifest['modules'])} modules; source SHA-256 {manifest['standalone_sha256']}")

if __name__ == '__main__':
    main()
