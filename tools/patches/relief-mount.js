// Records a carved panel on a monument face: corners [bottom-left, bottom-right, top-right, top-left]
// in world units, a scene kind and options. The panel is painted and mounted after the monuments
// mesh is built (mountMhReliefs), slightly in front of the stone so the carving reads as part of it.
function mhRelief(mesh, kind, corners, opt = {}) {
  const list = mesh.mhReliefs || (mesh.mhReliefs = []);
  const w = Math.hypot(corners[1][0] - corners[0][0], corners[1][2] - corners[0][2]);
  const h = Math.hypot(corners[3][0] - corners[0][0], corners[3][1] - corners[0][1], corners[3][2] - corners[0][2]);
  list.push({kind, corners: corners.map(p => p.slice()), w, h, opt});
}
// The face (bottom width wb, top width wt, height h) of a battered wall whose foot is at (cx, y, zb)
// and whose top edge is at zt; dir +1 faces +z, -1 faces -z; side faces use axis 'x'.
function mhReliefFace(mesh, kind, cx, y, zb, zt, wb, wt, h, opt = {}, dir = 1, axis = 'z', m = [.035, .03, .965, .93]) {
  const P = (u, v) => {
    const w = wb + (wt - wb) * v, along = (u - .5) * w * dir, out = zb + (zt - zb) * v;
    return axis === 'z' ? [cx + along, y + h * v, out] : [out, y + h * v, cx - along];
  };
  mhRelief(mesh, kind, [P(m[0], m[1]), P(m[2], m[1]), P(m[2], m[3]), P(m[0], m[3])], opt);
}
function mhSeedOf(text) { let h = 2166136261; for (const ch of String(text)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h >>> 0; }
const mhReliefTextures = new Map();
function mountMhReliefs(zone, ground) {
  const geo = ground.group.getObjectByName('monuments')?.geometry;
  const list = [...(geo?.userData?.mhReliefs || []), ...((window.MH_SCENE_RELIEFS && window.MH_SCENE_RELIEFS[zone.id]) || [])];
  if (!list.length || typeof document === 'undefined') return;
  const made = [], previousDispose = ground.dispose;
  ground.dispose = () => { for (const m of made) { ground.group.remove(m); m.geometry.dispose(); m.material.dispose(); } previousDispose(); };
  for (const r of list) {
    const ppm = r.opt.ppm || 40 * 1.85, cap = 1536; // pixels per world unit (1 unit = 1.85 m)
    let W = r.w * ppm, H = r.h * ppm; const k = Math.min(1, cap / Math.max(W, H)); W *= k; H *= k;
    const key = r.kind + '|' + (r.opt.seed || 0) + '|' + Math.round(W / 32) + 'x' + Math.round(H / 32) + '|' + JSON.stringify(r.opt);
    let tex = mhReliefTextures.get(key);
    if (!tex) {
      tex = new fi(mhPaintRelief(r.kind, r.opt.seed || 1, W, H, r.opt)); tex.colorSpace = Et; tex.anisotropy = 4; tex.needsUpdate = true;
      mhReliefTextures.set(key, tex); if (mhReliefTextures.size > 48) mhReliefTextures.delete(mhReliefTextures.keys().next().value);
    }
    const [a, b, c, d] = r.corners, g = new Vt();
    g.setAttribute('position', new pt([...a, ...b, ...c, ...a, ...c, ...d], 3));
    g.setAttribute('uv', new pt([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], 2)); g.computeVertexNormals();
    const mat = new on({map: tex, transparent: true, depthWrite: false, roughness: .95, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4});
    const mesh = new Gt(g, mat); mesh.name = 'relief-' + r.kind; mesh.receiveShadow = true; mesh.renderOrder = 1;
    ground.group.add(mesh); made.push(mesh);
  }
}
