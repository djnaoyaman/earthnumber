const fs=require('node:fs'),assert=require('node:assert/strict'),cp=require('node:child_process');
const css=fs.readFileSync('experience.css','utf8');
for(const p of ['index.html','discoveries.html','exhibits.html','author.html']){
 const html=fs.readFileSync(p,'utf8');assert(!html.includes('earth-experience.js'));assert(!html.includes('class="earth-entry"'));assert(html.includes('experience.css?v=restore1'));
}
assert(!fs.existsSync('earth-experience.js'),'withdrawn liquid runtime is removed');
assert(!/earth-liquid|liquid-experience|liquid-motion|pointer|canvas|box-shadow/.test(css),'no liquid overlay, controls or decorative paint');
assert(!/padding-block|main>section|learning-badge/.test(css),'no withdrawn layout/typography overrides');
assert(css.includes('.hero-title,.hero-number,.exhibit.was-seen h2,.exhibit.was-seen .value,.exhibit.was-seen .power-number{animation:none!important;transform:none!important;opacity:1!important}'));
assert(css.includes('.water.in-view #waterSphere{animation:none!important;transform:none!important}'));
assert(css.includes('html{scrollbar-gutter:stable}'));
for(const p of ['style.css','catalog.css','reading.css','motion.js','extra.js','reading.js'])assert.equal(fs.readFileSync(p,'utf8'),cp.execFileSync('git',['show','5ceb30b:'+p],{encoding:'utf8'}),p+' retains pre-liquid scientific/visual baseline');
const parseCatalog=text=>JSON.parse(text.slice(text.indexOf('=')+1).trim().replace(/;$/,''));
const oldCatalog=parseCatalog(cp.execFileSync('git',['show','5ceb30b:catalog-data.js'],{encoding:'utf8'}));
const newCatalog=parseCatalog(fs.readFileSync('catalog-data.js','utf8'));
assert.deepEqual({...newCatalog,exhibits:newCatalog.exhibits.slice(0,34)},oldCatalog,'the original 34 catalog rows and levels remain exact');
assert.deepEqual(newCatalog.exhibits.slice(34).map(e=>[e.id,e.number,e.href]),[['altitude-pressure',35,'altitude-pressure.html#altitude-pressure']]);
const oldCatalogJS=cp.execFileSync('git',['show','5ceb30b:catalog.js'],{encoding:'utf8'});
assert.equal(fs.readFileSync('catalog.js','utf8'),oldCatalogJS.replace("count+' / 34 展示'","count+' / '+rows.length+' 展示'"),'catalog behavior only replaces a hard-coded denominator');
const originalReview=cp.execFileSync('git',['show','5ceb30b:visual-review.js'],{encoding:'utf8'});
const withoutMovedOrbit=s=>s.replace(/\/\/ Preserve the inner\/outer order of every planet[^\n]*\nupdateDistance=function\(\)[^\n]*\n/,'');
assert.equal(fs.readFileSync('visual-review.js','utf8'),withoutMovedOrbit(originalReview)
 .replace(/^const waterDescriptions=[^\n]*\n/m,'')
 .replace(/^\/\/ A distance marker[^\n]*\n(?:[^\n]*\n){3}/m,'')
 .replace(/^const speedLabels=[^\n]*\n/m,''),'unrelated visual review logic remains at baseline');
const originalDiscoveries=cp.execFileSync('git',['show','5ceb30b:discoveries-review.js'],{encoding:'utf8'});
const withoutReplacedRain = text => text
 .replace(/const rain=q\('#rainScene'\);[^\n]*(?=\nconst arrows=)/,'')
 .replace(/const mm=\+inputs\.rain\.value;[^\n]*?(?=const depth=)/,'')
 .replace(/rain\.classList\.toggle\('paused',!playing\.rain\);/,'')
 .replace(/\/\/ A moon ruler,[^\n]*\nconst moon=q\('#moon-recession \.new-scene'\);[^\n]*\n/,'');
assert.equal(fs.readFileSync('discoveries-review.js','utf8'),withoutReplacedRain(originalDiscoveries),'Unrelated pressure enhancements remain unchanged');
const revisedExhibits=new Set(['motion','distance','water','rain-volume','moon-recession','ocean-pressure']);
require('./motion-comparison.cjs');
require('./rain-volume.cjs');
require('./ocean-pressure.cjs');
const unchanged=sections=>sections.filter(section=>!revisedExhibits.has(section.match(/ id="([^"]+)"/)?.[1]));
require('./orbit-distance.cjs');
require('./water-clarity.cjs');
for(const p of ['index.html','discoveries.html']){
 const old=cp.execFileSync('git',['show','5ceb30b:'+p],{encoding:'utf8'}),now=fs.readFileSync(p,'utf8');
 const sections=s=>[...s.matchAll(/<section\b[^>]*class="[^"]*exhibit[^"]*"[\s\S]*?<\/section>/g)].map(x=>x[0]);
 assert.equal(sections(now).length,p==='index.html'?31:3);
 assert.deepEqual(unchanged(sections(now)),unchanged(sections(old)),p+' unrelated exhibit blocks unchanged');
}
console.log('PASS liquid removal, four-page loader removal, baseline visuals/models/exhibit blocks, independent stable text and gutter');
