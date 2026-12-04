import assert from 'node:assert/strict';
import {noonProjection,beamGeometry} from '../../irradiance-model.mjs';
let check=0;
for(const d of [-23.44,0,23.44])for(let i=-900;i<=900;i++){
 const lat=i/10,p=noonProjection(lat,d),flip=noonProjection(-lat,-d);
 assert.deepEqual(p,flip);assert(p.fraction>=0&&p.fraction<=1);
 if(p.altitude<=0){assert.equal(p.fraction,0);assert.equal(p.oneSquareMetreBeamFootprint,null);}
 else {assert(Math.abs(p.fraction*p.oneSquareMetreBeamFootprint-1)<1e-13);}
 const g=beamGeometry(p);
 if(g){const [[a,b],,[c,e],[f,h]]=g.points; const slant=Math.abs(h-b),len=Math.hypot(a-f,b-h);
 assert(Math.abs((g.end-g.start)*slant/len-26)<1e-9);assert(g.points.every(([x,y])=>x>=0&&x<=320&&y>=0&&y<=128));}
 else assert(p.oneSquareMetreBeamFootprint===null||p.oneSquareMetreBeamFootprint>5);
 check++;
}
assert.equal(noonProjection(0,0).fraction,1);assert.throws(()=>noonProjection(91,0),RangeError);
console.log(check+' geometry checks passed');
