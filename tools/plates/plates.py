"""Pictures for the records of recorded walls, made from public-domain plate volumes read through IIIF.

  python3 plates.py walls.json      -> walls/*.webp and walls-built.json (scans cached in /tmp/plates-cache)

walls.json lists the volumes ("sources": IIIF manifest, the range that holds the plates, the page of a plate, the
citation) and the records ("records"): the zone, a key, the floor tile of the record (in front of its wall), the parts
(each a plate, or one half of a plate: part "a" or "b" split along "h" (side by side) or "v" (one above the other)),
and the title and text in ja/en/grc/cop. The drawing of each plate is found as the ink between the plate title and
the caption; the parts of a record are put one below the other in the order given, each with its plate number.
"""
import json, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__)); CACHE = '/tmp/plates-cache'
UA = 'Mozilla/5.0 (X11; Linux x86_64) research-script'

def fetch(url, f):
    if not os.path.exists(f) or os.path.getsize(f) < 1000:
        subprocess.run(['curl', '-s', '-A', UA, '-o', f, url], check=True)
    return f

def scan(src, sid, n):
    os.makedirs(CACHE, exist_ok=True)
    m = json.load(open(fetch(src['manifest'], os.path.join(CACHE, sid + '.json'))))
    pl = [r for r in m['structures'] if r['label'].startswith(src['range'])][0]['canvases']
    cv = {c['@id']: c for c in m['sequences'][0]['canvases']}
    svc = cv[pl[n - src.get('first', 1)]]['images'][0]['resource']['service']['@id']
    return Image.open(fetch(svc + '/full/2000,/0/default.jpg', os.path.join(CACHE, '%s_%03d.jpg' % (sid, n)))).convert('L')

def runs(mask, gap):
    out = []
    for i in np.where(mask)[0]:
        if out and i - out[-1][1] <= gap: out[-1][1] = i
        else: out.append([i, i])
    return out

def engraving(im, margins):
    """An engraved plate printed as a toned rectangle: cut the paper's margins given as fractions (top, bottom, left,
    right; the title and caption lie in them), then keep the rows and columns that are not bare paper."""
    a = np.asarray(im, dtype=np.float32); H, W = a.shape
    rows = runs(a.mean(1) > 150, 3); cols = runs(a.mean(0) > 150, 3)  # the page, without the dark scan border
    y0, y1 = max(rows, key=lambda r: r[1] - r[0]); x0, x1 = max(cols, key=lambda r: r[1] - r[0])
    h, w = y1 - y0, x1 - x0; t, b, l, r = margins
    box = (x0 + int(w * l), y0 + int(h * t), x1 - int(w * r), y1 - int(h * b)); c = np.asarray(im.crop(box), dtype=np.float32)
    ys = np.where((c < 205).mean(1) > .2)[0]; xs = np.where((c < 205).mean(0) > .2)[0]
    return im.crop((box[0] + xs.min(), box[1] + ys.min(), box[0] + xs.max() + 1, box[1] + ys.max() + 1))

def drawing(im):
    a = np.asarray(im, dtype=np.float32); H, W = a.shape
    bright = a > 175
    rows = runs(bright.mean(1) > .55, 3); cols = runs(bright.mean(0) > .55, 3)
    y0, y1 = max(rows, key=lambda r: r[1] - r[0]); x0, x1 = max(cols, key=lambda r: r[1] - r[0])
    m = 12; p = a[y0 + m:y1 - m, x0 + m:x1 - m]; ph, pw = p.shape
    ink = p < 150
    bands = [b for b in runs(ink.sum(1) > 2, 14) if b[1] - b[0] > 2]
    # the title (small, near the top) and the caption lines (small, near the bottom) are not part of the drawing
    # lines of lettering (the plate title and number above, the caption below) are thin bands at the ends
    while len(bands) > 1 and bands[0][0] < ph * .25 and bands[0][1] - bands[0][0] < ph * .035: bands.pop(0)
    while len(bands) > 1 and bands[-1][1] > ph * .65 and bands[-1][1] - bands[-1][0] < ph * .045: bands.pop()
    t, b = bands[0][0], bands[-1][1]
    cb = [c for c in runs(ink[t:b].sum(0) > 2, 14) if c[1] - c[0] > 2]
    # the plate number printed along the right edge of an upright plate
    while len(cb) > 1 and cb[-1][1] - cb[-1][0] < pw * .03 and cb[-1][0] > pw * .9: cb.pop()
    while len(cb) > 1 and cb[0][1] - cb[0][0] < pw * .03 and cb[0][1] < pw * .1: cb.pop(0)
    l, r = cb[0][0], cb[-1][1]
    return im.crop((x0 + m + l, y0 + m + t, x0 + m + r + 1, y0 + m + b + 1))

