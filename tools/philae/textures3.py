# Plate textures for the first pylon of the temple of Isis at Philae.
#   ld52: Lepsius, Denkmaeler IV, Bl. 52 a  (outer face of the left = west wing of "Pylon II", i.e. the first pylon)
#   ld51: Lepsius, Denkmaeler IV, Bl. 51 b  (outer face of the right = east wing)
#   de:   Description de l'Egypte, Antiquites I, pl. 6, fig. 7 (Elevation du premier pylone), turned 0.65 deg level
# Lepsius gives the inscriptions, so the wings come from him; the gate and the base band of the east wing (which
# Bl. 51 b leaves out) come from the Description. Model coordinates are metres: x east of the middle of the gate,
# y above the ground. Each face: a model trapezoid (horizontal bottom and top) and the matching outline on the plate.
# A texel (u, v) is placed on the model face exactly as the GPU does (triangles BL-BR-TR and BL-TR-TL), and is
# fetched from the plate through a bilinear map of the outline, so plate and model need not have the same shape.
from PIL import Image
import numpy as np, io, base64, json, sys
from scipy.ndimage import map_coordinates, gaussian_filter
from scipy import ndimage as ndi
Image.MAX_IMAGE_PIXELS = None
import os, math
PLATES = os.environ.get('PLATES', os.path.expanduser('~/plates'))   # where the plate images were saved
# Lepsius: https://edoc3.bibliothek.uni-halle.de/lepsius/page/abt4/band9/image/04090520.jpg (Bl. 52) and ...04090510.jpg
# (Bl. 51); Description de l'Egypte pl. 6: https://images.nypl.org/index.php?id=1267835&t=g
def fig7r():                          # fig. 7 cut out of pl. 6 and turned 0.65 deg so that its ground line is level
    im = Image.open(f'{PLATES}/de/g_1267835.jpg'); OX, OY = 3150, 2300
    return im.crop((OX - 100, OY - 100, OX + 2850, OY + 1300)).rotate(-math.degrees(math.atan2(27, 2380)), resample=Image.BICUBIC, center=(160, 1240), fillcolor=(235, 232, 222))
SRC = {
  'de': (np.asarray(fig7r().convert('L'), np.float32), 100),
  'ld52': (np.asarray(Image.open(f'{PLATES}/lep4/04090520.jpg').convert('L'), np.float32), 0),
  'ld51': (np.asarray(Image.open(f'{PLATES}/lep4/04090510.jpg').convert('L'), np.float32), 0),
}
def model_point(Mq, u, v):            # GPU placement of texel (u, v) on the model quad BL, BR, TR, TL
    BL, BR, TR, TL = [np.array(p, float) for p in Mq]
    t1 = v <= u
    x = np.where(t1, BL[0] + u * (BR[0] - BL[0]) + v * (TR[0] - BR[0]), BL[0] + u * (TR[0] - TL[0]) + v * (TL[0] - BL[0]))
    y = np.where(t1, BL[1] + u * (BR[1] - BL[1]) + v * (TR[1] - BR[1]), BL[1] + u * (TR[1] - TL[1]) + v * (TL[1] - BL[1]))
    return x, y
def face_st(Mq, x, y):                # bilinear coordinates on a model trapezoid with level bottom and top
    BL, BR, TR, TL = Mq
    t = (y - BL[1]) / (TL[1] - BL[1])
    left = BL[0] + (TL[0] - BL[0]) * t; right = BR[0] + (TR[0] - BR[0]) * t
    return (x - left) / (right - left), t
def plate_point(Dq, s, t):
    BL, BR, TR, TL = [np.array(p, float) for p in Dq]
    bot = BL[None, None, :] * (1 - s[..., None]) + BR[None, None, :] * s[..., None]
    top = TL[None, None, :] * (1 - s[..., None]) + TR[None, None, :] * s[..., None]
    p = bot * (1 - t[..., None]) + top * t[..., None]
    return p[..., 0], p[..., 1]
def sample(face, W, H):
    src, off = SRC[face['src']]
    u, v = np.meshgrid((np.arange(W) + .5) / W, (np.arange(H) + .5) / H); v = 1 - v
    x, y = model_point(face['m'], u, v); s, t = face_st(face['m'], x, y); px, py = plate_point(face['p'], s, t)
    return map_coordinates(src, [py + off, px + off], order=1, mode='nearest')
def to_model(face, px, py):           # a plate point -> model metres (Newton on the bilinear map)
    s, t = .5, .5
    for _ in range(40):
        P = np.array(plate_point(face['p'], np.array([[s]]), np.array([[t]]))).ravel()
        e = 1e-4
        Ps = np.array(plate_point(face['p'], np.array([[s + e]]), np.array([[t]]))).ravel()
        Pt = np.array(plate_point(face['p'], np.array([[s]]), np.array([[t + e]]))).ravel()
        J = np.stack([(Ps - P) / e, (Pt - P) / e], 1); d = np.linalg.solve(J, np.array([px, py]) - P); s += d[0]; t += d[1]
    BL, BR, TR, TL = face['m']; y = BL[1] + (TL[1] - BL[1]) * t
    left = BL[0] + (TL[0] - BL[0]) * t; right = BR[0] + (TR[0] - BR[0]) * t
    return round(left + (right - left) * s, 3), round(y, 3)
