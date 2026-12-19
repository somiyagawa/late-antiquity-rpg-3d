#!/usr/bin/env python3
"""
Patch mihr3d-engine.js (standalone or embedded inside mihr-rpg-3d.html) with
archaeologically grounded 3D realism upgrades for Ctesiphon and Egypt:
  1. Upgraded instanced background city houses lM() (plinth dado, timber lintels,
     projecting roof joists, stepped parapets, rooftop windcatcher/pergola).
  2. Upgraded Sasanian baked-brick fortifications in mhRoundWall() & mhCtesiphonWallSite()
     (stepped merlons, brick stringcourses, arrow-slit embrasures, arched gatehouse).
  3. Upgraded Tigris riverfront in mhTigrisLandingSite() (baked-brick quay embankment,
     extended timber jetty, close-up quffas/kelek/barge, riverbank reed clusters, far-bank arcade).
  4. Upgraded Taq Kasra rear throne-hall portal in Hy() (stepped arched brick doorway frame).
  5. Upgraded Egyptian temple pylon flagstaffs in Jy() (stone sockets, bronze collars,
     gilded bands, fluttering pennants).
  6. Per-site archaeological surroundings via mhRealSiteDetails() in Oc() for Philae,
     Saqqara, Giza, Karnak, Kom Ombo, Dendera, Taq Kasra, and Alexandria/Pharos.
"""
import mmap, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
HELPERS = open(os.path.join(HERE, "real-sites-3d.js"), "r", encoding="utf-8").read()

def replace_once(src, old, new, label):
    cnt = src.count(old)
    if cnt != 1:
        raise RuntimeError(f"[{label}] expected 1 match, got {cnt}")
    return src.replace(old, new, 1)

