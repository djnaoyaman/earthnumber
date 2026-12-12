import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {surfaceGravity as g,jump,plot} from '../mars-jump.mjs';
const file=(p)=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const html=file('mars-jump.html'), list=file('exhibits.html'), home=file('index.html');
const close=(x,y)=>assert.ok(Math.abs(x-y)<1e-10,`${x} vs ${y}`);
test('NASA mean gravities, model endpoints, same start and equal takeoff/return level',()=>{
 assert.deepEqual(g,{earth:9.82,mars:3.73});
 assert.throws(()=>jump(3,0),RangeError);assert.throws(()=>jump(-1,9.82),RangeError);
 for(const speed of [1,2,3,4]){
  const earth=jump(speed,g.earth), mars=jump(speed,g.mars);
  close(mars.height/earth.height,g.earth/g.mars);
  close(mars.duration/earth.duration,g.earth/g.mars);
  for(const [key,r] of Object.entries({earth,mars})){
   const gg=g[key], t=r.apexTime;
   close(speed-gg*t,0);
   close(speed*t-gg*t*t/2,r.height);
   close(speed*r.duration-gg*r.duration**2/2,0);
   close(jump(speed*2,gg).height/r.height,4);
   assert.ok(Number(plot(r).y)>35);
  }
 }
 assert.equal((jump(3,g.earth).height*100).toFixed(1),'45.8');
 assert.equal((jump(3,g.mars).height*100).toFixed(1),'120.6');
 assert.equal(jump(3,g.earth).duration.toFixed(2),'0.61');
 assert.equal(jump(3,g.mars).duration.toFixed(2),'1.61');
});
test('no-JS diagram/report matches runtime defaults; single keyboard range and live results',()=>{
 for(const [key,gg] of Object.entries(g)){
  const r=jump(3,gg),p=plot(r);
  assert.ok(html.includes(`data-path="${key}" class="mj-trace" d="${p.path}"`));
  assert.ok(html.includes(`<span data-height>${(r.height*100).toFixed(1)}</span>`));
 }
 assert.match(html,/<fieldset class="mj-controls" hidden>/);
 assert.match(html,/min="1" max="4" step="0.1" value="3"/);
 assert.match(html,/<noscript>[\s\S]*秒速3\.0 m/);
 assert.match(html,/空気抵抗は入れません/);
 assert.match(html,/横軸は時間、縦軸は高さ/);
});
test('search record and static/structured counts match; reciprocal URLs; share source 1200×630',()=>{
 const d=JSON.parse(file('catalog-data.js').trim().replace(/^const EARTH_CATALOG = /,'').replace(/;$/,''));
 const size=d.exhibits.length, basic=d.exhibits.filter(x=>x.level==='basic').length, space=d.exhibits.filter(x=>x.level==='basic'&&x.genre==='space').length;
 const entry=d.exhibits.find(x=>x.id==='mars-jump');
 assert.equal(entry.number,163); assert.equal(entry.level,'basic');assert.equal(entry.genre,'space');
 assert.equal(new Set(d.exhibits.map(x=>x.id)).size,size);
 assert.equal((list.match(/class="catalog-row"/g)||[]).length,size);
 const schema=JSON.parse(list.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]).mainEntity;
 assert.equal(schema.numberOfItems,size);assert.equal(schema.itemListElement.length,size);
 assert.match(list,new RegExp('宇宙・天体<span>'+space+'展示'));
 assert.match(list,new RegExp('基本'+basic+' ／ 発展'+(size-basic)));assert.match(home,new RegExp('全'+size+'展示を見る'));
 assert.match(file('sitemap.xml'),/<loc>https:\/\/djnaoyaman.github.io\/earthnumber\/mars-jump.html<\/loc>/);
 assert.match(html,/href="mars-polar-ice.html"/);assert.match(file('mars-polar-ice.html'),/href="mars-jump.html"/);
 const img=fs.readFileSync(new URL('../assets/mars-jump-163-share.png',import.meta.url));
 assert.equal(img.readUInt32BE(16),1200);assert.equal(img.readUInt32BE(20),630);
});