def overlay(g, ink):                  # ink: how dark the plate's lines are against its paper
    s = gaussian_filter(g, .9); bg = gaussian_filter(g, 9)
    line = np.clip((bg - s) / ink, 0, 1) ** .85
    lab, n = ndi.label(line > .16); size = ndi.sum(np.ones_like(line), lab, range(1, n + 1))
    keep = np.zeros(n + 1, bool); keep[1:] = size >= 14
    mask = ndi.binary_dilation(keep[lab], iterations=2); line = np.where(mask, line, 0) * (line > .06)
    tone = np.clip((bg.max() - 12 - bg) / 120, 0, 1) * .22
    a = np.clip(line * .9 + tone, 0, 1)
    rgba = np.zeros(g.shape + (4,), np.uint8); rgba[..., 0], rgba[..., 1], rgba[..., 2] = 62, 44, 30
    rgba[..., 3] = (a * 220).astype(np.uint8); return Image.fromarray(rgba, 'RGBA')
def webp_uri(img, q=78):
    b = io.BytesIO(); img.save(b, 'WEBP', quality=q, method=6)
    return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode(), len(b.getvalue())
H1, HC = 16.95, 1.12                 # tower body to the top of the torus; cavetto cornice (Description, 60.5 px/m)
FACES = {
  'p1west': {'src': 'ld52', 'm': [(-19.40, 0), (-1.93, 0), (-3.04, H1), (-17.82, H1)], 'p': [(81, 1617), (1450, 1617), (1305, 305), (182, 296)]},
  'p1westcor': {'src': 'ld52', 'm': [(-17.82, H1), (-3.04, H1), (-2.84, H1 + HC), (-18.02, H1 + HC)], 'p': [(182, 296), (1305, 305), (1350, 202), (145, 195)]},
  'p1east': {'src': 'ld51', 'm': [(2.04, 1.83), (19.83, 1.83), (18.63, H1), (3.32, H1)], 'p': [(270, 1985), (1597, 1985), (1490, 837), (364, 832)]},
  'p1eastcor': {'src': 'ld51', 'm': [(3.32, H1), (18.63, H1), (18.83, H1 + HC), (3.12, H1 + HC)], 'p': [(364, 832), (1490, 837), (1521, 740), (319, 734)]},
  'p1gate': {'src': 'de', 'm': [(-3.01, 0), (3.01, 0), (3.01, 8.31), (-3.01, 8.31)], 'p': [(1055, 1151), (1419, 1151), (1419, 648), (1055, 648)]},
  'p1door': {'src': 'ld52', 'm': [(-11.72, 0), (-7.89, 0), (-7.89, 5.65), (-11.72, 5.65)], 'p': [(670, 1612), (968, 1612), (968, 1177), (670, 1177)]},
  'p1doorcor': {'src': 'ld52', 'm': [(-11.72, 5.65), (-7.89, 5.65), (-7.36, 7.02), (-12.20, 7.02)], 'p': [(670, 1177), (968, 1177), (1005, 1072), (630, 1072)]},
  'p1gatecor': {'src': 'de', 'm': [(-3.01, 8.31), (3.01, 8.31), (3.74, 9.93), (-3.74, 9.93)], 'p': [(1055, 648), (1419, 648), (1467, 550), (1015, 550)]},
}
INK = {'de': 70, 'ld52': 60, 'ld51': 60}
PPM = 62                              # texels per metre (the plates give 60-78 px/m)
if __name__ == '__main__':
    # where Lepsius puts the doorway in the west wing, in model metres (for the 3D doorway)
    W = FACES['p1west']
    door = {k: to_model(W, *p) for k, p in {'corTL': (630, 1072), 'corTR': (1005, 1072), 'bodyL': (670, 1180), 'bodyR': (968, 1180),
             'torus': (819, 1174), 'openL': (756, 1600), 'openR': (882, 1600), 'lintel': (819, 1272), 'foot': (819, 1610)}.items()}
    print('side door', door)
    out = {'door': door}; tot = 0
    for name, f in FACES.items():
        m = f['m']; w = max(m[1][0] - m[0][0], m[2][0] - m[3][0]); h = m[3][1] - m[0][1]
        Wt, Ht = int(min(1024, w * PPM)), int(min(1024, h * PPM))
        g = sample(f, Wt * 2, Ht * 2)                     # supersample, then reduce
        img = overlay(g, INK[f['src']]).resize((Wt, Ht), Image.LANCZOS)
        uri, n = webp_uri(img); out[name] = uri; tot += n; print(name, Wt, Ht, n)
    json.dump(out, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'textures3.json'), 'w')); print('total', tot)
