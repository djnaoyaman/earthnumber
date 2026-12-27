const fs=require('node:fs'),assert=require('node:assert/strict'),cp=require('node:child_process');
// Last published scientific baseline before the SEO/OGP release. Scientific
// revisions require their model checks and an explicit update to this baseline.
const baseline='bcd6ae3fb674ab9a4bf5e80b076fa1baff9e808a';
const previous=file=>cp.execFileSync('git',['show',baseline+':'+file],{encoding:'utf8'});
const css=fs.readFileSync('experience.css','utf8');
for(const p of ['index.html','discoveries.html','exhibits.html','author.html']){
 const html=fs.readFileSync(p,'utf8');assert(!html.includes('earth-experience.js'));assert(!/\bclass=["'][^"']*\bearth-entry\b/.test(html));
 const sheets=[...html.matchAll(/<link\b[^>]*>/g)].filter(([tag])=>/\brel=["']stylesheet["']/.test(tag))
  .map(([tag])=>new URL(tag.match(/\bhref=["']([^"']+)["']/)[1],'https://example.test/earthnumber/').pathname.split('/').pop());
 // The catalog has its own layout stylesheet; both layouts reserve a gutter.
 const stableSheet=p==='exhibits.html'?'exhibit-index.css':'experience.css';
 assert(sheets.includes(stableSheet),p+' loads its stable layout with any cache version');
 assert(/scrollbar-gutter\s*:\s*stable\b/.test(fs.readFileSync(stableSheet,'utf8')),p+' reserves scrollbar space');
}
assert(!fs.existsSync('earth-experience.js'),'withdrawn liquid runtime is removed');
assert(!/earth-liquid|liquid-experience|liquid-motion|pointer|canvas|box-shadow/.test(css),'no liquid overlay, controls or decorative paint');
assert(!/padding-block|main>section|learning-badge/.test(css),'no withdrawn layout/typography overrides');
assert(css.includes('.hero-title,.hero-number,.exhibit.was-seen h2,.exhibit.was-seen .value,.exhibit.was-seen .power-number{animation:none!important;transform:none!important;opacity:1!important}'));
assert(css.includes('.water.in-view #waterSphere{animation:none!important;transform:none!important}'));
assert(css.includes('html{scrollbar-gutter:stable}'));
for(const p of ['style.css','catalog.css','reading.css','motion.js','extra.js','reading.js','visual-review.js','discoveries-review.js'])
 assert.equal(fs.readFileSync(p,'utf8'),previous(p),p+' retains the published scientific/visual baseline');
const parseCatalog=text=>JSON.parse(text.slice(text.indexOf('=')+1).trim().replace(/;$/,''));
const oldCatalog=parseCatalog(previous('catalog-data.js'));
const newCatalog=parseCatalog(fs.readFileSync('catalog-data.js','utf8'));
assert.deepEqual(newCatalog.levels,oldCatalog.levels,'established reading levels remain intact');
assert.deepEqual(newCatalog.genres,oldCatalog.genres,'established fields remain intact');
const identities=exhibits=>exhibits.map(e=>[e.id,e.number,e.href]);
assert.deepEqual(identities(newCatalog.exhibits.slice(0,oldCatalog.exhibits.length)),identities(oldCatalog.exhibits),'published exhibit numbers, IDs and experiment URLs stay stable when entry pages are added');
assert.equal(new Set(newCatalog.exhibits.map(e=>e.id)).size,newCatalog.exhibits.length);
assert.deepEqual(newCatalog.exhibits.map(e=>e.number),Array.from({length:newCatalog.exhibits.length},(_,i)=>i+1));
// Focus/filter behavior is covered by menu-ux; paging and projection behavior by
// classroom-index. Their outcomes are checked without freezing catalog.js text.
require('./motion-comparison.cjs');
require('./rain-volume.cjs');
require('./ocean-pressure.cjs');
require('./orbit-distance.cjs');
require('./water-clarity.cjs');
require('./dna-plastic.cjs');
for(const p of ['index.html','discoveries.html']){
 const old=previous(p),now=fs.readFileSync(p,'utf8');
 const sections=s=>[...s.matchAll(/<section\b[^>]*class="[^"]*exhibit[^"]*"[\s\S]*?<\/section>/g)].map(x=>x[0]);
 const actual=sections(now),expected=sections(old);
 assert.equal(actual.length,p==='index.html'?31:3);
 assert.equal(expected.length,actual.length);
 if(p==='index.html'){
  // Edition 216 explicitly revised only 015 and 019, retaining the original experiments.
  const edition216='21cfedcee197f9c9d57b9a3af0f1b2e0f4bdcd18';
  const published=sections(cp.execFileSync('git',['show',edition216+':index.html'],{encoding:'utf8'}));
  assert.equal(published.length,31);
  const sectionId=block=>block.match(/^<section\b[^>]*\sid="([^"]+)"/)?.[1];
  for(const [number,id] of [[15,'dna'],[19,'plastic']]){
   const i=number-1;
   for(const list of [expected,published,actual]){
    assert.equal(sectionId(list[i]),id,'exhibit '+number+' retains its ID and position');
    assert.equal(list.filter(block=>sectionId(block)===id).length,1,id+' appears once');
   }
   expected[i]=published[i];
  }
 }
 assert.deepEqual(actual,expected,p+' published scientific exhibit blocks unchanged');
}
console.log('PASS liquid removal, four-page loaders, stable catalog identities, published science/models, stable text and gutter');
