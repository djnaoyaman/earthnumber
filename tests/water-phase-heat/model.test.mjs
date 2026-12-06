import test from 'node:test';
import assert from 'node:assert/strict';
import {massFor,ENERGY_CHOICES,HEAT_PER_KG,VIEW_MAX_KG} from '../../water-phase-heat.mjs';
const expected={334:['1.00','1.00','0.15'],1000:['2.99','2.98','0.44'],2256.4:['6.76','6.73','1.00']};
for(const q of ENERGY_CHOICES)test('energy '+q+' kJ',()=>{
 const m=massFor(q);
 assert.deepEqual(Object.values(m).map(x=>x.toFixed(2)),expected[q]);
 for(const k of Object.keys(m)){assert.ok(Math.abs(m[k]*HEAT_PER_KG[k]-q)<1e-10);assert.ok(m[k]>0&&m[k]<=VIEW_MAX_KG);}
});
for(const q of [0,-1000,1001,'1000',NaN,Infinity])test('reject '+q,()=>assert.throws(()=>massFor(q),RangeError));
test('mass ratio independent of energy',()=>{
 for(const q of ENERGY_CHOICES){const {melt,steam}=massFor(q);assert.equal((melt/steam).toFixed(1),'6.8');}
});
