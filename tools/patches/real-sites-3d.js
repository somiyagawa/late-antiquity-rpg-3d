// Archaeological & historically grounded 3D realism enhancements for Ctesiphon and Egypt.
// All extra surroundings are placed outside the playable grid [0..15] x [0..10] so walkability,
// doors, NPCs, and markers are never obstructed.

function mhEnhancedFlagstaff(i, x, t, z, hM, woodCol, seed) {
  const H = l(hM);
  const stone = Ee('#c4ad88'), bronze = Ee('#8f6f42'), gold = Ee('#d6b264');
  const red = Ee('#9c3a2b'), cream = Ee('#e4d6b8');
  // Stepped sandstone socket pedestal + bronze lower collar
  i.box(x, t, z, l(1.6), l(1.6), l(.9), stone, U.ashlar);
  i.cylinder(x, t + l(.9), z, l(.52), l(.46), l(2.2), 8, bronze, 0, U.bronze);
  // Cedar flagpole shaft with gilded bands
  i.cylinder(x, t + l(3.0), z, l(.42), l(.24), H - l(3.0), 8, woodCol, 0, U.ashlar);
  for (const frac of [.38, .68, .94]) {
    i.cylinder(x, t + H * frac, z, l(.38 - frac * .12), l(.38 - frac * .12), l(.45), 8, gold, 0, U.bronze);
  }
  // Gilded finial & fluttering temple pennant
  i.cylinder(x, t + H, z, l(.32), l(.06), l(.9), 8, gold, 0, U.bronze);
  const pTop = t + H - l(.6), pLen = l(3.6), pH = l(1.4);
  const dir = (seed % 2 === 0 ? 1 : -1) * .35;
  const pCol = seed % 2 === 0 ? red : cream;
  i.quad(
    [x + l(.2), pTop, z + l(.1)],
    [x + l(.2) + pLen, pTop - l(.35), z + l(.1) + dir],
    [x + l(.2) + pLen * .86, pTop - pH - l(.2), z + l(.1) + dir * .8],
    [x + l(.2), pTop - pH, z + l(.1)],
    pCol, [x, pTop, z - 2], U.rubble
  );
}

function mhSasanianArchGate(i, gx, t, gz, gateW, H, thick, brick, brick2, trim, dark) {
  const w = l(gateW), h = l(H), th = l(thick);
  const archH = h * .66, springH = h * .34, halfW = w * .42;
  // Upper parapet bridge spanning the gate towers
  i.box(gx, t + archH, gz, th * .92, w * 1.15, h * .36, brick, U.brick, trim);
  // Stringcourses & stepped Sasanian merlons on top of the gatehouse
  i.box(gx - th * .48, t + h - l(.5), gz, l(.7), w * 1.18, l(.55), trim, U.brick);
  const merlons = 7;
  for (let m = 0; m < merlons; m++) {
    const mz = gz - w * .5 + (m + .5) * w / merlons;
    i.box(gx - th * .44, t + h, mz, l(.75), l(1.1), l(.85), brick2, U.brick);
    i.box(gx - th * .44, t + h + l(.85), mz, l(.7), l(.62), l(.55), trim, U.brick);
  }
  // Recessed blind-arcade niches on the upper gate facade
  for (const s of [-1, 0, 1]) {
    const nz = gz + s * w * .28;
    i.box(gx - th * .47, t + archH + l(.6), nz, l(.35), l(1.7), h * .22, brick2, U.brick);
    i.box(gx - th * .48, t + archH + l(.6), nz - l(.95), l(.5), l(.45), h * .25, trim, U.brick);
    i.box(gx - th * .48, t + archH + l(.6), nz + l(.95), l(.5), l(.45), h * .25, trim, U.brick);
  }
  // Semicircular/parabolic arch spandrels & deep vaulted passageway
  const segs = 10;
  for (let k = 0; k < segs; k++) {
    const a0 = Math.PI * k / segs, a1 = Math.PI * (k + 1) / segs;
    const z0 = gz + Math.cos(a0) * halfW, y0 = t + springH + Math.sin(a0) * (archH - springH);
    const z1 = gz + Math.cos(a1) * halfW, y1 = t + springH + Math.sin(a1) * (archH - springH);
    const xF = gx - th * .46, xB = gx + th * .46;
    // Vault soffit
    i.quad([xF, y0, z0], [xB, y0, z0], [xB, y1, z1], [xF, y1, z1], brick2, [gx, t, gz], U.brick);
    // Spandrel wall above arch on western (city-facing) front
    i.quad([xF, y0, z0], [xF, y1, z1], [xF, t + archH, z1], [xF, t + archH, z0], brick, [gx + 4, t + archH, gz], U.brick);
  }
  // Flanking gate piers & recessed bronze-studded dark portal depth
  for (const s of [-1, 1]) {
    i.box(gx, t, gz + s * (halfW + w * .12), th * .92, w * .24, archH, brick2, U.brick);
    i.box(gx - th * .48, t + springH - l(.3), gz + s * (halfW + l(.3)), l(.55), l(.8), l(.5), trim, U.brick);
  }
  i.quad(
    [gx + th * .15, t, gz - halfW * .88],
    [gx + th * .15, t, gz + halfW * .88],
    [gx + th * .15, t + archH * .88, gz + halfW * .88],
    [gx + th * .15, t + archH * .88, gz - halfW * .88],
    dark, [gx - 4, t + 2, gz], U.dark
  );
}

