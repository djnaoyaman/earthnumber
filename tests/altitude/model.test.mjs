import assert from 'node:assert/strict';
import {measure,outline,frame,formats} from '../../pressure-model.mjs';
for(const [z,h,p,pc,shown] of [[0,0,101.325,100,'101.3'],[5000,4996,54.048,53,'54.0'],[10000,9984,26.499,26,'26.5']]){
 const m=measure(z);assert.equal(Math.round(m.geopotentialM),h);assert.ok(Math.abs(m.kPa-p)<.002);
 assert.equal(Math.round(m.seaPct),pc);assert.equal(formats(m).kPa,shown);
}
let prev=measure(0);
assert.equal(prev.x,frame.right);assert.equal(prev.y,frame.bottom);
for(let z=1;z<=10000;z++){const m=measure(z);assert.ok(m.x<prev.x&&m.y<prev.y&&m.kPa<prev.kPa);assert.ok(m.x>frame.left&&m.y>=frame.top);prev=m;}
assert.equal(prev.y,frame.top);assert.equal((outline().match(/ L/g)||[]).length,102);
assert.ok(Math.abs(measure(5000).kPa-54.0199)>.025);
for(const z of [null,'5000',NaN,-1,10001,Infinity])assert.throws(()=>measure(z),RangeError);
console.log('PASS Table I geometric row anchors, pressure model and 10,000 synchronized geometries');
