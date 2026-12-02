
/* Real-scale landmarks seen from the city maps (3D field).
 * The site maps already build these monuments at true size (metres / 1.85 per tile). Here the same models also stand outside
 * the walkable city map, on the side where they lie, so that the town and its landmark are seen at one scale. The distance
 * beyond the map edge is approximate; the plan of the city map itself stays schematic.
 */
// Read by the 3D engine when it builds a zone, so that zones registered later (monument sites, the Levant) are included.
window.REAL_SCALE_BACKDROPS = (() => {
  const m = v => v / 1.85, Z = id => (typeof OVERWORLD_ZONES !== 'undefined' ? OVERWORLD_ZONES[id] : null);
  return {
    // Palmyra: the sanctuary of Bel (temenos about 205 m square, temple 30 x 55 m on its podium) at the east end of the
    // colonnade; its west propylaea face the city.
    palmyra: () => [{kind: 'bel', x: 17.5 + m(102.5), z: 5, name: 'ベール神殿の聖域（東端）'}],
    // Thebes: Luxor temple south of the town; its pylon (65 m wide, 24 m high) faces north toward Karnak.
    thebes: () => { const lux = Z('luxor_temple')?.templeModel; return lux ? [{kind: 'temple', model: lux, x: 12, z: 10.5 + m(30), rot: Math.PI, name: lux.name}] : []; },
    // Caesarea: the theatre at the south end of the city, its stage toward the sea in the west.
    levant_caesarea: () => [{kind: 'theatre', x: 14, z: 13.5 + m(50), name: 'カエサレアの劇場'}],
    // Aelia Capitolina: the north gate in the city wall, north of the town.
    levant_aelia: () => [{kind: 'gate', dx: -1.5, dz: -m(42), name: 'アエリア・カピトリーナの北門'}]
  };
})();
