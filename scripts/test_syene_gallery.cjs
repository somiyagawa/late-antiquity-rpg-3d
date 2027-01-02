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
  const slot = byId('discoveryReconstruction');
  for (const [id, key, link, refs] of [
    ['papyrus_measure','scene_skaphe','scene_syene',1],
    ['elephantine_q_syene_border','scene_syene','scene_skaphe',2]
  ]) {
    assert.ok(g.hasScene(id));
    assert.equal(g.artKeyForDiscovery({id}), key);
    const rows = landmarks.filter(r => r.key === key);
    assert.equal(rows.length, 1);
    const row = rows[0];
    assert.equal(row.sources.length, refs);
    assert.equal(row.cityId, refs===1?'alexandria':'elephantine');
    const bytes = fs.readFileSync(path.join(__dirname, '../public', row.image));
    assert.ok(bytes.length < 160 * 1024 && bytes[0] === 255 && bytes[1] === 216);
    for (const lang of ['en','grc','cop','ja']) {
      document.documentElement.lang = lang;
      await g.preview({id,kind:refs===1?'巻物を読む':'記録'});
      const [picture, footer] = slot.children;
      const image = picture.children[0];
      assert.equal(image.alt, row.alt);
      assert.equal(image.src, row.image);
      assert.equal(image.loading, 'lazy');
      assert.equal(image.decoding, 'async');
      assert.equal(/[ぁ-ん]/.test(row.title), lang === 'ja');
      const compare = footer.children.find(b => b.dataset.galleryKey === link);
      assert.equal(compare.style.minHeight,'44px');
      assert.equal(compare.style.whiteSpace,'normal');
      await g.open(key);
      assert.equal(byId('landmarkSources').children.length,refs);
      assert.equal(byId('landmarkGalleryTitle').textContent,row.title);
      const links=byId('landmarkGalleryInterpretation').children;
      assert.equal(links[links.length-1].children[0].dataset.galleryKey,link);
      assert.equal(byId('landmarkImageViewport').children[0].src,row.image);
    }
  }
  const [picture, footer] = slot.children;
  assert.ok(footer.children.some(b => b.dataset.galleryKey === 'study-elephantine_q_syene_border'));
  picture.children[0].error();
  assert.equal(picture.dataset.galleryKey, 'study-elephantine_q_syene_border');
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
  for(let i=0;i<2;i++){
    assert.ok(readRoll('measure','astronomy'));
    await pending;
    assert.ok(byId('discoveryDiagram').innerHTML.includes('papyrusCol'));
    assert.equal(slot.children[0].children[0].src,landmarks.find(r=>r.key==='scene_skaphe').image);
  }
  assert.equal(knowledge,1);
  assert.equal(saves,1);
  console.log('Syene, astronomy shelf, sources, comparison, lazy loading and fallback OK');
}
test().catch(error => { console.error(error); process.exitCode = 1; });
