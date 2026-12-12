import assert from 'node:assert/strict';
import { distance, angularDiameter } from '../mars-sun-size.mjs';
assert.deepEqual(Object.values(distance).map(x=>angularDiameter(x).toFixed(3)),['0.533','0.386','0.350','0.320']);
assert.deepEqual(['near','reference','far'].map(x=>Math.round(angularDiameter(distance[x])/angularDiameter(distance.earth)*100)), [72,66,60]);
assert.ok(angularDiameter(distance.near)>angularDiameter(distance.reference) && angularDiameter(distance.reference)>angularDiameter(distance.far));
