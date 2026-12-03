'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const pressure=require('../ocean-exhibit.js');
for(let d=0; d<=11000; d+=10) {
 const p=pressure(d);
 assert.equal(p.m,d);
 assert.equal(p.gauge,1025*9.80665*d/101325);
 assert.equal(p.absolute,1+p.gauge);
 assert(Number.isFinite(p.y)&&Number.isFinite(p.arrow));
}
assert.equal(pressure(0).absolute.toFixed(1),'1.0');
assert.equal(pressure(100).absolute.toFixed(1),'10.9');
assert.equal(pressure(11000).absolute.toFixed(1),'1092.2');
assert.equal(pressure(-10).m,0);
assert.equal(pressure(20000).m,11000);
const h=fs.readFileSync('discoveries.html','utf8');
assert.match(h,/https:\/\/oceanservice\.noaa\.gov\/facts\/pressure\.html/);
assert.match(h,/id="pressureResult">10\.9</);
console.log('PASS ocean surface, 100 m, 11,000 m and 1,101 independent model depths');
