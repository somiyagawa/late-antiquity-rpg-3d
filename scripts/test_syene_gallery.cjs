// Run with node scripts/test_syene_gallery.cjs. No browser or game save needed.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const moduleText = name => read('../public/assets/modules/' + name + '.js');

async function test() {
  const nodes = new Map();
  let images = 0;
  function node(tag) {
    if (tag === 'img') images++;
    return {
      children: [], dataset: {}, style: {}, value: '',
      classList: {add(){}, remove(){}, contains(){return false}, toggle(){}},
      focus(){},
      append(...items) { this.children.push(...items); },
      replaceChildren(...items) { this.children = items; },
      setAttribute(k, v) { this[k] = v; },
      getAttribute(k) { return this[k]; },
      addEventListener(k, fn) { this[k] = fn; },
      contains(item) { return this.children.includes(item); },
      insertAdjacentHTML(){}, remove(){}
    };
  }
  function byId(id) {
    if (!nodes.has(id)) nodes.set(id, node(id));
    return nodes.get(id);
  }
  const document = {documentElement: {lang:'ja'}, getElementById:byId,
    createElement:node, addEventListener(){}};
  const src = moduleText('landmarks');
  assert.ok(src.includes(read('street_gallery.js')));
  const g = vm.runInNewContext(moduleText('study-art') + '\n' + src + '\nlandmarkGallery',
    {window:{}, document, state:{readingHistory:[]}, requestAnimationFrame:fn=>fn(), Option:class {}, FIELD_PAINTINGS:new Map(), CITY_LANDSCAPE:{},
      BATTLE_SCENERY:{}, LANDSCAPE_CAPTIONS:{}, regionalImageSource:()=>''});
  const {landmarks} = await g.loadCatalogue();
  assert.equal(images, 0);
  for (const row of landmarks.filter(r=>r.scene)) {
    for (const id of row.ids) assert.equal(g.artKeyForDiscovery({id}), row.key);
  }
  assert.equal(g.artKeyForDiscovery({id:'w_athens_cella_athena'}),'plate_w_athens_cella_athena');
  const slot = byId('discoveryReconstruction');
  for (const [id, key, link, refs] of [
    ['papyrus_pinakes','scene_sillybos','scene_ephesushall',3],
    ['w_ephesus_celsus','scene_ephesushall','scene_sillybos',1],
    ['papyrus_pindar','scene_reins','scene_cyreneshaft',2],
    ['w_cyrene_zeus','scene_cyreneshaft','scene_reins',2],
    ['papyrus_thoth','scene_votivebird','scene_tunasteps',3],
    ['w_hermopolis_tuna','scene_tunasteps','scene_votivebird',2],
    ['papyrus_john','scene_ropebed','scene_durafont',3],
    ['lm_dura_church','scene_durafont','scene_ropebed',2],
    ['papyrus_pneumatica','scene_coinflow','scene_belwater',1],
    ['palmyra_bel_court_court','scene_belwater','scene_coinflow',2],
    ['papyrus_elements','scene_circinus','scene_portbend',3],
    ['w_rome_portus','scene_portbend','scene_circinus',2],
    ['papyrus_iliad','scene_sidonfold','scene_eastporch',2],
    ['w_athens_parthenon','scene_eastporch','scene_sidonfold',2],
    ['papyrus_frogs','scene_versepan','scene_oxseats',3],
    ['w_oxyrhynchus_theatre','scene_oxseats','scene_versepan',2],
    ['papyrus_sappho','scene_chelys','scene_amman',3],
    ['w_philadelphia_theatre','scene_amman','scene_chelys',2],
    ['papyrus_thomas','scene_splitlog','scene_oxmounds',3],
    ['w_oxyrhynchus_logia','scene_oxmounds','scene_splitlog',2],
    ['papyrus_odyssey','scene_distaff','scene_dyeport',2],
    ['w_tyre_purple','scene_dyeport','scene_distaff',3],
    ['papyrus_appian','scene_egadi','scene_cothon',3],
    ['w_carthage_cothon_quay','scene_cothon','scene_egadi',2],
    ['papyrus_galen','scene_specillum','scene_hallenstrasse',2],
    ['w_pergamon_galen','scene_hallenstrasse','scene_specillum',2],
    ['papyrus_dyskolos','scene_comedylamp','scene_bostra',2],
    ['w_bostra_theatre','scene_bostra','scene_comedylamp',1],
    ['papyrus_epictetus','scene_strigil','scene_ancyra',3],
    ['w_ankyra_baths','scene_ancyra','scene_strigil',2],
    ['papyrus_herodotus2','scene_baris','scene_traianus',2],
    ['lm_babylon_riverside','scene_traianus','scene_baris',2],
    ['papyrus_isis','scene_sistrum','scene_abaton',2],
    ['philae_hadrian','scene_abaton','scene_sistrum',1],
    ['papyrus_athpol','scene_klepsydra','scene_tholos',2],
    ['w_athens_agora','scene_tholos','scene_klepsydra',2],
    ['papyrus_measure','scene_skaphe','scene_syene',1],
    ['elephantine_q_syene_border','scene_syene','scene_skaphe',2],
    ['papyrus_plants','scene_cord','scene_niche',1],
    ['district_kellis_courts_record_district_record_kellis_shelf','scene_niche','scene_kellisrow',2],
    ['room_kellis_textile_record_district_record_kellis_shelf','scene_niche','scene_cord',2],
    ['lm_kel_loom','scene_kellisrow','scene_niche',2]
  ]) {
    assert.ok(g.hasScene(id));
    assert.equal(g.artKeyForDiscovery({id}), key);
    const rows = landmarks.filter(r => r.key === key);
    assert.equal(rows.length, 1);
    const row = rows[0];
    assert.equal(row.sources.length, refs);
    assert.equal(row.cityId, id.startsWith('papyrus_')?'alexandria':id==='w_oxyrhynchus_theatre'?'w_oxyrhynchus':id==='w_rome_portus'?'w_rome':id==='w_philadelphia_theatre'?'w_philadelphia':id==='palmyra_bel_court_court'?'palmyra':id==='w_oxyrhynchus_logia'?'w_oxyrhynchus':id==='lm_dura_church'?'dura':id==='w_hermopolis_tuna'?'w_hermopolis':id==='w_cyrene_zeus'?'w_cyrene':id==='w_ephesus_celsus'?'w_ephesus':id==='w_tyre_purple'?'w_tyre':id==='w_carthage_cothon_quay'?'w_carthage':id==='w_pergamon_galen'?'w_pergamon':id==='w_bostra_theatre'?'w_bostra':id==='w_ankyra_baths'?'w_ankyra':id==='lm_babylon_riverside'?'babylon':id==='philae_hadrian'?'philae':id==='elephantine_q_syene_border'?'elephantine':id.startsWith('w_athens_')?'w_athens':'kellis');
    const bytes = fs.readFileSync(path.join(__dirname, '../public', row.image));
    assert.ok(bytes.length < 160 * 1024 && bytes[0] === 255 && bytes[1] === 216);
    for (const lang of ['en','grc','cop','ja']) {
      document.documentElement.lang = lang;
      await g.preview({id,kind:id.startsWith('papyrus_')?'巻物を読む':'記録'});
      const [picture, footer] = slot.children;
      const image = picture.children[0];
      assert.equal(image.alt, row.alt);
      assert.equal(image.src, row.image);
      assert.equal(image.loading, 'lazy');
      assert.equal(image.decoding, 'async');
      assert.equal(/[ぁ-ん]/.test(row.title), lang === 'ja');
      const compare = footer.children.find(b => b.dataset.galleryKey === link);
      if (id==='w_rome_portus') {
        const satellite=footer.children.find(b=>b.dataset.galleryKey==='plate_w_rome_portus');
        assert.equal(satellite.textContent,lang==='ja'?'衛星画像を見る':'Satellite image');
      }
      if (id==='w_oxyrhynchus_theatre') {
        const plan=footer.children.find(b=>b.dataset.galleryKey==='plate_w_oxyrhynchus_theatre');
        assert.equal(plan.textContent,lang==='ja'?'実測図を見る':'Excavation plan');
      }
      if(id==="w_oxyrhynchus_logia"){
        const leaf=footer.children.find(b=>b.dataset.galleryKey===row.photoKey);
        assert.equal(leaf.textContent,lang==="ja"?"パピルスの写真を見る":"View papyrus");
      }
      assert.equal(compare.style.minHeight,'44px');
      assert.equal(compare.style.whiteSpace,'normal');
      await g.open(key);
      assert.equal(byId('landmarkSources').children.length,refs);
      assert.equal(byId('landmarkGalleryTitle').textContent,row.title);
      const links=byId('landmarkGalleryInterpretation').children;
      const buttons=links[links.length-1].children;
      assert.ok(buttons.some(b=>b.dataset.galleryKey===link));
      if(row.photoKey) assert.ok(buttons.some(b=>b.dataset.galleryKey===row.photoKey));
      for(const b of buttons){
        assert.equal(b.style.maxWidth,'100%');
        assert.equal(b.style.whiteSpace,'normal');
      }
      assert.equal(byId('landmarkImageViewport').children[0].src,row.image);
    }
    if (id==='w_philadelphia_theatre') {
      slot.children[0].children[0].error();
      assert.equal(slot.children.length,0);
    } else if (id==='w_carthage_cothon_quay') {
      assert.ok(!g.hasScene('w_carthage_cothon_island')); // Keep the site photograph.
      slot.children[0].children[0].error();
      assert.equal(slot.children.length,0);
    } else if (!id.startsWith('papyrus_')) {
      const [picture, footer] = slot.children;
      const fallback = id==='w_oxyrhynchus_logia'?'plate_w_oxyrhynchus_logia':
        id==='w_hermopolis_tuna'?'plate_w_tuna_el_gebel_sanctuary':
        id==='w_rome_portus'?'plate_w_rome_portus':
        id==='w_oxyrhynchus_theatre'?'plate_w_oxyrhynchus_theatre':
        id.startsWith('w_athens_')?'plate_'+id:'study-'+id;
      assert.equal(footer.children.filter(b => b.dataset.galleryKey === fallback).length,1);
      picture.children[0].error();
      assert.equal(picture.dataset.galleryKey, fallback);
      assert.equal(picture.children[0].src, landmarks.find(r=>r.key===fallback).image);
    }
  }
  assert.equal(g.artKeyForDiscovery({id:'berenike_india'}), 'study-berenike_india');
  assert.equal(g.artKeyForDiscovery({id:'papyrus_theocritus15'}), 'scene_adonia');
  assert.equal(g.artKeyForDiscovery({id:'papyrus_periplus'}),'scene_pepper');
  const lib=moduleText('library-expansion');
  const data=lib.split('const LIBRARY_SCROLL_DATA = ')[1].split(';\n')[0];
  const section=lib.slice(lib.indexOf('const D = LIBRARY_SCROLL_DATA'),lib.indexOf('  function ',lib.indexOf('  function show(id, rack')+3));
  let knowledge=0, saves=0, pending;
  const state={readingHistory:[]};
  const readRoll=vm.runInNewContext('const LIBRARY_SCROLL_DATA = '+data+';\n'+section+
    '\nbaseOpen=openDiscoveryCard; show', {
      state, document, escapeHTML:s=>s, landmarkGallery:g, getCurrentZone:()=>({title:'天文の棚'}),
      FIELD_RULES:{addKnowledge:n=>knowledge+=n}, saveState:()=>saves++,
      openDiscoveryCard:d=>{state.readingHistory.push('discovery:'+d.id);pending=g.preview(d);},
      renderDiscoveryReconstruction:()=>{throw Error('unexpected fallback');}
    });
  for(const [roll,shelf,key] of [
    ['pinakes','grammar','scene_sillybos'],
    ['pindar','lyric','scene_reins'],
    ['thoth','egypt','scene_votivebird'],
    ['john','christian','scene_ropebed'],
    ['pneumatica','mathematics','scene_coinflow'],
    ['elements','mathematics','scene_circinus'],
    ['iliad','epic','scene_sidonfold'],
    ['frogs','drama','scene_versepan'],
    ['sappho','lyric','scene_chelys'],
    ['thomas','christian','scene_splitlog'],
    ['odyssey','epic','scene_distaff'],
    ['appian','history','scene_egadi'],
    ['galen','medicine','scene_specillum'],
    ['dyskolos','drama','scene_comedylamp'],
    ['epictetus','philosophy','scene_strigil'],
    ['herodotus2','history','scene_baris'],
    ['isis','egypt','scene_sistrum'],
    ['athpol','philosophy','scene_klepsydra'],
    ['measure','astronomy','scene_skaphe'],
    ['plants','medicine','scene_cord']
  ]) for(let i=0;i<2;i++){
    assert.ok(readRoll(roll,shelf));
    await pending;
    assert.ok(byId('discoveryDiagram').innerHTML.includes('papyrusCol'));
    assert.equal(slot.children[0].children[0].src,landmarks.find(r=>r.key===key).image);
  }
  assert.equal(knowledge,20);
  assert.equal(saves,20);
  console.log('Iliad, Parthenon, Frogs, Oxyrhynchus theatre, Euclid, Portus, Sappho, Philadelphia, Hero, Palmyra, Thomas, Oxyrhynchus, John, Dura, Thoth, Hermopolis, Pindar, Cyrene, Pinakes, Ephesus, Odyssey, Tyre, Appian, Carthage, Pergamon, Galen, Bostra, drama, Ancyra, Babylon, history, Philae, Athens, Syene, Kellis, Egypt, philosophy, astronomy and medicine shelves, sources, comparison, lazy loading and fallback OK');
}
test().catch(error => { console.error(error); process.exitCode = 1; });
