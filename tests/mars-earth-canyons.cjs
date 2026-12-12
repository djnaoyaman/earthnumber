const a=require('node:assert/strict');
const fs=require('node:fs');
const get=p=>fs.readFileSync(p,'utf8'), name='mars-earth-canyons';
const html=get(name+'.html'), list=get('exhibits.html'), home=get('index.html');
const cat=JSON.parse(get('catalog-data.js').trim().replace(/^const EARTH_CATALOG = /,'').replace(/;$/,''));
const panels=[...html.matchAll(/<section class="cv-mode" data-mode="(\w+)".*?<\/section>/gs)];
a.deepEqual(panels.map(x=>x[1]),['length','width','depth']);
for(const [[,term,],max,expected] of [[panels[0],4000,[3870,446]],[panels[1],600,[600,28.8]],[panels[2],10,[9.3,1.6]]]){
 const content=panels.find(x=>x[1]===term)[0];
 const m=[...content.matchAll(/data-value="([\d.]+)" style="--span:([\d.]+)%"/g)];
 a.deepEqual(m.map(x=>+x[1]),expected); for(const q of m)a.ok(Math.abs(+q[2]-100*+q[1]/max)<1e-6);
}
a.match(panels[2][0],/平均[\s\S]+何倍深い」とは言いません/);
a.match(panels[0][0],/約8.7倍/); a.equal((3870/446).toFixed(1),'8.7');
a.match(html,/<fieldset class="cv-switch" hidden>/);
a.doesNotMatch(html,/data-mode="(?:length|width|depth)" hidden/);
a.equal(cat.exhibits.length,161);a.equal(new Set(cat.exhibits.map(r=>r.id)).size,161);
a.equal(cat.exhibits.filter(r=>r.level==='basic').length,66);
a.equal(cat.exhibits.filter(r=>r.level==='advanced').length,95);
a.equal((list.match(/class="catalog-row"/g)||[]).length,161);a.match(list,/"numberOfItems":161/);
a.match(list,/<h3>地形・地球内部<span>15展示/);a.match(get('sitemap.xml'),/mars-earth-canyons\.html/);
a.match(get('olympus-mons-height.html'),/href="mars-earth-canyons\.html"/);a.match(html,/href="olympus-mons-height\.html"/);
a.match(home,/全161展示を見る/);a.match(home,/catalog-data.js\?v=mars-earth-canyons161/);
a.match(html,/valles-marineris-the-grand-canyon-of-mars/);a.match(html,/nps\.gov\/grca\/learn\/management\/statistics/);
const b=fs.readFileSync('assets/'+name+'-161-share.png');a.equal(b.readUInt32BE(16),1200);a.equal(b.readUInt32BE(20),630);
console.log('PASS: matching linear scales; three no-JS modes; caveat; 161 unique records and source links; 1200×630 share image');
