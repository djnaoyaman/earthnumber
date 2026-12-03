const fs=require('node:fs');const assert=require('node:assert/strict');const vm=require('node:vm');
const s=fs.readFileSync('404.html','utf8');
assert.match(s,/<html lang="ja">/);assert.match(s,/name="robots" content="noindex,follow"/);
assert.match(s,/404 — ページが見つかりません/);assert.match(s,/id="main"/);assert.match(s,/:focus-visible/);
// The only script pair is the existing GA4 loader and its redacted 404 event.
const scripts = [...s.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
assert.equal(scripts.length, 2);
assert.equal(scripts[0][1], ' async src="https://www.googletagmanager.com/gtag/js?id=G-BRYWJ6L872"');
assert.equal(scripts[0][2].trim(), '');
assert.equal(scripts[1][1], '');
const context = { window: { location: { href: 'https://djnaoyaman.github.io/earthnumber/missing?secret=sample' } } };
vm.runInNewContext(scripts[1][2], context, { timeout: 1000 });
const calls = JSON.parse(JSON.stringify(context.window.dataLayer)).map(call => Object.values(call));
assert.equal(calls.length, 2);
assert.equal(calls[0][0], 'js');
assert.ok(Number.isFinite(Date.parse(calls[0][1])));
assert.deepEqual(calls[1], ['config', 'G-BRYWJ6L872', {
  page_location: 'https://djnaoyaman.github.io/earthnumber/404.html',
  page_referrer: '',
}]);
assert(!/<script|<iframe|<video|<canvas|http-equiv="refresh"|animation:/i.test(s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')));
assert.match(s, /<nav class="actions"[^>]*>\s*<a class="primary" href="\/earthnumber\/">[\s\S]*?<a href="\/earthnumber\/exhibits\.html">[\s\S]*?<\/nav>/);
for(const m of s.matchAll(/href="([^"]+)"/g)){const target=m[1];assert(target.startsWith('/earthnumber/')||target==='#main');if(target.startsWith('/earthnumber/'))assert(fs.existsSync(target.split('?')[0].replace('/earthnumber/','')||'index.html'));}
assert.match(s,/@media\(max-width:700px\)/);assert.match(s,/<svg[^>]*viewBox=/);assert.match(s,/class="chart" aria-hidden="true"/);
console.log('404: static recovery, redacted GA4, deep-path-safe links, noindex, responsive/focus/decoration checks PASS');