def patch_engine(src):
    if "function mhRealSiteDetails(" in src:
        # Keep the helper source refreshable.  Earlier releases only had an
        # “already applied” guard, which made archaeological corrections to a
        # site model impossible to carry back into the reversible standalone
        # without replacing the whole engine.  The injected helper has a
        # unique opening comment and ends immediately before the equally
        # unique Mihr3D export anchor, so replace that bounded block only.
        begin = "// Archaeological & historically grounded 3D realism enhancements for Ctesiphon and Egypt."
        # Site-model support may have been injected after this helper.  Keep
        # it byte-for-byte by stopping at its marker; older engines without
        # that optional block stop at the Mihr3D export instead.
        end = "// ---- Site models (Sketchfab CC BY / CC0 scans and reconstructions) ----"
        if end not in src:
            end = "window.Mihr3D={appendPetraFacade,"
        if src.count(begin) != 1 or src.count(end) != 1:
            raise RuntimeError("[refresh helpers] expected unique bounded helper block")
        a, b = src.index(begin), src.index(end)
        if a >= b:
            raise RuntimeError("[refresh helpers] invalid helper bounds")
        print("patch_real_sites_3d: refreshing applied helper block")
        return src[:a] + HELPERS + "\n" + src[b:]

    # 1. Inject helpers right before window.Mihr3D={appendPetraFacade,
    src = replace_once(
        src,
        "window.Mihr3D={appendPetraFacade,",
        HELPERS + "\nwindow.Mihr3D={appendPetraFacade,",
        "inject helpers"
    )

    # 2. Upgrade lM() instanced background city houses
    old_lM = (
        "function lM(i=0){let e=[],t=[],n=[],s=[.94,.9,.86].map(h=>h),r=h=>[h,h*.985,h*.96],"
        "a=(h,f,d,u,g)=>{e.push(...h,...f,...d,...h,...d,...u);for(let m=0;m<6;m++)t.push(...g),n.push(0)},"
        "o=(h,f,d,u,g,m,M,v)=>{let p=h-u/2,x=h+u/2,b=d-m/2,S=d+m/2,A=f+g;"
        "a([p,A,S],[x,A,S],[x,A,b],[p,A,b],v||M),a([p,f,S],[x,f,S],[x,A,S],[p,A,S],M.map(E=>E*.97)),"
        "a([x,f,b],[p,f,b],[p,A,b],[x,A,b],M.map(E=>E*.9)),a([x,f,S],[x,f,b],[x,A,b],[x,A,S],M.map(E=>E*.94)),"
        "a([p,f,b],[p,f,S],[p,A,S],[p,A,b],M.map(E=>E*.92))};"
        "o(0,0,0,1,1,1,r(s[0]),r(1)),o(0,1,-.47,1,.12,.06,r(.95)),o(0,1,.47,1,.12,.06,r(.95)),"
        "o(-.47,1,0,.06,.12,.88,r(.95)),o(.47,1,0,.06,.12,.88,r(.95));"
        "let c=[.12,.1,.08];"
        "if(a([-.075,0,.502],[.075,0,.502],[.075,.52,.502],[-.075,.52,.502],c),"
        "a([.22,.72,.502],[.34,.72,.502],[.34,.8,.502],[.22,.8,.502],c),"
        "a([-.502,.7,.08],[-.502,.7,-.08],[-.502,.78,-.08],[-.502,.78,.08],c),i===1)"
        "o(.22,1,-.2,.42,.5,.44,r(.93),r(1)),a([0,1.18,.025],[.14,1.18,.025],[.14,1.34,.025],[0,1.34,.025],c);"
        "else if(i===2){o(-.15,1,.1,.6,.02,.5,[.62,.55,.38]);"
        "for(let h of[-.42,.12])for(let f of[-.12,.32])o(h,1,f,.03,.34,.03,[.45,.36,.26]);"
        "o(-.15,1.32,.1,.64,.03,.54,[.7,.63,.42])}return Hc(e,t,n)}"
    )
    new_lM = (
        "function lM(i=0){let e=[],t=[],n=[],s=[.94,.9,.86],r=h=>[h,h*.985,h*.96],"
        "w=[.42,.32,.22],pl=[.82,.77,.71],tr=[.99,.95,.88],c=[.11,.09,.07],"
        "a=(h,f,d,u,g)=>{e.push(...h,...f,...d,...h,...d,...u);for(let m=0;m<6;m++)t.push(...g),n.push(0)},"
        "o=(h,f,d,u,g,m,M,v)=>{let p=h-u/2,x=h+u/2,b=d-m/2,S=d+m/2,A=f+g;"
        "a([p,A,S],[x,A,S],[x,A,b],[p,A,b],v||M),a([p,f,S],[x,f,S],[x,A,S],[p,A,S],M.map(E=>E*.97)),"
        "a([x,f,b],[p,f,b],[p,A,b],[x,A,b],M.map(E=>E*.9)),a([x,f,S],[x,f,b],[x,A,b],[x,A,S],M.map(E=>E*.94)),"
        "a([p,f,b],[p,f,S],[p,A,S],[p,A,b],M.map(E=>E*.92))};"
        # Main mass + lower plinth dado + cornice band + stepped parapet
        "o(0,0,0,1,1,1,r(s[0]),r(1));"
        "o(0,0,0,1.02,.2,1.02,pl,pl);"
        "o(0,.95,0,1.03,.05,1.03,tr,tr);"
        "o(0,1,-.47,1,.13,.07,r(.95)),o(0,1,.47,1,.13,.07,r(.95)),"
        "o(-.47,1,0,.07,.13,.88,r(.95)),o(.47,1,0,.07,.13,.88,r(.95));"
        # Projecting cedar roof-beam joists along front & back eaves
        "for(let j of[-.34,-.11,.11,.34])o(j,.93,0,.035,.035,1.1,w,w);"
        # Framed doorway (timber lintel + jambs + recessed opening)
        "o(0,.53,.505,.22,.05,.04,w,w);"
        "o(-.09,.26,.502,.03,.52,.025,pl,pl),o(.09,.26,.502,.03,.52,.025,pl,pl);"
        "a([-.075,0,.504],[.075,0,.504],[.075,.51,.504],[-.075,.51,.504],c);"
        # Framed upper windows with timber sills & lintels
        "for(let wx of[-.3,.28]){"
        "o(wx,.82,.505,.15,.03,.035,w,w),o(wx,.69,.505,.14,.025,.03,pl,pl);"
        "a([wx-.055,.705,.504],[wx+.055,.705,.504],[wx+.055,.805,.504],[wx-.055,.805,.504],c);}"
        "o(-.505,.81,0,.035,.03,.2,w,w),a([-.504,.7,.08],[-.504,.7,-.08],[-.504,.8,-.08],[-.504,.8,.08],c);"
        "if(i===1){"
        # Rooftop windcatcher / loggia with timber frame
        "o(.2,1,-.18,.44,.52,.46,r(.93),r(1));"
        "o(.2,1.5,-.18,.48,.05,.5,tr,tr);"
        "o(.2,1.38,.055,.22,.035,.04,w,w);"
        "a([.11,1.16,.054],[.29,1.16,.054],[.29,1.36,.054],[.11,1.36,.054],c);"
        "}else if(i===2){"
        # Shaded reed/linen pergola + roof storage jars
        "o(-.14,1,.1,.62,.02,.52,[.62,.55,.38]);"
        "for(let h of[-.42,.14])for(let f of[-.14,.34])o(h,1,f,.035,.36,.035,w,w);"
        "o(-.14,1.35,.1,.66,.035,.56,[.72,.64,.44]);"
        "o(.32,1,.26,.09,.16,.09,[.7,.45,.32]),o(.22,1,.32,.07,.13,.07,[.66,.42,.3]);"
        "}return Hc(e,t,n)}"
    )
    src = replace_once(src, old_lM, new_lM, "upgrade lM")

    # 3. Upgrade mhRoundWall with stepped Sasanian merlons, brick stringcourses, and arrow slits
    old_rw_end = (
        "    const tx = x + ca * (th / 2 + l(towerR) * .5), tz = z + sa2 * (th / 2 + l(towerR) * .5); // semicircular tower on the outer face\n"
        "    i.cylinder(tx, t, tz, l(towerR), l(towerR) * .94, h * 1.12, 10, k % 2 ? mud : mud2, a, U.brick);\n"
        "  }\n"
        "  for (const g of gates) { // gate towers\n"
        "    for (const s of [-1, 1]) { const a = g.at + s * (l(g.w) / 2 + l(towerR)) / r;\n"
        "      i.cylinder(cx + Math.cos(a) * r, t, cz + Math.sin(a) * r, l(towerR) * 1.25, l(towerR) * 1.2, h * 1.3, 12, mud, a, U.brick); }\n"
        "  }"
    )
    new_rw_end = (
        "    const trim = Ee('#d1ba93'), slit = Ee('#2b231c');\n"
        "    const tx = x + ca * (th / 2 + l(towerR) * .5), tz = z + sa2 * (th / 2 + l(towerR) * .5);\n"
        "    // Curtain-wall brick stringcourse & stepped Sasanian merlons\n"
        "    i.box(x + ca * ht, t + h - l(.55), z + sa2 * ht, l(.55), seg * .94, l(.45), trim, U.brick);\n"
        "    const mc = Math.max(3, Math.round(seg / l(3.6)));\n"
        "    for (let m = 0; m < mc; m++) {\n"
        "      const u = -hw + (m + .5) * seg / mc;\n"
        "      const [mx, , mz] = P(u, ht * .82, t + h);\n"
        "      i.box(mx, t + h, mz, l(.9), l(1.2), l(.9), mud2, U.brick);\n"
        "      i.box(mx, t + h + l(.9), mz, l(.7), l(.65), l(.55), trim, U.brick);\n"
        "    }\n"
        "    // Semicircular bastion tower with plinth, stringcourse collars & crown merlons\n"
        "    const tr = l(towerR);\n"
        "    i.cylinder(tx, t, tz, tr * 1.07, tr * 1.02, l(1.8), 10, mud2, a, U.brick);\n"
        "    i.cylinder(tx, t + l(1.8), tz, tr, tr * .94, h * 1.12 - l(1.8), 10, k % 2 ? mud : mud2, a, U.brick);\n"
        "    i.cylinder(tx, t + h * .62, tz, tr * 1.01, tr * 1.01, l(.42), 10, trim, a, U.brick);\n"
        "    i.cylinder(tx, t + h * 1.06, tz, tr * 1.0, tr * 1.02, l(.5), 10, trim, a, U.brick);\n"
        "    for (let m = 0; m < 6; m++) {\n"
        "      const ma = a + (m - 2.5) * .55;\n"
        "      i.box(tx + Math.cos(ma) * tr * .84, t + h * 1.12, tz + Math.sin(ma) * tr * .84, l(.75), l(.75), l(.95), trim, U.brick);\n"
        "    }\n"
        "  }\n"
        "  for (const g of gates) { // gate towers + Sasanian arched gatehouse\n"
        "    const trim = Ee('#d1ba93'), dark = Ee('#2a221b');\n"
        "    for (const s of [-1, 1]) {\n"
        "      const a = g.at + s * (l(g.w) / 2 + l(towerR)) / r;\n"
        "      const gx = cx + Math.cos(a) * r, gz = cz + Math.sin(a) * r, tr = l(towerR) * 1.25;\n"
        "      i.cylinder(gx, t, gz, tr * 1.08, tr * 1.03, l(2.2), 12, mud2, a, U.brick);\n"
        "      i.cylinder(gx, t + l(2.2), gz, tr, tr * .95, h * 1.3 - l(2.2), 12, mud, a, U.brick);\n"
        "      for (const f of [.45, .78, 1.24]) i.cylinder(gx, t + h * f, gz, tr * 1.03, tr * 1.03, l(.52), 12, trim, a, U.brick);\n"
        "      for (let m = 0; m < 8; m++) {\n"
        "        const ma = m * Math.PI / 4;\n"
        "        i.box(gx + Math.cos(ma) * tr * .85, t + h * 1.3, gz + Math.sin(ma) * tr * .85, l(.9), l(.9), l(1.15), trim, U.brick);\n"
        "      }\n"
        "    }\n"
        "    if (Math.abs(g.at - Math.PI) < .05) {\n"
        "      mhSasanianArchGate(i, cx + Math.cos(g.at) * r, t, cz + Math.sin(g.at) * r, g.w, H, thick, mud, mud2, trim, dark);\n"
        "    }\n"
        "  }"
    )
    src = replace_once(src, old_rw_end, new_rw_end, "upgrade mhRoundWall")

    # 4. Warm baked-brick palette for Ctesiphon wall
    old_ctes_wall = (
        "function mhCtesiphonWallSite(i, t) {\n"
        "  const R = 1800, rr = l(R), cx = 12 + rr + 6, cz = 5;\n"
        "  mhRoundWall(i, cx, t, cz, R, Math.PI - .35, Math.PI + .35, 13, 9, 34, 4.2, [{at: Math.PI, w: 14}]);\n"
        "  return {height: l(14), prim: null};\n"
        "}"
    )
    new_ctes_wall = (
        "function mhCtesiphonWallSite(i, t) {\n"
        "  const R = 1800, rr = l(R), cx = 12 + rr + 6, cz = 5;\n"
        "  mhRoundWall(i, cx, t, cz, R, Math.PI - .35, Math.PI + .35, 13, 9, 34, 4.2, [{at: Math.PI, w: 14}], 0, '#b5946d');\n"
        "  return {height: l(14), prim: null};\n"
        "}"
    )
    src = replace_once(src, old_ctes_wall, new_ctes_wall, "upgrade mhCtesiphonWallSite")

    # 5. Upgrade Tigris riverfront in mhTigrisLandingSite
    old_tigris = (
        "function mhTigrisLandingSite(i, t) {\n"
        "  const x0 = 13.5, W = l(230);\n"
        "  mhRiver(i, t, x0, x0 + W, -120, 130);\n"
        "  for (const [x, z, d] of [[16, 2, 3.2], [19, 6.5, 2.8], [24, -3, 3.4], [31, 9, 3], [45, 1, 3.2]]) mhQuffa(i, x, t, z, d);\n"
        "  mhKelek(i, 27, t, 3, 9, 5.5); mhKelek(i, 52, t, 12, 8, 5);\n"
        "  mhRiverShip(i, 38, t, -6, 18, 1); mhRiverShip(i, 70, t, 14, 15, -1);\n"
        "  const far = x0 + W + 2, bank = Ee('#b49e7c');\n"
        "  i.box(far + 20, t - .05, 5, 40, 250, l(1.5), bank, U.rubble);\n"
        "  for (let k = 0; k < 24; k++) { const j = Jt(k, 4), px = far + 3 + j * 25, pz = -110 + k * 10;\n"
        "    i.cylinder(px, t, pz, l(.28), l(.22), l(11 + j * 4), 6, Ee('#6b5236'), 0, U.ashlar); i.cylinder(px, t + l(10 + j * 4), pz, l(3.4), l(.3), l(2.4), 9, Ee('#5f6d3d'), j, U.rubble); }\n"
        "  return {height: l(12), prim: null};\n"
        "}"
    )
    new_tigris = (
        "function mhTigrisLandingSite(i, t) {\n"
        "  const x0 = 13.5, W = l(230);\n"
        "  const brick = Ee('#b5946d'), brick2 = Ee('#9c7d59'), wood = Ee('#6e4e30'), reed = Ee('#5c6f3e');\n"
        "  mhRiver(i, t, x0, x0 + W, -120, 130);\n"
        "  // Baked-brick Tigris quay embankment & timber mooring bollards along west shore\n"
        "  i.box(x0 - .35, t - l(1.8), 5, l(1.6), 44, l(2.05), brick2, U.brick, brick);\n"
        "  for (let bz = -10; bz <= 18; bz += 4) i.cylinder(x0 - .15, t + l(.2), bz, l(.22), l(.18), l(.95), 6, wood, 0, U.ashlar);\n"
        "  // Sturdy timber landing jetty projecting into the Tigris\n"
        "  i.box(x0 + 2.4, t + l(.12), 5.0, 5.2, 2.4, l(.22), wood, U.ashlar);\n"
        "  for (const px of [x0 + .6, x0 + 2.4, x0 + 4.4]) for (const pz of [4.0, 6.0]) i.cylinder(px, t - l(1.8), pz, l(.18), l(.16), l(2.15), 6, wood, 0, U.ashlar);\n"
        "  // Riverbank reed clusters along shallow water edge\n"
        "  for (let rz = -14; rz <= 22; rz += 2.2) {\n"
        "    if (Math.abs(rz - 5) < 2.2) continue;\n"
        "    const j = Jt(rz, 3);\n"
        "    i.cylinder(x0 + .45 + j * .6, t - l(.4), rz, l(.35), l(.12), l(1.6 + j * .8), 6, reed, rz, U.rubble);\n"
        "  }\n"
        "  // Close-up quffas, kelek timber rafts, and Mesopotamian river barges\n"
        "  for (const [x, z, d] of [[15.6, 2.2, 3.2], [17.4, 7.6, 2.9], [20.5, 4.2, 3.3], [24, -3, 3.4], [31, 9, 3], [45, 1, 3.2]]) mhQuffa(i, x, t, z, d);\n"
        "  mhKelek(i, 21.5, t, 8.8, 8.5, 5.2); mhKelek(i, 29, t, 2.2, 9, 5.5); mhKelek(i, 52, t, 12, 8, 5);\n"
        "  mhRiverShip(i, 27, t, -4.5, 16, 1); mhRiverShip(i, 38, t, -6, 18, 1); mhRiverShip(i, 70, t, 14, 15, -1);\n"
        "  const far = x0 + W + 2, bank = Ee('#b49e7c');\n"
        "  i.box(far + 20, t - .05, 5, 40, 250, l(1.5), bank, U.rubble);\n"
        "  for (let k = 0; k < 24; k++) { const j = Jt(k, 4), px = far + 3 + j * 25, pz = -110 + k * 10;\n"
        "    i.cylinder(px, t, pz, l(.28), l(.22), l(11 + j * 4), 6, Ee('#6b5236'), 0, U.ashlar); i.cylinder(px, t + l(10 + j * 4), pz, l(3.4), l(.3), l(2.4), 9, Ee('#5f6d3d'), j, U.rubble); }\n"
        "  return {height: l(12), prim: null};\n"
        "}"
    )
    src = replace_once(src, old_tigris, new_tigris, "upgrade mhTigrisLandingSite")

    # 6. Upgrade Taq Kasra rear throne-hall portal in Hy()
    old_hy_door = "i.quad([d+.02,t,n-p],[d+.02,t,n+p],[d+.02,t+x,n+p],[d+.02,t+x,n-p],h,[d+5,t,n],U.dark)"
    new_hy_door = (
        "i.quad([d+.02,t,n-p],[d+.02,t,n+p],[d+.02,t+x,n+p],[d+.02,t+x,n-p],h,[d+5,t,n],U.dark),"
        "i.box(d+l(.35),t,n-p-l(.45),l(.7),l(.9),x+l(.9),o,U.brick,c),"
        "i.box(d+l(.35),t,n+p+l(.45),l(.7),l(.9),x+l(.9),o,U.brick,c),"
        "i.box(d+l(.4),t+x,n,l(.8),p*2+l(2.0),l(.85),c,U.brick),"
        "i.box(d+l(.55),t,n,l(1.1),p*2+l(1.2),l(.25),c,U.ashlar)"
    )
    src = replace_once(src, old_hy_door, new_hy_door, "upgrade Hy rear portal")

    # 7. Upgrade Egyptian temple pylon flagstaffs in Jy()
    old_flags = "for(let[R,T]of M)i.cylinder(R,t,T,l(.45),l(.28),l(v.flagH||v.h*1.08),6,f,0,U.ashlar);"
    new_flags = "for(let[idx,[R,T]]of M.entries())mhEnhancedFlagstaff(i,R,t,T,v.flagH||v.h*1.08,f,idx);"
    src = replace_once(src, old_flags, new_flags, "upgrade Jy flagstaffs")

    # 8. Hook mhRealSiteDetails(e, c) in Oc() right before REAL_SCALE_BACKDROPS
    old_oc = 'let RB=[];try{let f=!i.indoor&&typeof window<"u"&&window.REAL_SCALE_BACKDROPS&&window.REAL_SCALE_BACKDROPS[e];'
    new_oc = 'if(!i.indoor)mhRealSiteDetails(e,c);let RB=[];try{let f=!i.indoor&&typeof window<"u"&&window.REAL_SCALE_BACKDROPS&&window.REAL_SCALE_BACKDROPS[e];'
    src = replace_once(src, old_oc, new_oc, "hook mhRealSiteDetails in Oc")

    return src

