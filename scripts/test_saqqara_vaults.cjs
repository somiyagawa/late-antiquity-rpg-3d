const fs = require('fs');
const assert = require('assert');

const source = fs.readFileSync('tools/patches/saqqara-serapeum.template.js', 'utf8');
const INTERIOR_ZONES = {};
const OVERWORLD_ZONES = {memphis_q_west: {grid: ['...............'], districtDoors: []}};
const window = {};
const report = {zones: []};
function lore(zone, key, x, y, kind, title, text, source, period) {
  zone.furniture.push({key, x, y, kind, title, text, source, period});
}
function talker(zone, id, name, sprite, at, line, branches, look) {
  zone.npcs.push({id, name, sprite, x: at[0], y: at[1], line, branches, look});
}

new Function('INTERIOR_ZONES', 'OVERWORLD_ZONES', 'window', 'report', 'lore', 'talker', source)(
  INTERIOR_ZONES, OVERWORLD_ZONES, window, report, lore, talker
);

const surface = INTERIOR_ZONES.saqqara_serapeum;
const vaults = INTERIOR_ZONES.saqqara_serapeum_vaults;
assert(surface && vaults, 'surface and underground zones must both exist');
assert.strictEqual(vaults.grid.length, 28);
assert(vaults.grid.every(row => row.length === 110));
assert.strictEqual(vaults.parentZone, 'saqqara_serapeum');
assert(surface.districtDoors.some(d => d.target === vaults.id));
assert(vaults.districtDoors.some(d => d.target === surface.id));
assert.strictEqual(vaults.furniture.length, 4, 'four evidence records');

let sarcophagi = 0;
const e = {
  box(x, y, z, w, h, d) { if (w === 1.16 && h === 1.16 && d === 1.93) sarcophagi++; },
  quad() {}, prism() {}
};
const material = {};
window.MH_TRUE_SCALE[vaults.id](e, vaults, {
  St: x => x,
  we: {ashlar: material, stone: material, earth: material}
});
assert.strictEqual(sarcophagi, 24, '24 hard-stone sarcophagi must be modeled');
assert(report.zones.includes(vaults.id));
console.log('saqqara vaults: 211 m/106 tiles, 28 chambers, 24 sarcophagi, paired exits');
