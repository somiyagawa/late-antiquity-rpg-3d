// Run with node scripts/test_berenike_gallery.cjs. No browser or game save needed.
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
      classList: {add(){}, remove(){}},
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
    {window:{}, document, FIELD_PAINTINGS:new Map(), CITY_LANDSCAPE:{},
      BATTLE_SCENERY:{}, LANDSCAPE_CAPTIONS:{}, regionalImageSource:()=>''});
  const {landmarks} = await g.loadCatalogue();
  assert.equal(images, 0);
  const slot = byId('discoveryReconstruction');
  for (const [id, key, link, refs] of [
    ['papyrus_periplus','scene_pepper','scene_gatewell',2],
    ['berenike_port','scene_gatewell','scene_pepper',1]
  ]) {
    assert.ok(g.hasScene(id));
    assert.equal(g.artKeyForDiscovery({id}), key);
    const rows = landmarks.filter(r => r.key === key);
    assert.equal(rows.length, 1);
    const row = rows[0];
    assert.equal(row.sources.length, refs);
    assert.equal(row.cityId, 'berenike');
    const bytes = fs.readFileSync(path.join(__dirname, '../public', row.image));
    assert.ok(bytes.length < 160 * 1024 && bytes[0] === 255 && bytes[1] === 216);
    for (const lang of ['en','ja']) {
      document.documentElement.lang = lang;
      await g.preview({id});
      const [picture, footer] = slot.children;
      const image = picture.children[0];
      assert.equal(image.alt, row.alt);
      assert.equal(image.src, row.image);
      assert.equal(image.loading, 'lazy');
      assert.equal(image.decoding, 'async');
      assert.equal(/[ぁ-ん]/.test(row.title), lang === 'ja');
      assert.ok(footer.children.some(b => b.dataset.galleryKey === link));
    }
  }
  const [picture, footer] = slot.children;
  assert.ok(footer.children.some(b => b.dataset.galleryKey === 'study-berenike_port'));
  picture.children[0].error();
  assert.equal(picture.dataset.galleryKey, 'study-berenike_port');
  assert.equal(g.artKeyForDiscovery({id:'berenike_india'}), 'study-berenike_india');
  assert.equal(g.artKeyForDiscovery({id:'papyrus_theocritus15'}), 'scene_adonia');
  console.log('Berenike gallery, sources, comparison, lazy loading and fallback OK');
}
test().catch(error => { console.error(error); process.exitCode = 1; });
