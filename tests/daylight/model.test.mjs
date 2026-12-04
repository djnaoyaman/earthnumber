import assert from 'node:assert/strict';
import {SEASONS,sunlight,duration,latitudeLabel,clock} from '../../daylight-model.mjs';
let tests=0;
for(let i=-900;i<=900;i++)for(const k of Object.keys(SEASONS)){
 const lat=i*89/900, d=sunlight(lat,k);
 assert(d.start>=0 && d.end<=1440 && d.end>=d.start);
 assert(Math.abs((d.end-d.start)-d.min)<1e-10);
 assert(Math.abs(d.end+d.start-1440)<1e-10);
 assert(Math.abs(d.min-sunlight(-lat,SEASONS[k].opposite).min)<1e-7);
 tests++;
}
assert.deepEqual(duration(sunlight(35.68,'june').min),{hours:14,minutes:35});
assert.deepEqual(duration(sunlight(35.68,'dec').min),{hours:9,minutes:44});
assert.equal(clock(sunlight(35.68,'june').start),'04:43');
assert.equal(clock(sunlight(35.68,'june').end),'19:17');
assert.equal(clock(sunlight(35.68,'dec').start),'07:08');
assert.equal(clock(sunlight(35.68,'dec').end),'16:52');
assert.equal(sunlight(70,'june').status,'always');
assert.equal(sunlight(70,'dec').status,'never');
assert.equal(sunlight(-70,'june').status,'never');
assert.equal(sunlight(-70,'dec').status,'always');
assert.equal(latitudeLabel(-35.68),'南緯 35.68°');
assert.throws(()=>sunlight(90,'june'));
assert.throws(()=>sunlight(0,'constructor'));
console.log('PASS '+tests+' ribbon solutions and polar/season/display exceptions');
