const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('index.html', 'utf8');
const section = html.match(/<section[^>]*id="water">[\s\S]*?<\/section>/)[0];
const read = path => fs.readFileSync(path, 'utf8');
const usgs = 'https://www.usgs.gov/media/files/all-water-earth-a-sphere-placed-over-a-dry-globe';
assert.ok(section.includes(usgs));
assert.doesNotMatch(section, /すべての淡水/);
assert.doesNotMatch(read('visual-review.js') + read('app.js'), /waterDescriptions|waterText|const waters=/, 'only one gallery caption handler');
assert.match(section, /氷床<rt>ひょうしょう<\/rt><\/ruby>をふくむのは「すべての水」/);
assert.match(section, /点線は、小さな球の場所/);
const circles = [...section.matchAll(/<circle[^>]*data-diameter-km="([^"]+)"[^>]*r="([^"]+)"/g)].map(([, km,r]) => [+km,+r]);
const [earth, ...spheres] = circles;
assert.deepEqual(earth, [12742,153]);
assert.deepEqual(spheres.map(([km])=>km),[1385,272.8,56.2]);
for (const [km,r] of spheres) assert.ok(Math.abs(r/earth[1]-km/earth[0]) < 1e-10);
const cards = [...section.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)]
 .filter(([,attrs])=>/\bdata-water="\d"/.test(attrs))
 .map(([markup,attrs,body])=>{
  const attribute=name=>{const match=attrs.match(new RegExp('\\b'+name+'="([^"]*)"'));assert.ok(match,'water card '+name);return match[1];};
  const diameter=body.match(/\bdata-diameter\b[^>]*>([\d,.]+)\s*<small>km<\/small>/);
  const volume=body.match(/\bdata-volume\b[^>]*>([\d,]+)\s*<small>km<sup>3<\/sup><\/small>/);
  assert.ok(diameter&&volume,'water card diameter and volume');
  return [markup,attribute('data-water'),attribute('data-caption'),attribute('aria-pressed'),diameter[1],volume[1]];
 });
assert.deepEqual(cards.map(([, , , ,d,v])=>[+d.replaceAll(',',''),+v.replaceAll(',','')]), [[1385,1386000000],[272.8,10633450],[56.2,93113]]);
assert.deepEqual(cards.map(card => card[3]), ['true','false','false']);
assert.match(cards[1][2], /氷河や氷床はふくみません/);
assert.match(cards[2][2], /氷や地下水はふくみません/);
const buttons = cards.map(([, water, caption, pressed]) => ({
 dataset:{water,caption}, pressed, setAttribute(k,v){assert.equal(k,'aria-pressed');this.pressed=v;},
 addEventListener(name,fn){ assert.equal(name,'click');this.click=fn;}
}));
const caption={textContent:cards[0][2]};
const gallery={dataset:{waterActive:'0'},querySelectorAll:()=>buttons,querySelector:()=>caption};
vm.runInNewContext(read('water-gallery.js'),{document:{querySelector:()=>gallery}});
for (const i of [0,1,2,0]){
 buttons[i].click();
 assert.equal(gallery.dataset.waterActive,String(i));
 assert.equal(caption.textContent,cards[i][2]);
 assert.deepEqual(buttons.map(b=>b.pressed),buttons.map((_,j)=>String(i===j)));
}
console.log('PASS Water: reported diameters/volumes, geometry ratios, no ice in liquid fresh water, source, selection and no backup runtime');
