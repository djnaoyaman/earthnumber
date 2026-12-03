const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync('index.html', 'utf8');
const section = html.match(/<section[^>]*id="water">[\s\S]*?<\/section>/)[0];
const app = fs.readFileSync('app.js', 'utf8');
assert.doesNotMatch(fs.readFileSync('visual-review.js', 'utf8'), /waterDescriptions|waterText/, 'no secondary handler may override Water captions');
const water = app.split('\n').find(line => line.startsWith('const waters='));
const usgs = 'https://www.usgs.gov/media/files/all-water-earth-a-sphere-placed-over-a-dry-globe';
assert.ok(section.includes(usgs));
assert.match(section, /id="waterNum">1,385</);
assert.match(section, /data-water="0" aria-pressed="true"/);
assert.match(section, /data-water="1" aria-pressed="false"[^>]*><ruby>液体<rt>えきたい<\/rt><\/ruby>の淡水/);
assert.match(section, /氷床<rt>ひょうしょう<\/rt><\/ruby>をふくむのは「すべての水」/);
assert.doesNotMatch(section, /すべての淡水/);

const dom = Object.fromEntries(['waterNum','waterSphereLabel','waterText','waterSphere'].map(key=>['#'+key,{style:{}}]));
const buttons = [0,1,2].map(water=>({dataset:{water},classList:{toggle(){}},setAttribute(k,v){this[k]=v}}));
vm.runInNewContext(water,{$$:()=>buttons,$:key=>dom[key]});
for (const [i,diameter,label,caption] of [
  [0,1385,'全水量',/氷/],
  [1,272.8,'液体の淡水',/氷河や氷床はふくみません/],
  [2,56.2,'湖と川の淡水',/氷や地下水を除いた/],
  [0,1385,'全水量',/氷/],
]) {
  buttons[i].onclick();
  assert.equal(dom['#waterNum'].textContent,diameter.toLocaleString('en-US'));
  assert.equal(dom['#waterSphereLabel'].textContent,label);
  assert.match(dom['#waterText'].innerHTML,caption);
  assert.equal(dom['#waterSphere'].style.width,`calc(var(--earth-d)*${diameter/12742})`);
  assert.deepEqual(buttons.map(b=>b['aria-pressed']),buttons.map((_,j)=>String(i===j)));
}

console.log('PASS Water: exact USGS diagram link, initial state, liquid fresh water, all labels and scale ratios, pressed state');
