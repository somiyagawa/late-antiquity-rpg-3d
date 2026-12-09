"""Drawings of recorded walls of the temple of Dendera, from Auguste Mariette, Dendérah. Description générale du grand
temple de cette ville, Planches, vol. I (Paris 1870; public domain), scanned by Universitätsbibliothek Heidelberg
(https://doi.org/10.11588/diglit.3610, IIIF manifest https://digi.ub.uni-heidelberg.de/diglit/iiif/mariette1870bd1/manifest.json).

Each entry below is one drawing: the plate, an approximate box on the 2000 px wide scan (trimmed to the rows and
columns with drawing in them), and the wall it belongs to, as Mariette's table of plates gives it
("droite" and "gauche" are those of a visitor entering; his "paroi nord" is the right-hand wall). Places on the map
(tools/dendera/naos_grid.json, 1 tile = 1.85 m) are continuous tile coordinates: the face runs from (x0, z0) to
(x1, z1) and looks along (nx, nz) into the room. Only the drawn tableaux are placed; the walls Mariette did not draw
stay plain. The height of each picture follows the proportions of the plate.

  python3 dendera_mariette.py   -> mariette/*.webp and mariette.json (fetches the plates once into /tmp/mariette)
"""
import json, os, subprocess
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, 'mariette'); CACHE = '/tmp/mariette'
UA = 'Mozilla/5.0 (X11; Linux x86_64) research-script'
MANIFEST = 'https://digi.ub.uni-heidelberg.de/diglit/iiif/mariette1870bd1/manifest.json'
# plate, key, box (x0, y0, x1, y1 on the 2000 px scan), wall: x0, z0, x1, z1, nx, nz, bottom (y in world units), title
P = [
 (8, 'A_door_n', (340, 530, 1670, 1285), (11.5, 42, 13.4, 42, 0, -1, 2.05), 'Salle A, over the entrance door, north side (Mariette I, pl. 8a)'),
 (8, 'A_door_s', (345, 1470, 1670, 2230), (9.6, 42, 11.5, 42, 0, -1, 2.05), 'Salle A, over the entrance door, south side (Mariette I, pl. 8b)'),
 (9, 'A_screen_r1', (390, 205, 1625, 1230), (14, 42, 16, 42, 0, -1, .35), 'Salle A, inner face of the first intercolumnar screen on the right (Mariette I, pl. 9)'),
 (10, 'A_screen_r2', (410, 200, 1640, 1220), (17, 42, 18, 42, 0, -1, .35), 'Salle A, inner face of the second screen on the right (Mariette I, pl. 10)'),
 (11, 'A_screen_r3', (365, 220, 1595, 1235), (19, 42, 21, 42, 0, -1, .35), 'Salle A, inner face of the third screen on the right (Mariette I, pl. 11)'),
 (12, 'A_north_return', (335, 220, 1600, 1260), (21, 42, 21, 39.8, -1, 0, .35), 'Salle A, on the return of the north wall, after the third screen (Mariette I, pl. 12)'),
 (13, 'A_screen_l1', (380, 205, 1600, 1235), (7, 42, 9, 42, 0, -1, .35), 'Salle A, inner face of the first screen on the left (Mariette I, pl. 13)'),
]
def scan(n):
    os.makedirs(CACHE, exist_ok=True); f = os.path.join(CACHE, 'pl%02d.jpg' % n)
    if not os.path.exists(f):
        mf = os.path.join(CACHE, 'manifest1.json')
        if not os.path.exists(mf): subprocess.run(['curl', '-s', '-A', UA, '-o', mf, MANIFEST], check=True)
        m = json.load(open(mf)); pl = [r for r in m['structures'] if r['label'].startswith('Tafel')][0]['canvases']
        cv = {c['@id']: c for c in m['sequences'][0]['canvases']}
        svc = cv[pl[n - 1]]['images'][0]['resource']['service']['@id']
        subprocess.run(['curl', '-s', '-A', UA, '-o', f, svc + '/full/2000,/0/default.jpg'], check=True)
    return Image.open(f).convert('L')
def crop(im, box):
    a = np.asarray(im.crop(box), dtype=np.float32)
    dark = a < 170
    ys = np.where(dark.sum(1) > dark.shape[1] * .03)[0]; xs = np.where(dark.sum(0) > dark.shape[0] * .03)[0]
    y0, y1 = (ys.min(), ys.max()) if len(ys) else (0, a.shape[0] - 1)
    x0, x1 = (xs.min(), xs.max()) if len(xs) else (0, a.shape[1] - 1)
    c = im.crop((box[0] + x0, box[1] + y0, box[0] + x1 + 1, box[1] + y1 + 1))
    # paper to a warm stone tone, lines kept dark: the drawing reads as carving on sandstone
    g = np.asarray(c, dtype=np.float32) / 255
    g = np.clip((g - .25) / .65, 0, 1)
    rgb = np.stack([.30 + .58 * g, .25 + .52 * g, .18 + .42 * g], -1)
    return Image.fromarray((rgb * 255).astype(np.uint8))
if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True); out = []
    for n, key, box, (x0, z0, x1, z1, nx, nz, y0), title in P:
        c = crop(scan(n), box)
        if c.width > 1400: c = c.resize((1400, round(c.height * 1400 / c.width)), Image.LANCZOS)
        f = os.path.join(OUT, 'dendera_' + key + '.webp'); c.save(f, 'WEBP', quality=62, method=6)
        w = ((x1 - x0) ** 2 + (z1 - z0) ** 2) ** .5
        out.append({'zone': 'dendera_hall', 'key': key, 'plate': n, 'file': os.path.basename(f), 'title': title,
                    'x0': x0, 'z0': z0, 'x1': x1, 'z1': z1, 'nx': nx, 'nz': nz, 'y0': y0, 'y1': round(y0 + w * c.height / c.width, 3)})
        print(key, c.size, os.path.getsize(f), 'bytes', 'h %.2f' % (out[-1]['y1'] - y0))
    json.dump(out, open(os.path.join(HERE, 'mariette.json'), 'w'), indent=1)
