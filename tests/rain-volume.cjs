'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const model = require('../rain-exhibit.js');
for (const area of [1,25,100,10000,1000000]) for (let mm=0; mm<=100; mm++) {
 const m=model(area,mm);
 assert.equal(m.liters,area*mm);
 assert.equal(m.tiles*m.perTile,area);
 assert.equal(m.perBottle*m.full+Math.round(m.partial*m.perBottle),m.liters);
 assert(m.full+Number(!!m.partial)<=100);
}
assert.equal(model(100,-1).liters,0);
assert.equal(model(1000000,101).liters,100000000);
assert.throws(()=>model(0,2),RangeError);
const page = fs.readFileSync('discoveries.html','utf8');
const rain = page.match(/<section\b[^>]*\bid="rain-volume"[\s\S]*?<\/section>/)[0];
assert.match(rain,/<span[^>]*id="rainResult"[^>]*>100<\/span>/);
assert.match(rain,/https:\/\/www\.jma\.go\.jp\/jma\/kids\/kids\/faq\/a1_20\.html/);
const input=rain.match(/<input\b[^>]*id="rainMm"[^>]*>/)[0];
assert.match(input,/min="0"/);
assert.match(input,/max="100"/);
assert.equal((page.match(/src="interaction-events\.js[^"]*"/g)||[]).length,1);
console.log('PASS Rain: 505 geometry and volume states, static 100 L fallback, JMA source, first-operation hook');
