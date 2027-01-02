"""Reversible cutscenes for the hosted prologue and travel dialog."""
from pathlib import Path

HERE = Path(__file__).parent
FILMS = '\n'.join((HERE / f'journey_{part}.js').read_text(encoding='utf-8')
                  for part in ('rivers', 'redsea', 'palmyra', 'dendera', 'tiber', 'ephesus', 'piraeus', 'films'))
EDITS = (
    ("function visible() { return !!root &&", "function visible() { return !!root && !films.active() &&"),
    ("if (idx === SCENES.length - 1) close(); else go(idx + 1);",
     "if (idx === SCENES.length - 1) films.harbour(); else go(idx + 1);"),
    ("  return {open, close, SCENES, SRC, setPainting};",
     FILMS + "  return {open:films.intro, close:films.exit, SCENES, SRC, setPainting};")
)


def journey_films(name, body, restore=False):
    if name != 'prologue.js':
        return body
    for old, new in reversed(EDITS) if restore else EDITS:
        old, new = old.encode(), new.encode()
        if restore:
            if new not in body and body.count(old) == 1:
                continue
            old, new = new, old
        if body.count(old) != 1:
            raise ValueError(f'Expected one journey film hook: {old[:70]!r}')
        body = body.replace(old, new, 1)
    return body
