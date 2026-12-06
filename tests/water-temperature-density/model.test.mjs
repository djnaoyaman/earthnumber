import test from 'node:test';
import assert from 'node:assert/strict';
import {waterDensity,liquidModel,PEAK_C,ICE_DENSITY,ICE_ML} from '../../water-temperature-density.mjs';
test('NIST maximum',()=>{assert.equal(waterDensity(PEAK_C),999.974950);assert.equal(liquidModel(PEAK_C).extra,0);});
for(const [t,rho,ml,extra] of [[0,999.84283,1000.16,.13],[20,998.20675,1001.80,1.77],[40,992.21519,1007.85,7.82]])test(t+' Celsius',()=>{
 const v=liquidModel(t);assert.ok(Math.abs(v.density-rho)<.0001);assert.equal(Number(v.ml.toFixed(2)),ml);assert.equal(Number(v.extra.toFixed(2)),extra);
});
test('solid 1 kg, normal-pressure melting point',()=>{assert.equal(ICE_DENSITY,916.72);assert.equal(ICE_ML.toFixed(2),'1090.85');assert.ok(ICE_ML-liquidModel(0).ml>90&&ICE_ML-liquidModel(0).ml<91);});
test('shrink to maximum density, then expand to endpoint',()=>{for(let i=.001;i<=PEAK_C;i+=.01)assert.ok(waterDensity(i)>waterDensity(i-.001));for(let i=PEAK_C+.01;i<=40;i+=.01)assert.ok(waterDensity(i)<waterDensity(i-.001));});
for(const t of [-.001,40.001,null,"20",NaN,Infinity])test('out of domain '+t,()=>assert.throws(()=>waterDensity(t),RangeError));
