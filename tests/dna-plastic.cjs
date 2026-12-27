'use strict';
// Edition 216, exhibits 015 and 019. Check the new figures and both retained experiments.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = file => fs.readFileSync(file, 'utf8');
const home = read('index.html');
const extra = read('extra.js');
const scenes = Object.create(null);
vm.runInNewContext(read('en-scenes-1.js'), {window:{ENScenes:scenes}}, {timeout:1000});

// The classroom figures must agree with the two no-script editions.
for (const [number, file] of [[15, 'dna-length.html'], [19, 'plastic-use.html']]) {
  const {art} = scenes[number](true);
  assert(art.length > 0 && home.includes(art), 'index figure ' + number);
  assert(read(file).includes(art), 'dedicated figure ' + number);
}

// A 6 μm nucleus and 2 m of DNA at the same magnification.
const magnification = 10000;
const diameterCm = 6 * magnification / 10000;
const lengthKm = 2 * magnification / 1000;
const dna = scenes[15](true);
assert.match(scenes[15](false).art, /核の直径 6 µm/);
assert.match(scenes[15](false).art, /約2 m/);
assert(dna.art.includes('核の直径 ' + diameterCm + ' cm'));
assert(dna.art.includes('DNA 約' + lengthKm + ' km'));
assert.equal((dna.art.match(/h61"/g) || []).length, lengthKm, 'one line per km');
assert(dna.note.includes('時速4 kmで端まで歩くと' + lengthKm / 4 + '時間'));

// 2019 waste, in Mt. Collection is shown as the source's approximate percentage.
// Do not conflate waste (353 Mt) with material use (460 Mt) in the rope model.
const waste = 353, collected = 55, removed = 22;
const recycled = collected - removed;
const shares = [Math.round(100 * recycled / waste), 19, 50, 22];
assert.equal(recycled, 33);
assert.equal(shares.reduce((sum, n) => sum + n, 0), 100);
assert.match(home, /5,500万トン[^<]*2,200万トン[^<]*3,300万トン/);
assert.match(home, /3,300万 ÷ 3億5,300万 × 100 ≈ 9％/);
function cells(on) {
  const {art} = scenes[19](on);
  const grid = [...art.matchAll(/<rect [^>]*width="21" height="21" fill="([^"]+)"/g)].map(m => m[1]);
  assert.equal(grid.length, 100, 'one cell per percentage point');
  return grid;
}
assert.equal(cells(false).filter(color => color === '#0033ad').length, 15);
const outcomes = cells(true);
const palette = ['#0033ad', '#618edb', '#b9d4ff', '#354260'];
assert.deepEqual(palette.map(color => outcomes.filter(c => c === color).length), shares);

// Run the actual slider handlers from extra.js, without a browser or network.
const nodes = new Map();
function get(selector) {
  if (!nodes.has(selector)) {
    const id = selector.slice(1);
    const tag = home.match(new RegExp('<[^>]* id="' + id + '"[^>]*>'))?.[0];
    assert(tag, 'missing control or output ' + id);
    const attr = name => tag.match(new RegExp(' ' + name + '="([^"]*)"'))?.[1];
    nodes.set(selector, {
      attr, value:attr('value'),
      setAttribute(name, value) { this[name] = value; },
      addEventListener(type, handler) { this['on' + type] = handler; }
    });
  }
  return nodes.get(selector);
}
function block(from, to) {
  const first = extra.indexOf(from), last = extra.indexOf(to, first);
  assert(first >= 0 && last > first, 'missing experiment ' + from);
  return extra.slice(first, last);
}
vm.runInNewContext(
  block('const dnaCells=', 'const speciesToggle=') +
  block('const plasticDiameterInput=', '// Consistent selected states'),
  {$:get}, {timeout:1000}
);
for (const id of ['dnaLabel','dnaLength','dnaNum','plasticLabel','plasticLength','plasticNum']) {
  const initial = home.match(new RegExp('<[^>]* id="' + id + '"[^>]*>([^<]+)'))?.[1];
  assert(initial && get('#' + id).textContent === initial, id + ' matches no-script value');
}
const count = get('#dnaCells'), diameter = get('#plasticDiameter');
const range = el => [el.attr('min'), el.attr('max'), el.attr('step') || '1', el.value].map(Number);
assert.deepEqual(range(count), [1, 10, 0.1, 5]);
assert.deepEqual(range(diameter), [1, 100, 1, 10]);
assert.equal(get('#dnaControls').hidden, false);
assert.equal(diameter.disabled, false);
for (let n = 10; n <= 100; n++) {
  count.value = String(n / 10);
  count.oninput();
  const km = n * 2e8; // each step adds 10^11 cells at 2 m per cell
  const trips = km / (2 * 149597870.7);
  assert.equal(get('#dnaNum').textContent, trips.toFixed(1));
  assert.equal(get('#dnaLength').textContent, 'つないだ長さ：約' + (2 * n) + '億 km');
  assert(Math.abs(Number(get('#dnaBar').width) - trips * 10) < 1e-8);
}
for (let cm = 1; cm <= 100; cm++) {
  diameter.value = String(cm);
  diameter.oninput();
  const volume = 460e9 / 950; // kg and kg/m³
  const km = 4 * volume / (Math.PI * (cm / 100) ** 2) / 1000;
  const laps = km / 40075;
  assert.equal(get('#plasticLength').textContent, '総延長 約' + Math.round(km).toLocaleString('ja-JP') + ' km');
  assert.equal(get('#plasticNum').textContent, Math.round(laps).toLocaleString('en-US'));
}
console.log('PASS 015/019 classroom and static figures, defaults, 91 DNA settings and 100 rope diameters');