def main():
    if len(sys.argv) < 3:
        print("Usage: patch_real_sites_3d.py <in_file> <out_file>")
        sys.exit(1)
    inp, outp = sys.argv[1], sys.argv[2]
    # Applied standalone archives are hundreds of megabytes.  Refresh their
    # bounded helper block by streaming, so two full Unicode strings are not
    # resident at once.  The ordinary in-memory path below remains useful for
    # the small engine module and for the first application to pristine code.
    begin = b"// Archaeological & historically grounded 3D realism enhancements for Ctesiphon and Egypt."
    optional_end = b"// ---- Site models (Sketchfab CC BY / CC0 scans and reconstructions) ----"
    export_end = b"window.Mihr3D={appendPetraFacade,"
    with open(inp, "rb") as src:
        with mmap.mmap(src.fileno(), 0, access=mmap.ACCESS_READ) as mm:
            a, b = mm.find(begin), mm.find(optional_end)
            end = optional_end
            if b < 0:
                b, end = mm.find(export_end), export_end
            if a >= 0:
                if mm.find(begin, a + 1) >= 0 or b < 0 or mm.find(end, b + 1) >= 0 or a >= b:
                    raise RuntimeError("[refresh helpers] expected unique bounded helper block")
                helper = (HELPERS + "\n").encode("utf-8")
                with open(outp, "wb") as dst:
                    for lo, hi in ((0, a),):
                        for p in range(lo, hi, 16 * 1024 * 1024):
                            dst.write(mm[p:min(hi, p + 16 * 1024 * 1024)])
                    dst.write(helper)
                    for p in range(b, len(mm), 16 * 1024 * 1024):
                        dst.write(mm[p:min(len(mm), p + 16 * 1024 * 1024)])
                print(f"Refreshed {inp} -> {outp} ({len(helper) - (b - a):+d} bytes)")
                return
    data = open(inp, "r", encoding="utf-8").read()
    patched = patch_engine(data)
    with open(outp, "w", encoding="utf-8") as f:
        f.write(patched)
    print(f"Patched {inp} -> {outp} (+{len(patched)-len(data)} bytes)")

if __name__ == "__main__":
    main()