function mhRealSiteDetails(zoneId, addMon) {
  const stone = Ee('#d6c29e'), stone2 = Ee('#bfa67e'), lime = Ee('#e4dac2');
  const granite = Ee('#7e6559'), darkGranite = Ee('#4d4642'), basalt = Ee('#3c3936');
  const mud = Ee('#b59772'), gold = Ee('#d9b45e'), lapis = Ee('#2f5378');
  const wood = Ee('#6e4e30'), bronze = Ee('#8a6b3e'), ember = Ee('#e67a2e');

  // 1. PHILAE: Stepped sandstone quay, First Cataract granite boulders, West Colonnade, Trajan's Kiosk
  if (zoneId === 'philae_isis' || zoneId === 'philae') {
    addMon({
      build: (i, t) => {
        // Stepped sandstone island embankment wall around forecourt edge
        i.box(-.65, t - l(2.2), 5.2, l(1.2), 11.4, l(2.35), stone2, U.ashlar, stone);
        i.box(15.65, t - l(2.2), 5.2, l(1.2), 11.4, l(2.35), stone2, U.ashlar, stone);
        i.box(7.5, t - l(2.2), 10.65, 16.6, l(1.2), l(2.35), stone2, U.ashlar, stone);
        // West Colonnade (6 sandstone papyrus columns + architrave + parapet along west quay)
        for (let k = 0; k < 6; k++) {
          const cz = 2.4 + k * 1.55, cx = -1.45;
          i.box(cx, t, cz, l(1.3), l(1.3), l(.45), stone2, U.ashlar);
          i.cylinder(cx, t + l(.45), cz, l(.44), l(.36), l(4.6), 10, stone, k, U.ashlar);
          i.cylinder(cx, t + l(5.05), cz, l(.38), l(.64), l(.95), 10, lime, k, U.ashlar);
          i.box(cx, t + l(6.0), cz, l(1.1), l(1.1), l(.35), stone2, U.ashlar);
        }
        i.box(-1.45, t + l(6.35), 6.25, l(1.2), 8.6, l(.95), stone, U.ashlar, lime);
        // Low intercolumnar screen wall on west quay
        i.box(-1.8, t, 6.25, l(.55), 8.2, l(1.6), stone2, U.ashlar);
        // Trajan's Kiosk silhouette on eastern shore (x=21.5, z=4.2)
        const kx = 21.5, kz = 4.2, kw = l(15.4), kl = l(20.7);
        i.box(kx, t - l(1.6), kz, kw + l(4), kl + l(4), l(1.8), stone2, U.ashlar, stone);
        for (let r = 0; r < 5; r++) {
          for (const sx of [-1, 1]) {
            const cx = kx + sx * kw * .44, cz = kz - kl * .44 + r * kl * .22;
            i.cylinder(cx, t + l(.2), cz, l(.48), l(.42), l(8.4), 10, stone, r, U.ashlar);
            i.cylinder(cx, t + l(8.6), cz, l(.44), l(.76), l(1.3), 10, lime, r, U.ashlar);
            i.box(cx, t + l(9.9), cz, l(1.2), l(1.2), l(1.4), stone2, U.ashlar);
          }
        }
        for (const sx of [-1, 1]) {
          i.box(kx + sx * kw * .44, t + l(.2), kz, l(.65), kl * .88, l(4.2), stone2, U.ashlar);
          i.box(kx + sx * kw * .44, t + l(11.3), kz, l(1.4), kl * .96, l(1.3), stone, U.ashlar, lime);
        }
        for (const sz of [-1, 1]) {
          i.box(kx, t + l(11.3), kz + sz * kl * .44, kw * .96, l(1.4), l(1.3), stone, U.ashlar, lime);
        }
        // First Cataract smooth dark-granite boulders jutting from the Nile
        const rocks = [
          [-5.5, 4.5, 2.4, 1.8], [-7.2, 8.2, 3.1, 2.2], [-4.2, 12.2, 2.0, 1.4],
          [1.5, 13.4, 2.3, 1.3], [13.8, 12.8, 2.6, 1.6], [18.5, 11.4, 3.2, 2.0],
          [-9.5, 1.2, 3.8, 2.6], [26.5, -2.0, 4.0, 2.8]
        ];
        for (const [rx, rz, rr, rh] of rocks) {
          i.cylinder(rx, t - l(2.0), rz, rr, rr * .62, l(2.0) + rh, 9, darkGranite, rx, U.bedrock);
        }
        return { height: l(13), prim: null };
      },
      x: 7.5, z: 5, r: 24, ground: !0
    });
  }

  // 2. SAQQARA SOUTH COURT: Djoser's south-east entrance, entrance colonnade and South Tomb.
  // Evidence: J.-P. Lauer, La pyramide à degrés I–II (1936), preserved in the IFAO Lauer archive
  // (EG-IFAO-FJPL-2-1-ArchLauer_0080/0083); Ministry of Tourism and Antiquities, “The Southern
  // Tomb” (south-west corner, rectangular upper building, niched facade and protective cobra
  // frieze; the 7.5 x 7.5 m, c.31 m shaft belongs below ground and is not drawn here).
  // Lauer's plan gives the entrance colonnade forty attached ribbed columns over c.54 m, followed
  // by a transverse group of eight.  Their exact survival in the later third century AD is not
  // documented: the varying heights, missing roof, fallen blocks and sand here are deliberately
  // marked as a conservative reconstruction, not the restored modern monument.  Modern roofing,
  // lamps, stairs and railings are excluded.
  if (zoneId === 'saqqara_court') {
    addMon({
      build: (i, t) => {
        const pale = Ee('#ddd0b4'), oldLime = Ee('#c7b58f'), breakCol = Ee('#aa9774');
        const sand = Ee('#cbb184'), shadow = Ee('#51483d');
        // The two visible stretches of the niched limestone enclosure.  The enclosure as a whole
        // is already drawn at true scale by zp(); these close pieces give the player the actual
        // palace-facade articulation instead of an unbroken generic wall.
        for (const sx of [-1, 1]) {
          const wx = sx < 0 ? -2.4 : 17.4;
          i.box(wx, t, 5.2, l(3.0), 14.0, l(9.2), lime, U.ashlar, stone);
          for (let k = 0; k < 9; k++) {
            const bz = -1.0 + k * 1.55;
            i.box(wx - sx * l(1.65), t, bz, l(.75), l(1.2), l(9.4), stone, U.ashlar, lime);
            if (k % 2 === 0) i.box(wx - sx * l(1.8), t + l(7.8), bz, l(.9), l(1.4), l(.65), lime, U.ashlar);
          }
        }
        // South-east real entrance and the 54 m colonnade extending east of the playable court.
        // One opening is functional; the flanking “doors” are stone simulacra.  The real passage
        // was narrow (about 1 m); it is widened to 1.25 m here so the opening remains legible.
        const ex = 49.0, ez = 6.8;
        i.box(ex, t, ez - 3.35, l(4.7), l(5.1), l(9.2), oldLime, U.ashlar, pale);
        i.box(ex, t, ez + 3.35, l(4.7), l(5.1), l(9.2), oldLime, U.ashlar, pale);
        i.box(ex, t + l(6.5), ez, l(4.7), l(1.25), l(2.7), pale, U.ashlar, oldLime);
        i.quad([ex - l(2.36), t, ez - l(.62)], [ex - l(2.36), t, ez + l(.62)],
          [ex - l(2.36), t + l(6.5), ez + l(.62)], [ex - l(2.36), t + l(6.5), ez - l(.62)], shadow, [ex - 5, t + 2, ez], U.dark);
        for (const s of [-1, 1]) { // dummy stone leaves beside the true opening
          const z = ez + s * l(2.05);
          i.box(ex - l(2.39), t + l(.35), z, l(.22), l(1.15), l(5.2), breakCol, U.ashlar);
          i.box(ex - l(2.42), t + l(2.7), z, l(.16), l(.72), l(.22), oldLime, U.ashlar);
        }

        // Forty attached, ribbed limestone columns: first 12 pairs, a thick cross-wall, then 8.
        // The columns imitate bound plant bundles in stone; they are not freestanding classical
        // shafts.  Several upper parts and architraves are missing to express an uncertain Roman-
        // period state without importing Lauer's twentieth-century concrete shelter.
        const x0 = 20.0, x1 = 47.9, step = (x1 - x0) / 19;
        for (let k = 0; k < 20; k++) {
          const x = x0 + k * step;
          for (const side of [-1, 1]) {
            const z = ez + side * l(2.45), full = ![2, 7, 15, 18].includes(k);
            const h = l(full ? 6.05 : (k % 2 ? 3.7 : 4.55));
            i.box(x, t, z + side * l(.43), l(.62), l(.68), h, oldLime, U.ashlar, pale); // attached pier
            i.cylinder(x, t + l(.18), z, l(.52), l(.43), h - l(.18), 12, pale, k + side, U.ashlar);
            i.cylinder(x, t + h - l(.42), z, l(.44), l(.67), l(.42), 12, oldLime, k, U.ashlar);
            // Four shallow ribs make the bundle-column silhouette legible at walking distance.
            for (let q = 0; q < 4; q++) {
              const a = q * Math.PI / 2;
              i.cylinder(x + Math.cos(a) * l(.42), t + l(.28), z + Math.sin(a) * l(.42), l(.075), l(.06), Math.max(l(.4), h - l(.72)), 6, oldLime, q, U.ashlar);
            }
          }
          if (k === 11) i.box(x + step * .45, t, ez, l(1.15), l(5.7), l(6.4), oldLime, U.ashlar, pale);
          if (![2, 7, 15, 18].includes(k) && k % 3 !== 1)
            i.box(x, t + l(6.08), ez, step * .92, l(5.55), l(.5), oldLime, U.ashlar, pale);
        }
        // The transverse eight-column vestibule at the west end.
        for (let k = 0; k < 4; k++) for (const side of [-1, 1]) {
          const x = x0 - l(1.4) - side * l(1.25), z = ez - l(2.4) + k * l(1.6);
          const h = l(k === 3 && side > 0 ? 3.6 : 5.9);
          i.box(x + side * l(.38), t, z, l(.62), l(.62), h, oldLime, U.ashlar);
          i.cylinder(x, t + l(.18), z, l(.5), l(.42), h - l(.18), 12, pale, k, U.ashlar);
        }

        // Sand tongues and fallen architrave fragments in the roofless sections.  These are a
        // plausible third-century weathering state, not an excavated stratum assigned to AD 240–270.
        for (let k = 0; k < 13; k++) {
          const x = 20.5 + k * 2.2, z = ez + (k % 2 ? 1 : -1) * l(1.15);
          i.box(x, t - l(.08), z, l(1.6 + (k % 3) * .5), l(.9), l(.18 + (k % 2) * .12), sand, U.rubble);
        }
        for (const [x, z, rot] of [[23.2, 5.1, .08], [31.4, 8.4, -.13], [42.8, 5.3, .11]])
          i.box(x, t + l(.05), z, l(2.6), l(.58), l(.55), breakCol, U.ashlar, pale);

        // South Tomb upper building in the south-west corner.  Length, wall height and the amount
        // standing in the third century are estimates; the rectangular superstructure, niched
        // facade and cobra frieze are documented.  Its underground shaft/corridors remain sealed.
        const sx0 = -35.0, sx1 = -4.6, sz0 = 12.6, sz1 = 19.4, sh = l(3.9);
        i.box((sx0 + sx1) / 2, t, (sz0 + sz1) / 2, sx1 - sx0, sz1 - sz0, l(.35), oldLime, U.ashlar);
        i.box((sx0 + sx1) / 2, t, sz0, sx1 - sx0, l(.7), sh, pale, U.ashlar, oldLime);
        i.box((sx0 + sx1) / 2, t, sz1, sx1 - sx0, l(.7), sh, oldLime, U.ashlar, pale);
        i.box(sx0, t, (sz0 + sz1) / 2, l(.7), sz1 - sz0, sh, oldLime, U.ashlar);
        i.box(sx1, t, (sz0 + sz1) / 2, l(.7), sz1 - sz0, sh, oldLime, U.ashlar);
        for (let k = 0; k < 22; k++) { // alternating recessed palace-facade niches on north face
          const x = sx0 + 1.15 + k * (sx1 - sx0 - 2.3) / 21;
          const inset = k % 2 ? l(.28) : l(.12);
          i.box(x, t + l(.35), sz0 - l(.38) - inset, l(.52), l(.18), l(2.8), k % 2 ? breakCol : oldLime, U.ashlar);
        }
        // Protective cobra frieze above the chapel facade: upright hood, head and short projecting snout.
        for (let k = 0; k < 28; k++) {
          const x = sx0 + .8 + k * (sx1 - sx0 - 1.6) / 27, z = sz0 - l(.48);
          i.cylinder(x, t + sh, z, l(.16), l(.11), l(.55), 7, oldLime, k, U.ashlar);
          i.box(x, t + sh + l(.24), z - l(.08), l(.34), l(.12), l(.32), pale, U.ashlar);
          i.box(x, t + sh + l(.49), z - l(.18), l(.17), l(.28), l(.14), pale, U.ashlar);
        }
        // A low drift hides the south edge rather than displaying the modern cleared trench.
        i.box((sx0 + sx1) / 2, t - l(.12), sz1 + l(.8), sx1 - sx0 + l(3), l(2.2), l(.35), sand, U.rubble);

        // B-shaped stone boundary markers retained from the earlier close-up, now beside the
        // south-court route rather than standing in for the whole complex.
        for (const cx of [-.9, 15.9]) {
          for (const dz of [-.55, .55]) {
            i.cylinder(cx, t, 6.8 + dz, l(.95), l(.72), l(1.55), 10, lime, cx, U.ashlar);
          }
          i.box(cx, t, 6.8, l(1.2), l(1.2), l(.35), stone2, U.ashlar);
        }
        return { height: l(10), prim: null };
      },
      x: 7.5, z: 5, r: 58, ground: !0
    });
  }

  // 3. GIZA PLATEAU: Basalt Mortuary Temple pavement, Khufu boat-pit megaliths, causeway curbs
  if (zoneId === 'giza_plateau') {
    addMon({
      build: (i, t) => {
        i.box(18.6, t - .02, 2.5, 5.2, 8.8, .18, basalt, U.ashlar);
        for (let k = 0; k < 5; k++) {
          i.box(16.6 + (k % 2) * 1.4, t + .05, -0.5 + k * 1.6, 1.1, 1.1, .35, granite, U.granite);
        }
        for (let k = 0; k < 8; k++) {
          i.box(2.2 + k * 1.55, t, 11.45, 1.38, 2.1, .42 + (k % 2) * .06, lime, U.ashlar, stone);
        }
        i.box(18.5, t, 9.6, 6.5, .85, .95, stone2, U.ashlar, lime);
        return { height: l(2), prim: null };
      },
      x: 7.5, z: 5, r: 22, ground: !0
    });
  }

  // 4. KARNAK AMUN: Obelisk tips (Hatshepsut/Thutmose I), Taharqa giant papyrus columns, temenos curbs
  if (zoneId === 'karnak_amun') {
    addMon({
      build: (i, t) => {
        for (const sx of [-1, 1]) {
          i.box(sx < 0 ? -2.2 : 17.2, t, 5.8, l(2.6), 11.0, l(7.5), mud, U.brick, stone2);
        }
        for (const [ox, oz, oh] of [[5.2, -16.0, 29.5], [10.4, -14.5, 22.0]]) {
          const b = l(oh) * .085;
          i.frustum(ox, t, oz, b, b, b * .62, b * .62, l(oh) * .91, granite, U.granite);
          i.frustum(ox, t + l(oh) * .91, oz, b * .62, b * .62, .05, .05, l(oh) * .09, gold, U.bronze);
        }
        for (const sx of [-1, 1]) {
          for (let k = 0; k < 3; k++) {
            const cx = 7.5 + sx * 2.4, cz = -7.5 - k * 2.8;
            i.cylinder(cx, t, cz, l(.95), l(.78), l(19.0), 10, stone, k, U.ashlar);
            i.cylinder(cx, t + l(19.0), cz, l(.82), l(1.55), l(2.2), 10, lime, k, U.ashlar);
          }
        }
        return { height: l(30), prim: null };
      },
      x: 7.5, z: -4, r: 28, ground: !0
    });
  }

  // 5. KOM OMBO: Nile riverbank terrace, circular Nilometer stone well, twin offering plinths
  if (zoneId === 'komombo_temple') {
    addMon({
      build: (i, t) => {
        i.box(-2.4, t - l(1.8), 5.0, l(3.6), 13.0, l(2.2), stone2, U.ashlar, stone);
        const nx = -2.4, nz = 6.2;
        i.cylinder(nx, t + l(.2), nz, l(2.6), l(2.5), l(1.3), 14, stone, 0, U.ashlar);
        i.cylinder(nx, t + l(.25), nz, l(1.9), l(1.9), l(1.28), 14, basalt, 0, U.dark);
        for (const sx of [-1, 1]) {
          const cx = sx < 0 ? -1.4 : 16.4;
          for (const cz of [3.5, 6.5, 9.0]) {
            i.cylinder(cx, t, cz, l(.55), l(.46), l(5.2), 10, stone, cz, U.ashlar);
            i.cylinder(cx, t + l(5.2), cz, l(.48), l(.78), l(1.0), 10, lime, cz, U.ashlar);
          }
        }
        return { height: l(7), prim: null };
      },
      x: 7.5, z: 5, r: 22, ground: !0
    });
  }

  // 6. DENDERA: Astronomical lapis/gold cornice accent & Hathor offering braziers
  if (zoneId === 'dendera_temple') {
    addMon({
      build: (i, t) => {
        i.box(7.5, t + l(14.6), 2.3, l(34.5), l(.65), l(.55), lapis, U.ashlar);
        i.box(7.5, t + l(15.2), 2.3, l(34.8), l(.7), l(.32), gold, U.bronze);
        for (const sx of [-1, 1]) {
          const bx = sx < 0 ? -1.2 : 16.2;
          for (const bz of [4.8, 8.2]) {
            i.box(bx, t, bz, l(1.2), l(1.2), l(.5), stone2, U.ashlar);
            i.cylinder(bx, t + l(.5), bz, l(.42), l(.56), l(1.1), 8, bronze, bz, U.bronze);
            i.cylinder(bx, t + l(1.6), bz, l(.46), l(.22), l(.28), 8, ember, bz, U.rubble);
          }
        }
        return { height: l(16), prim: null };
      },
      x: 7.5, z: 4, r: 22, ground: !0
    });
  }

  // 7. CTESIPHON IWAN (Taq Kasra): Flanking Sasanian fire-brazier tripods & low baked-brick court curbs
  if (zoneId === 'ctesiphon_iwan') {
    addMon({
      build: (i, t) => {
        for (const sz of [-1, 1]) {
          const bz = 5 + sz * 5.8;
          i.box(4.5, t, bz, 12.0, l(1.2), l(1.3), mud, U.brick, stone2);
          i.box(7.6, t, bz - sz * .2, l(1.5), l(1.5), l(.6), stone2, U.ashlar);
          i.cylinder(7.6, t + l(.6), bz - sz * .2, l(.48), l(.35), l(1.2), 8, bronze, sz, U.bronze);
          i.cylinder(7.6, t + l(1.8), bz - sz * .2, l(.68), l(.52), l(.45), 10, bronze, sz, U.bronze);
          i.cylinder(7.6, t + l(2.25), bz - sz * .2, l(.46), l(.14), l(.45), 8, ember, sz, U.rubble);
        }
        return { height: l(3), prim: null };
      },
      x: 7.5, z: 5, r: 16, ground: !0
    });
  }

  // 8. ALEXANDRIA / PHAROS HARBOUR: Moored Hellenistic merchant ships using curved hull mhRiverShip
  if (zoneId === 'alexandria' || zoneId === 'pharos_court') {
    addMon({
      build: (i, t) => {
        const ships = zoneId === 'alexandria'
          ? [[-7.5, -9.0, 14, 1], [21.5, -10.5, 16, -1]]
          : [[-9.5, 5.5, 15, 1], [24.5, 6.0, 14, -1]];
        for (const [sx, sz, len, dir] of ships) {
          mhRiverShip(i, sx, t - l(.15), sz, len, dir);
        }
        return { height: l(11), prim: null };
      },
      x: 7.5, z: 5, r: 30, ground: !0
    });
  }
}
