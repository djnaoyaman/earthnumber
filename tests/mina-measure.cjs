'use strict';
// No network or browser. Exercise the shipped scripts in an isolated DOM.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const base = 'https://djnaoyaman.github.io/earthnumber/';
const loader = new vm.Script(read('mina-measure.js'));
const consentKey = 'mina:consent:earthnumber:v1';

function fixture(file, { consent, flags = {}, origin = base } = {}) {
  function node() {
    return {
      children: [], listeners: {},
      append(...children) { this.children.push(...children); },
      appendChild(child) { this.append(child); },
      setAttribute(k, v) { this[k] = v; },
      addEventListener(k, fn) { (this.listeners[k] ??= []).push(fn); },
      fire(k, event = {}) { return Promise.all((this.listeners[k] || []).map(fn => fn(event))); },
      focus() {}
    };
  }
  const values = new Map([[consentKey, consent]]);
  const localStorage = {getItem:k => values.get(k) ?? null, setItem:(k,v) => values.set(k,v)};
  const panel = node(), share = node(), status = node();
  const document = { ...node(), cookie: '', head: node(), createElement: node,
    querySelector: selector => selector === '[data-mina-consent]' ? panel :
      selector === '.share-status' ? status : null,
    querySelectorAll: selector => selector === '[data-share]' ? [share] : [] };
  share.closest = () => document;
  const window = { ...node(), ...flags };
  window.top = window.self = window;
  const location = new URL(file, origin);
  const navigator = {};
  const context = vm.createContext({window, location, navigator, document, localStorage,
    sessionStorage: {getItem: () => null}, URL, URLSearchParams, console});
  loader.runInContext(context);
  const events = () => (window.dataLayer || []).filter(call => call[0] === 'event');
  return {document, window, panel, share, navigator, context, events, localStorage};
}

const files = fs.readdirSync(root).filter(name => name.endsWith('.html'));
const excluded = new Set(['404.html', 'signage/index.html']);
for (const file of [...files, 'signage/index.html']) {
  const source = read(file);
  assert.doesNotMatch(source, /googletagmanager\.com|\bgtag\s*\(|google-analytics\.com/i, file);
  const f = fixture(file);
  assert.equal(f.document.head.children.length, 0, file + ' no tracking by default');
  if (excluded.has(file)) {
    assert.doesNotMatch(source, /mina-measure\.js|data-mina-consent/, file);
    assert.equal(f.window.minaTrack, undefined, file);
    continue;
  }
  const head = source.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
  assert.match(head, /<script defer src="\.\/mina-measure\.js"><\/script>/, file);
  assert.equal(source.match(/mina-measure\.js/g)?.length, 1, file);
  assert.equal(source.match(/data-mina-consent/g)?.length, 1, file);
  assert.match(head, /href="mina-consent\.css"/, file);
  assert.equal(typeof f.window.minaTrack, 'function', file + ' register this canonical path');
}
for (const file of ['catalog.js', 'interaction-events.js', 'share.js', 'en-plate.js', 'scripts/build-discovery.cjs']) {
  assert.doesNotMatch(read(file), /googletagmanager\.com|\bgtag\s*\(|google-analytics\.com/i, file);
}
for (const [file, options] of [
  ['index.html?preview=1', {}], ['index.html', {origin: 'http://localhost/earthnumber/'}],
  ['index.html', {flags: {minaOptOut: true}}], ['missing.html', {}], ['index.html', {flags: {gtag() {}}}]
]) {
  assert.equal(fixture(file, {consent:'granted', ...options}).document.head.children.length, 0, file);
}

async function verifyEvents() {
  const f = fixture('index.html?search=secret#private');
  const {context, panel, document, window, events, navigator, share} = f;
  loader.runInContext(context);
  assert.equal(panel.children.length, 2, 'one settings UI');
  const [toggle, detail] = panel.children;
  const [allow, deny] = detail.children.filter(el => el?.type === 'button');
  const interactions = new vm.Script(read('interaction-events.js'));
  interactions.runInContext(context);
  interactions.runInContext(context);
  const target = {matches: s => s === 'input[type="range"]', closest: () => ({id:'distance'})};
  const move = () => document.fire('change', {target, isTrusted:true});
  await move();
  assert.equal(events().length, 0);
  await toggle.fire('click');
  await allow.fire('click');
  await window.fire('pageshow');
  assert.equal(document.head.children.length, 1, 'one external script');
  assert.equal(events().length, 1, 'one initial view');
  assert.equal(events()[0][1], 'page_view');
  assert.equal(events()[0][2].site_id, 'earthnumber');
  assert.equal(events()[0][2].page_location, base);
  assert.equal(window.minaTrack('page_view'), false);
  assert.equal(window.minaTrack('content_filter', {filter_type:'genre',filter_value:'secret'}), false);
  await document.fire('change', {target, isTrusted:false});
  assert.equal(events().length, 1);
  await move(); await move();
  assert.equal(events().length, 2, 'one accepted interaction despite earlier opt-out');
  assert.equal(events()[1][1], 'art_interaction');
  assert.equal(events()[1][2].item_id, 'distance');
  const link = {href:base+'#motion'};
  await document.fire('click', {isTrusted:true, target:{closest:s => s === 'a[href]' ? link : null}});
  const filter = {dataset:{genre:'air'}, closest:s => s === '#catalogFilters', getAttribute:() => null};
  const select = () => document.fire('click', {isTrusted:true, target:{closest:s => s === 'button' ? filter : null}});
  await select(); await select();
  assert.deepEqual(events().slice(2).map(e => e[1]).join(','), 'select_content,content_filter');

  new vm.Script(read('share.js')).runInContext(context);
  navigator.share = async () => { throw {name:'AbortError'}; };
  const shareClick = () => share.fire('click', {isTrusted:true});
  await shareClick();
  assert.equal(events().length, 4);
  navigator.share = async () => {};
  await shareClick();
  delete navigator.share;
  navigator.clipboard = {writeText: async () => {}};
  await shareClick();
  assert.equal(events().slice(4).map(e => e[1] + '/' + e[2].method).join(','), 'share/native,share/copy_link');
  assert.doesNotMatch(JSON.stringify(events()), /secret|private/);
  await toggle.fire('click'); await deny.fire('click');
  await shareClick();
  assert.equal(events().length, 6, 'no sends after withdrawal');
  console.log('MINA measurement PASS', files.length - 1, 'published pages, consent, withdrawal and event controls');
}
verifyEvents().catch(error => {console.error(error);process.exitCode=1;});