def half(im, part, axis):
    a = np.asarray(im, dtype=np.float32) < (205 if np.asarray(im).mean() < 200 else 150)
    prof = a.sum(0 if axis == 'h' else 1); n = len(prof)
    blank = runs(prof <= 1, 2)
    inner = [g for g in blank if g[0] > n * .2 and g[1] < n * .8] or [[n // 2, n // 2]]
    g = max(inner, key=lambda g: g[1] - g[0]); c0, c1 = g
    if axis == 'h': box = (0, 0, c0, im.height) if part == 'a' else (c1, 0, im.width, im.height)
    else: box = (0, 0, im.width, c0) if part == 'a' else (0, c1, im.width, im.height)
    return drawing_trim(im.crop(box))

def drawing_trim(im):
    a = np.asarray(im, dtype=np.float32) < 150
    ys = np.where(a.sum(1) > 2)[0]; xs = np.where(a.sum(0) > 2)[0]
    return im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)) if len(ys) and len(xs) else im

def tone(g):
    g = np.asarray(g, dtype=np.float32) / 255; g = np.clip((g - .25) / .65, 0, 1)
    return Image.fromarray((np.stack([.30 + .58 * g, .25 + .52 * g, .18 + .42 * g], -1) * 255).astype(np.uint8))

def compose(pieces, width=1300):
    """Wide pieces one below the other; runs of tall, narrow pieces (columns of text) side by side in one row."""
    font = ImageFont.load_default(); rows = []
    for label, im in pieces:
        tall = im.height > 1.3 * im.width
        if tall and rows and rows[-1][0] and len(rows[-1][1]) < 4: rows[-1][1].append((label, im))
        else: rows.append((tall, [(label, im)]))
    pad = 30 if len(pieces) > 1 else 0; out_rows = []
    for tall, items in rows:
        h = min(im.height for _, im in items) if tall else None
        if tall:
            items = [(l, im.resize((round(im.width * h / im.height), h), Image.LANCZOS)) for l, im in items]
            total = sum(im.width for _, im in items) + 20 * (len(items) - 1)
            k = min(1, width / total); items = [(l, im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS)) for l, im in items]
        else:
            l, im = items[0]; w = min(width, im.width); items = [(l, im.resize((w, round(im.height * w / im.width)), Image.LANCZOS))]
        rw = sum(im.width for _, im in items) + 20 * (len(items) - 1); rh = max(im.height for _, im in items) + pad
        row = Image.new('L', (rw, rh), 235); d = ImageDraw.Draw(row); x = 0
        for l, im in items:
            if pad: d.text((x + 4, 8), l, fill=40, font=font)
            row.paste(im, (x, pad)); x += im.width + 20
        out_rows.append(row)
    W = max(r.width for r in out_rows); H = sum(r.height for r in out_rows) + 12 * (len(out_rows) - 1)
    out = Image.new('L', (W, H), 235); y = 0
    for r in out_rows: out.paste(r, ((W - r.width) // 2, y)); y += r.height + 12
    return out

if __name__ == '__main__':
    cfg = json.load(open(sys.argv[1])); outdir = os.path.join(HERE, 'walls'); os.makedirs(outdir, exist_ok=True); built = []
    for rec in cfg['records']:
        pieces = []
        for p in rec['parts']:
            src = cfg['sources'][p.get('source', rec.get('source'))]
            raw = scan(src, p.get('source', rec.get('source')), p['plate'])
            if p.get('frac'):  # an engraved plate: the given part of the scan, trimmed to the toned area
                f = p['frac']; im = raw.crop((int(raw.width * f[0]), int(raw.height * f[1]), int(raw.width * f[2]), int(raw.height * f[3])))
                c = np.asarray(im, dtype=np.float32) < 205
                ys = np.where(c.mean(1) > .2)[0]; xs = np.where(c.mean(0) > .2)[0]
                im = im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
            else: im = drawing(raw)
            if p.get('part'): im = half(im, p['part'], p.get('split', 'h'))
            pieces.append(('pl. %d%s' % (p['plate'], p.get('part', '')), im))
        img = tone(compose(pieces))
        if img.height > 2600: img = img.resize((round(img.width * 2600 / img.height), 2600), Image.LANCZOS)
        f = rec['zone'] + '_' + rec['key'] + '.webp'; img.save(os.path.join(outdir, f), 'WEBP', quality=60, method=6)
        src = cfg['sources'][rec['source']]
        built.append({**{k: rec[k] for k in ('zone', 'key', 'at', 'title', 'text', 'period')}, 'file': f,
                      'plates': [p['plate'] for p in rec['parts']], 'page': src['page'] % (rec['parts'][0]['plate'] + src['offset']),
                      'cite': src['cite'], 'author': src['author'], 'doi': src['doi'], 'short': src['short'], 'pt': src['pt']})
        print(rec['key'], img.size, os.path.getsize(os.path.join(outdir, f)))
    json.dump(built, open(os.path.join(HERE, 'walls-built.json'), 'w'), ensure_ascii=False, indent=1)
