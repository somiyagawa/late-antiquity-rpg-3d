// Philadelphia and Ecbatana: the ground around them (2026-12-07). Philadelphia: the theatre against the southern hill
// (about 6,000 seats, cavea about 102 m across; the model is the engine's general Roman theatre, its details not those
// of Amman), the citadel hill to the north. Ecbatana: a cool upland plain, the ground rising to the south-west toward
// Mount Alvand; the hills are a sketch, not a survey.
function mhHighlandBiome(base, tone) {
  const e = {...base, label: 'media', sand: '#b5a682', soil: '#84714f', rock: '#8a7f6c', greens: ['#6c7a46', '#7b8550', '#8a8c58'], relief: 1.1, dunes: !1, ridge: 0, plateau: !1,
    fertile: 0, fields: 0, palms: 0, houses: .2, reeds: 0, shrubs: .6, rocks: .5, boulders: .1, haze: .9, cloud: .3};
  return {...e, sandL: tone(e.sand), soilL: tone(e.soil), rockL: tone(e.rock), greensL: e.greens.map(tone), wheatL: tone(e.wheat), fallowL: tone(e.fallow), shallowL: tone(e.shallow), deepL: tone(e.deep)};
}
// end of the ground of Philadelphia and Ecbatana
