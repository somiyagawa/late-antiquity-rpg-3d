// The East beyond Media: the ground of each town (2026-12-07). Tilled land around the towns and no date palms; the hills
// around Bazira (the Swat valley, with the hill of Barikot beside the town) are a sketch, not a survey.
const MH_FAR_EAST_GROUND = {w_merv: {oasisR: 110, relief: .4, shrubs: .5}, w_bactra: {oasisR: 110, relief: .5}, w_purushapura: {oasisR: 170, relief: .4}, w_taxila: {oasisR: 150, relief: .9, rocks: .4},
  w_bazira: {oasisR: 60, relief: 1.2, rocks: .6, rock: '#7d7a68'}, w_alexandria_eschate: {oasisR: 80, relief: .5, shrubs: .6}};
function mhFarEastGround(id, base, tone) {
  const e = {...base, label: 'east', sand: '#c4b189', soil: '#86724f', rock: '#93876f', greens: ['#62783c', '#73843f', '#84893f'], dunes: !1, ridge: 0, plateau: !1, fertile: 0, fields: 1, palms: 0, houses: .45,
    reeds: 0, shrubs: .4, rocks: .2, boulders: 0, haze: .95, cloud: .25, ...MH_FAR_EAST_GROUND[id]};
  return {...e, sandL: tone(e.sand), soilL: tone(e.soil), rockL: tone(e.rock), greensL: e.greens.map(tone), wheatL: tone(e.wheat), fallowL: tone(e.fallow), shallowL: tone(e.shallow), deepL: tone(e.deep)};
}
// end of the ground of the eastern towns
