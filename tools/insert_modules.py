"""Insert or replace modules right after the history-conversations.js block.
usage: python3 insert_modules.py IN OUT name=path [name=path ...] [--raw path]
A module named X is written as <script data-offline-module="X">…</script>. If a block with that
name exists it is replaced in place; otherwise it is inserted after history-conversations.js.
--raw inserts a file verbatim (the kuromoji dictionary blocks) unless its first line is already present.
"""
import sys
src, dst, *items = sys.argv[1:]
d = open(src, 'rb').read().decode('utf-8')
anchor = '<script data-offline-module="history-conversations.js">'
assert d.count(anchor) == 1
i = d.index(anchor); at = d.index('</script>', i) + len('</script>')
inserts = []
it = iter(items)
for item in it:
    if item == '--raw':
        path = next(it); raw = open(path, encoding='utf-8').read()
        head = raw[:120]
        if head in d: print('raw already present:', path); continue
        inserts.append(raw)
        continue
    name, path = item.split('=', 1)
    body = open(path, encoding='utf-8').read()
    assert '</script' not in body.lower(), name
    tag = f'<script data-offline-module="{name}">'
    block = f'{tag}\n{body}\n</script>'
    if d.count(tag) == 1:
        a = d.index(tag); b = d.index('</script>', a) + len('</script>')
        d = d[:a] + block + d[b:]
        print('replaced', name)
        if a < at: at = at - (b - a) + len(block)
    else:
        assert d.count(tag) == 0
        inserts.append(block)
        print('inserted', name)
if inserts:
    d = d[:at] + '\n' + '\n'.join(inserts) + d[at:]
open(dst, 'wb').write(d.encode('utf-8'))
print(len(d))
