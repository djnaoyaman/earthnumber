'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const orbit = require('../orbit-distance.js');
const syncDefault = require('../scripts/sync-orbit-distance.cjs');
const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
assert.equal(syncDefault(html), html, 'static #distance is generated from the runtime model');
const near = orbit.readout(orbit.initialPlanetIndex, orbit.initialPhase);
assert.deepEqual([near.name, near.distance, near.lightTime, near.phaseLabel], ['火星', '0.78', '光で約4分21秒', '同じ方向']);
assert.ok(Math.abs(near.km - 0.524 * 149597870.7) < 0.0001);
const far = orbit.readout(orbit.initialPlanetIndex, 180);
assert.deepEqual([far.distance, far.lightTime, far.phaseLabel], ['3.78', '光で約20分59秒', '太陽をはさんで反対']);
assert.ok(Math.abs(far.km - 2.524 * 149597870.7) < 0.0001);
assert.notEqual(orbit.diagram(orbit.initialPlanetIndex, 0), orbit.diagram(orbit.initialPlanetIndex, 180));
for (const [index, planet] of orbit.planets.entries()) {
  assert.ok(Math.abs(orbit.readout(index, 0).km - Math.abs(planet[2] - 1) * 149597870.7) < 0.0001);
  assert.ok(Math.abs(orbit.readout(index, 180).km - (planet[2] + 1) * 149597870.7) < 0.0001);
  for (let phase = 0; phase <= 180; phase++) {
    const result = orbit.readout(index, phase);
    assert.ok(Number.isFinite(result.km));
    assert.doesNotMatch(result.lightTime, /分60秒/);
    if (phase > 0) assert.ok(result.km > orbit.readout(index, phase - 1).km);
  }
}
console.log('PASS Mars default HTML/SVG generated from shared model; NASA source, orbit endpoints, 1,267 planet/angle results, seconds rollover.');
