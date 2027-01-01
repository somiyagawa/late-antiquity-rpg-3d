"""Reversible hosted edition. Only the archival restore step needs the old source."""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ARCHIVE = HERE / 'source-only'
EDITS = json.loads((HERE / 'harbour-edition.json').read_text(encoding='utf-8'))
CITY_EDITS = json.loads((HERE / 'city-edition.json').read_text(encoding='utf-8'))
PEOPLE_EDITS = json.loads((HERE / 'people-edition.json').read_text(encoding='utf-8'))
BEHAVIOR_EDITS = json.loads((HERE / 'street-behavior.json').read_text(encoding='utf-8'))
RETIRED = 'pappos-companion.js'
NEXT = 'landmarks.js'


def archival_script():
    body = (ARCHIVE / 'legacy-module.txt').read_bytes()
    return b'<script data-offline-module="' + RETIRED.encode() + b'">' + body + b'</script>\n'


def revise(name, data, reverse=False):
    layers = (EDITS, CITY_EDITS, PEOPLE_EDITS, BEHAVIOR_EDITS)
    if reverse:
        layers = reversed(layers)
    for edits in layers:
        data = apply_edits(name, data, reverse, edits)
    return data


def apply_edits(name, data, reverse, edits):
    """Find every anchor exactly once before changing any text in this module."""
    if name not in edits:
        return data
    source = data.decode('utf-8')
    pieces, cursor = [], 0
    for left, old, new, right, *alternate in edits[name]:
        if reverse:
            old, new = new, old
            if alternate:
                left, right = alternate
        pattern = left + old + right
        position = source.find(pattern)
        if position < 0 or source.find(pattern, position + 1) >= 0:
            raise ValueError(f'{name}: missing or ambiguous edition anchor at {pattern[:55]!r}')
        start = position + len(left)
        if start < cursor:
            raise ValueError(f'{name}: overlapping edition changes')
        pieces.extend((source[cursor:start], new))
        cursor = start + len(old)
    pieces.append(source[cursor:])
    return ''.join(pieces).encode('utf-8')


def source_bytes(path):
    """Embedded media used only to restore the source is kept outside public/."""
    if not path.exists():
        path = ARCHIVE / path.parent.name / path.name
    return path.read_bytes()


def separate_media(staged):
    # Never modify tracked files here. Work only in build()'s temporary directory.
    for saved in ARCHIVE.glob('*/*'):
        path = staged / 'assets' / saved.parent.name / saved.name
        if not path.is_file() or path.read_bytes() != saved.read_bytes():
            raise ValueError(f'Archived source asset changed: {saved.name}')
        path.unlink()
