'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const content=fs.readFileSync('index.html','utf8');
const model=require('../motion-exhibit-model.js');
const match=content.match(/<section[^>]* id="motion"[^>]*>[\s\S]*?<\/section>/);
assert.ok(match);
const exhibit=match[0];
assert.match(exhibit,/max="40" step="0.1" value="4"/);
assert.match(exhibit,/nssdc.gsfc.nasa.gov\/planetary\/factsheet\/earthfact.html/);
assert.match(exhibit,/doi.org\/10.3847\/1538-4357\/aaf648/);
const sourceSpeed=2*Math.PI*6378.137/(23.9345*3600);
assert.equal(sourceSpeed.toFixed(4),'0.4651');
assert.equal(model.speeds.orbit,29.78);
assert.equal(model.speeds.galaxy,230);
assert.deepEqual(Object.keys(model.speeds).map(k=>model.readout(k,4).label),['約 1.86','約 119','約 920']);
assert.deepEqual(Object.keys(model.speeds).map(k=>model.readout(k,40).label),['約 18.6','約 1,191','約 9,200']);
for(const [kind,speed] of Object.entries(model.speeds)){
  const row=exhibit.match(new RegExp('data-motion-kind="'+kind+'" style="--mc-progress:([^%]+)%">[\\s\\S]*?<output[^>]+><span>([^<]+)'));
  const initial=model.readout(kind,4);
  assert.ok(Math.abs(Number(row[1])-initial.percent)<.00001);
  assert.equal(row[2],initial.label);
  for(let i=0;i<=400;i++){
    const t=i/10,{distance,percent}=model.readout(kind,t);
    assert.equal(distance,speed*t);
    assert.equal(percent,Math.min(distance/1000,1)*100);
  }
}
console.log('PASS 1,203 model cases, canonical 4-second static capture, and primary sources for all three reference frames');
