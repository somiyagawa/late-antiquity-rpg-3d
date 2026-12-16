"""Reversible presentation layer for the hosted field engine.
The immutable standalone digest still covers the complete archival release.
"""
from pathlib import Path

ANCHOR = b'function mhKaranisSite(i, t) {'
START = b'/* landscape-3c:begin */\n'
END = b'/* landscape-3c:end */\n'
CHANGES = (
    ('window.Mihr3D={appendPetraFacade,', 'window.Mihr3D={createLandscape:mhLandscapeView,appendPetraFacade,'),
    ("""    i.box(gx + dx, t, gz + dz, w, d, l(3.2), mud2, U.brick, mud);
    const n = Math.round(Math.max(w, d) / l(2.6));
    for (let k = 0; k < n; k++) { const along = w > d, px = along ? gx + dx - w / 2 + (k + .5) * w / n : gx + dx, pz = along ? gz + dz : gz + dz - d / 2 + (k + .5) * d / n;
      i.cylinder(px, t + l(3.2), pz, l(1.15), l(.3), l(1.1), 8, mud, 0, U.brick); }""",
     """    mhGranaryRange(i, gx + dx, t - .3 + l(1) - .008, gz + dz, w, d, Math.sign(dx));"""),
    ('mhQuffa(i, x, t, z, d);', 'mhBasketBoat(i, x, t, z, d);'),
    ('"mh-monument-4"', '"mh-monument-5"'),
    ("""    const hx = [-2, 7.5, 15.5, 22][c], hz = -4 - r * 6, h = l(6 + ((r * 3 + c) % 3) * 2.5);
    i.box(hx, t, hz, l(9), l(9), h, (r + c) % 2 ? mud : mud2, U.brick, mud);
    Fh(i, hx, t + .01, hz + l(4.52), l(1.2), l(2), dark);
    if ((r + c) % 3 === 0) { i.cylinder(hx + l(2), t + h, hz, l(1.6), l(1.2), l(2.6), 10, Ee('#c2a47c'), 0, U.brick); } // dovecote""",
     """    mhKaranisHome(i, [-2, 7.5, 15.5, 22][c], t - .3 + l(1) - .008, -4 - r * 6, r, c);"""),
    ("""  const brick = Ee('#b5946d'), brick2 = Ee('#9c7d59'), wood = Ee('#6e4e30'), reed = Ee('#5c6f3e');
  mhRiver(i, t, x0, x0 + W, -120, 130);""",
     """  const brick = Ee('#b5946d'), brick2 = Ee('#9c7d59'), wood = Ee('#6e4e30');
  mhTigrisShore(i, t, x0, W);"""),
    ("""  // Sturdy timber landing jetty projecting into the Tigris
  i.box(x0 + 2.4, t + l(.12), 5.0, 5.2, 2.4, l(.22), wood, U.ashlar);
  for (const px of [x0 + .6, x0 + 2.4, x0 + 4.4]) for (const pz of [4.0, 6.0]) i.cylinder(px, t - l(1.8), pz, l(.18), l(.16), l(2.15), 6, wood, 0, U.ashlar);
  // Riverbank reed clusters along shallow water edge
  for (let rz = -14; rz <= 22; rz += 2.2) {
    if (Math.abs(rz - 5) < 2.2) continue;
    const j = Jt(rz, 3);
    i.cylinder(x0 + .45 + j * .6, t - l(.4), rz, l(.35), l(.12), l(1.6 + j * .8), 6, reed, rz, U.rubble);
  }""",
     """  // The pier and bank vegetation are part of mhTigrisShore."""),
    ("""  const far = x0 + W + 2, bank = Ee('#b49e7c');
  i.box(far + 20, t - .05, 5, 40, 250, l(1.5), bank, U.rubble);
  for (let k = 0; k < 24; k++) { const j = Jt(k, 4), px = far + 3 + j * 25, pz = -110 + k * 10;
    i.cylinder(px, t, pz, l(.28), l(.22), l(11 + j * 4), 6, Ee('#6b5236'), 0, U.ashlar); i.cylinder(px, t + l(10 + j * 4), pz, l(3.4), l(.3), l(2.4), 9, Ee('#5f6d3d'), j, U.rubble); }""",
     """  // The palm stands are batched with the banks."""),
    ("""        } else if (kind == 7) { mhR = .45; } // bronze""",
     """        } else if (kind == 11) { // worn mud render over shallow curved brick courses
          vec2 bed = uv;
          bed.y += .076 * cos(uv.x * .69) + .013 * mh_noise(uv * 1.42);
          ms = mhMasonry(bed, .113, .332, .014, 4.);
          float grain = mh_noise(uv * 16.6);
          float plaster = smoothstep(.34, .68, mh_fbm(uv * .68) + .065 * grain);
          float joint = ms.x * (1. - .92 * plaster);
          diffuseColor.rgb *= (.82 + .21 * plaster + .13 * grain + ms.y * .13) * (1. - joint * .42);
          mhH = mix(ms.z * .53, .3 * grain, plaster) + .15 * grain;
          mhR = .99; mhB = .019;
        } else if (kind == 12) { // timber. Align the grain with jetty planks on top faces.
          vec2 board = abs(Nw.y) > .78 ? P.xz : uv;
          float streak = mh_noise(vec2(board.x * 25. + mh_noise(board * 3.), board.y * 1.75));
          diffuseColor.rgb *= .76 + .44 * streak;
          mhH = streak; mhR = .92; mhB = .006;
        } else if (kind == 7) { mhR = .45; } // bronze"""),
)


# The earliest hosted layer predates this edit. Accept its exact original
# yard during reverse builds, but still reject partly changed sources.
VEH_YARD = ("""  const mud = Ee('#a08866'), mud2 = Ee('#8e7757'), ruin = Ee('#b49e7c');
  for (let k = 0; k < 9; k++) { const j = Jt(k, 3); // inside the wall: open ground with wells, ovens and a few houses
    const hx = -4 + k * 2.6, hz = -16 - j * 10;
    if (k % 3 === 0) i.box(hx, t, hz, l(10), l(10), l(3.5 + j * 2), k % 2 ? mud : mud2, U.brick, mud);
    else { i.cylinder(hx, t, hz, l(1.1), l(1.1), l(.7), 10, mud2, 0, U.brick); i.cylinder(hx + l(3), t, hz + l(2), l(.9), l(.5), l(1.3), 8, Ee('#8a5a3c'), 0, U.brick); }
  }""",
            """  const ruin = Ee('#b49e7c');
  mhVehYards(i,t);""")


def adapt_landscape(body, restore=False):
    if restore:
        if START not in body and END not in body:
            return body  # Releases built before this layer existed.
        if body.count(START) != 1 or body.count(END + ANCHOR) != 1:
            raise ValueError('Damaged landscape layer')
        a = body.index(START)
        b = body.index(END, a) + len(END)
        body = body[:a] + body[b:]
    elif START in body or END in body or body.count(ANCHOR) != 1:
        raise ValueError('Unexpected landscape anchor')
    changes = CHANGES
    if not restore or VEH_YARD[0].encode() not in body:
        changes += (VEH_YARD,)
    for old, new in changes:
        before, after = (new, old) if restore else (old, new)
        if body.count(before.encode()) != 1:
            raise ValueError(f'Ambiguous field edit: {before[:60]!r}')
        body = body.replace(before.encode(), after.encode())
    if not restore:
        layer = Path(__file__).with_suffix('.js').read_bytes()
        body = body.replace(ANCHOR, START + layer + END + ANCHOR)
    return body
