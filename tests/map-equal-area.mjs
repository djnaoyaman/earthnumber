import assert from 'node:assert/strict';
import fs from 'node:fs';
import {region} from '../map-equal-area.mjs';
const approx=(a,b)=>assert.ok(Math.abs(a-b)<0.000001,[a,b]);
for (const [lat,w] of [[0,1],[35,1.490808],[55,3.047937]]) {
 const x=region(lat), b=region(0);
 approx(x.mercRatio,w); approx(x.equalRatio,1);
 approx(Math.sin(x.north)-Math.sin(x.south),Math.sin(b.north)-Math.sin(b.south));
 assert.ok(x.north>x.south);
}
assert.throws(()=>region(90),RangeError);
const html=fs.readFileSync(new URL('../map-equal-area.html',import.meta.url),'utf8');
assert.match(html,/data-area-merc>3\.05/); assert.match(html,/data-area-equal>1\.00/);
assert.match(html,/data-area-controls hidden/); assert.match(html,/北緯35°<\/th><td>1\.49倍/);
const cat=JSON.parse(fs.readFileSync(new URL('../catalog-data.js',import.meta.url),'utf8').split('=',2)[1].trim().replace(/;$/,''));
assert.equal(cat.exhibits.length,147);
assert.equal(cat.exhibits.at(-1).href,'map-equal-area.html');
assert.equal(cat.exhibits.filter(x=>x.level==='basic').length,55);
const list=fs.readFileSync(new URL('../exhibits.html',import.meta.url),'utf8');
assert.equal((list.match(/class="catalog-row"/g)||[]).length,147);
assert.match(list,/147 \/ 147 展示/);
assert.match(list,/href="map-equal-area\.html"><span class="catalog-no">147/);
const sizes=[...html.matchAll(/height="([\d.]+)" rx="1"[^>]+data-area-(?:merc|equal)-rect/g)].map(x=>Number(x[1]));
assert.equal(sizes.length,2); assert.ok(Math.abs(sizes[0]-region(55).mercHeight)<0.0001);assert.ok(Math.abs(sizes[1]-region(55).equalHeight)<0.0001);
assert.match(fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),/catalog-data\.js\?v=equalarea147/);
console.log('PASS #147 equal spherical area, six ratios, no-JS geometry, counts and shared catalog');
