"""Reversible hosted movement and discovery illustrations for the 3D RPG."""
import json
from pathlib import Path


def street_life(name, body, restore=False):
    directory = Path(__file__).parent
    patches = json.loads((directory / 'street_life.json').read_text(encoding='utf-8'))
    if name not in patches:
        return body
    entry = patches[name]
    if restore and entry['marker'].encode() not in body:
        return body  # allow the last release as input
    for old, new in (reversed(entry['edits']) if restore else entry['edits']):
        for part in entry['parts']:
            if part in new:
                new = new.replace(part, (directory / entry['parts'][part]).read_text(encoding='utf-8'))
        a, b = (new, old) if restore else (old, new)
        if body.count(a.encode()) != 1:
            raise ValueError(f'Expected one {name} anchor: {a[:85]!r}')
        body = body.replace(a.encode(), b.encode(), 1)
    return body
