'use strict';

require('./mina-measure.cjs');

// Verify the files actually published by GitHub Pages, without a browser or npm.
// This deliberately parses HTML before following links: JavaScript strings that
// happen to contain <a> or <img> are not documents or static crawlable links.
const fs = require('node:fs');
const path = require('node:path');
const { URL } = require('node:url');

const ROOT = path.resolve(__dirname, '..');
const BASE = 'https://djnaoyaman.github.io/earthnumber/';
const SITE = new URL(BASE);
const EXCLUDED = new Set(['404.html', 'brand-preview.html', 'signage.html']);
const AS_OF = process.env.SEO_AS_OF || new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo' }).format(new Date());
const END_OF_DAY = Date.parse(`${AS_OF}T23:59:59.999+09:00`);
const failures = new Set();
const stats = { pages: 0, indexable: 0, exhibits: 0, genres: 0, jsonLd: 0, images: 0, localReferences: 0, fragments: 0 };
const docs = new Map();
const imageCache = new Map();
const checkedCss = new Set();
const fail = (file, message) => failures.add(`${file}: ${message}`);
const expect = (value, file, message) => { if (!value) fail(file, message); return Boolean(value); };
const exists = file => fs.existsSync(path.join(ROOT, file));
const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8');
const normalize = value => String(value ?? '').trim().replace(/\s+/g, ' ').normalize('NFC');
const entities = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: '\u00a0' };
function decode(value) {
  return String(value).replace(/&(#x[\da-f]+|#\d+|amp|quot|apos|lt|gt|nbsp);/gi, (whole, entity) => {
    if (entity[0] !== '#') return entities[entity.toLowerCase()];
    const n = entity[1].toLowerCase() === 'x' ? parseInt(entity.slice(2), 16) : parseInt(entity.slice(1), 10);
    return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : whole;
  });
}
function tokens(html) {
  const result = [];
  const lower = html.toLowerCase();
  let i = 0;
  while ((i = html.indexOf('<', i)) !== -1) {
    if (html.startsWith('<!--', i)) { const end = html.indexOf('-->', i + 4); i = end < 0 ? html.length : end + 3; continue; }
    const match = /^<(\/?)([a-z][\w:-]*)\b/i.exec(html.slice(i));
    if (!match) { i++; continue; }
    let end = i + match[0].length;
    let quote = '';
    for (; end < html.length; end++) {
      const ch = html[end];
      if (quote) { if (ch === quote) quote = ''; }
      else if (ch === '"' || ch === "'") quote = ch;
      else if (ch === '>') break;
    }
    const tag = { name: match[2].toLowerCase(), closing: Boolean(match[1]), attrs: {}, start: i, end: end + 1 };
    const attrText = html.slice(i + match[0].length, end);
    const re = /([^\s=<>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
    for (const attr of attrText.matchAll(re)) {
      const key = attr[1].toLowerCase();
      if (!(key in tag.attrs)) tag.attrs[key] = decode(attr[2] ?? attr[3] ?? attr[4] ?? '');
    }
    result.push(tag);
    i = end + 1;
    if (!tag.closing && ['script', 'style', 'title', 'textarea'].includes(tag.name)) {
      const close = lower.indexOf(`</${tag.name}`, i);
      tag.raw = html.slice(i, close < 0 ? html.length : close);
      i = close < 0 ? html.length : close;
    }
  }
  return result;
}
function canonicalFor(file) {
  return new URL(file === 'index.html' ? '' : file, BASE).href;
}
function document(file) {
  if (docs.has(file)) return docs.get(file);
  const html = read(file);
  const all = tokens(html);
  const open = all.filter(t => !t.closing);
  const headStart = all.find(t => t.name === 'head' && !t.closing)?.start ?? -1;
  const headEnd = all.find(t => t.name === 'head' && t.closing)?.start ?? -1;
  const head = open.filter(t => t.start > headStart && t.start < headEnd);
  const baseTag = head.find(t => t.name === 'base' && t.attrs.href);
  const d = { file, html, open, head, ids: new Set(open.flatMap(t => [t.attrs.id, t.name === 'a' ? t.attrs.name : undefined]).filter(Boolean)), base: new URL(baseTag?.attrs.href || canonicalFor(file), canonicalFor(file)).href };
  docs.set(file, d);
  return d;
}
function meta(d, key, required = true) {
  const matches = d.head.filter(t => t.name === 'meta' && (t.attrs.name || t.attrs.property || '').toLowerCase() === key);
  if (required) expect(matches.length === 1, d.file, `${key} must occur exactly once in <head> (found ${matches.length})`);
  const value = matches[0]?.attrs.content || '';
  if (required) expect(normalize(value), d.file, `${key} is empty`);
  return value;
}
function localTarget(ref, base, originFile) {
  if (!ref || /^(?:data|blob|mailto|tel|javascript):/i.test(ref)) return null;
  let url;
  try { url = new URL(ref, base); } catch { fail(originFile, `invalid URL ${ref}`); return null; }
  if (!['http:', 'https:'].includes(url.protocol) || url.origin !== SITE.origin || !url.pathname.startsWith(SITE.pathname)) return null;
  let file;
  try { file = decodeURIComponent(url.pathname.slice(SITE.pathname.length)); } catch { fail(originFile, `invalid URL escape ${ref}`); return null; }
  if (!file || file.endsWith('/')) file += 'index.html';
  if (file.split('/').includes('..') || path.isAbsolute(file)) { fail(originFile, `unsafe local path ${ref}`); return null; }
  if (exists(file) && fs.statSync(path.join(ROOT, file)).isDirectory()) file = `${file.replace(/\/$/, '')}/index.html`;
  return { file, url };
}
function reference(ref, base, originFile, fragments = true) {
  const target = localTarget(ref, base, originFile);
  if (!target) return null;
  stats.localReferences++;
  if (!expect(exists(target.file), originFile, `missing local target ${ref} → ${target.file}`)) return null;
  if (fragments && target.url.hash && /\.(?:html|svg)$/i.test(target.file)) {
    let fragment;
    try { fragment = decodeURIComponent(target.url.hash.slice(1)); } catch { fail(originFile, `invalid fragment ${ref}`); return target; }
    // Text fragments select text, not element IDs. Empty fragments mean page top.
    fragment = fragment.split(':~:text=')[0];
    if (fragment) {
      stats.fragments++;
      expect(document(target.file).ids.has(fragment), originFile, `missing fragment ${ref}`);
    }
  }
  return target;
}
function cssReferences(css, file, base) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const urls = [...clean.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*?))\s*\)/gi)].map(m => m[1] ?? m[2] ?? m[3]);
  urls.push(...[...clean.matchAll(/@import\s+["']([^"']+)["']/gi)].map(m => m[1]));
  for (const ref of urls) {
    if (ref.trim().startsWith('#')) continue;
    const target = reference(ref.trim(), base, file);
    if (target && target.file.endsWith('.css')) checkCss(target.file);
  }
}
function checkCss(file) {
  if (checkedCss.has(file)) return;
  checkedCss.add(file);
  cssReferences(read(file), file, new URL(file, BASE).href);
}
function checkLinks(d) {
  for (const t of d.open) {
    const refs = [];
    if (t.attrs.href && ['a', 'area', 'link', 'use', 'image'].includes(t.name)) refs.push(t.attrs.href);
    if (t.attrs['xlink:href']) refs.push(t.attrs['xlink:href']);
    if (t.attrs.src) refs.push(t.attrs.src);
    if (t.attrs.poster) refs.push(t.attrs.poster);
    if (t.name === 'object' && t.attrs.data) refs.push(t.attrs.data);
    if (t.attrs.srcset && !t.attrs.srcset.trim().startsWith('data:')) refs.push(...t.attrs.srcset.split(',').map(x => x.trim().split(/\s+/)[0]));
    for (const ref of refs) {
      const target = reference(ref, d.base, d.file);
      if (target && t.name === 'link' && /\bstylesheet\b/.test(t.attrs.rel || '') && target.file.endsWith('.css')) checkCss(target.file);
    }
    if (t.name === 'style') cssReferences(t.raw || '', d.file, d.base);
    if (t.attrs.style) cssReferences(t.attrs.style, d.file, d.base);
  }
}
function inspectImage(url, d, width, height, mime) {
  const target = reference(url, d.base, d.file, false);
  if (!target) { fail(d.file, `OGP image must be a published local asset: ${url}`); return; }
  let info = imageCache.get(target.file);
  if (!info) {
    const b = fs.readFileSync(path.join(ROOT, target.file));
    info = { bytes: b.length, mime: null, width: 0, height: 0 };
    if (b.length >= 24 && b.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) && b.toString('ascii', 12, 16) === 'IHDR') {
      Object.assign(info, { mime: 'image/png', width: b.readUInt32BE(16), height: b.readUInt32BE(20) });
    } else if (b[0] === 255 && b[1] === 216) {
      for (let p = 2; p + 8 < b.length;) {
        if (b[p] !== 255) { p++; continue; }
        const marker = b[p + 1];
        if ([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf].includes(marker)) {
          Object.assign(info, { mime: 'image/jpeg', height: b.readUInt16BE(p + 5), width: b.readUInt16BE(p + 7) }); break;
        }
        const size = b.readUInt16BE(p + 2);
        if (size < 2) break;
        p += 2 + size;
      }
    }
    imageCache.set(target.file, info);
  }
  expect(info.mime, d.file, `OGP image is not a readable PNG/JPEG: ${target.file}`);
  expect(info.mime === mime, d.file, `og:image:type differs from image bytes (${mime} / ${info.mime})`);
  expect(info.width === Number(width) && info.height === Number(height), d.file, `OGP dimensions disagree with image bytes (${width}×${height} / ${info.width}×${info.height})`);
  expect(info.bytes > 0 && info.bytes < 5 * 1024 * 1024, d.file, 'OGP image should be nonempty and smaller than 5 MiB');
  if (target.file.startsWith('assets/og/')) expect(info.mime === 'image/png' && info.width === 1200 && info.height === 630, d.file, 'generated OGP image must be a 1200×630 PNG');
}
function validDate(value, file, label) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2}))?$/.test(value)) { fail(file, `${label} is not an ISO date: ${value}`); return NaN; }
  const day = value.slice(0, 10);
  const midnight = new Date(`${day}T00:00:00Z`);
  const parsed = Date.parse(value.length === 10 ? `${value}T00:00:00+09:00` : value);
  expect(Number.isFinite(parsed) && !Number.isNaN(midnight.getTime()) && midnight.toISOString().slice(0, 10) === day, file, `${label} is not a real date: ${value}`);
  expect(parsed <= END_OF_DAY, file, `${label} is later than ${AS_OF} in Japan: ${value}`);
  return parsed;
}
function checkSchema(d, canonical, description, image) {
  const scripts = d.head.filter(t => t.name === 'script' && t.attrs.type === 'application/ld+json');
  expect(scripts.length > 0, d.file, 'missing static JSON-LD in <head>');
  const top = [];
  const all = [];
  const visit = value => {
    if (Array.isArray(value)) value.forEach(visit);
    else if (value && typeof value === 'object') { all.push(value); Object.values(value).forEach(visit); }
  };
  for (const script of scripts) {
    try {
      const json = JSON.parse(script.raw);
      stats.jsonLd++;
      visit(json);
      for (const root of Array.isArray(json) ? json : [json]) top.push(...(root['@graph'] || [root]));
    } catch (e) { fail(d.file, `invalid JSON-LD: ${e.message}`); }
  }
  const byId = new Map();
  for (const node of all) if (node['@id'] && (!byId.has(node['@id']) || Object.keys(node).length > Object.keys(byId.get(node['@id'])).length)) byId.set(node['@id'], node);
  const types = node => Array.isArray(node?.['@type']) ? node['@type'] : [node?.['@type']];
  const pageTypes = new Set(['WebPage', 'CollectionPage', 'AboutPage', 'ProfilePage', 'ContactPage', 'FAQPage', 'LearningResource']);
  const candidates = top.filter(node => types(node).some(type => pageTypes.has(type)) && node.url === canonical);
  const primary = candidates.find(node => !types(node).includes('LearningResource')) || candidates[0];
  if (expect(primary, d.file, 'missing primary page/LearningResource with matching canonical URL')) {
    expect(normalize(primary.description) === normalize(description), d.file, 'primary JSON-LD description differs from meta description');
    expect(normalize(primary.name || primary.headline), d.file, 'primary JSON-LD has no name/headline');
    const imageUrls = (value, seen = new Set()) => {
      if (!value) return [];
      if (typeof value === 'string') return byId.has(value) && !seen.has(value) ? imageUrls(byId.get(value), new Set([...seen, value])) : [value];
      if (Array.isArray(value)) return value.flatMap(v => imageUrls(v, seen));
      return [value.url, value.contentUrl, ...((value['@id'] && !seen.has(value['@id'])) ? imageUrls(byId.get(value['@id']), new Set([...seen, value['@id']])) : [])].filter(Boolean);
    };
    expect(imageUrls(primary.image || primary.primaryImageOfPage).includes(image), d.file, 'primary JSON-LD image differs from og:image');
  }
  if (d.file !== 'index.html') {
    expect(d.open.some(t => /(?:^|\s)seo-breadcrumb(?:\s|$)/.test(t.attrs.class || '') && !('hidden' in t.attrs) && t.attrs['aria-hidden'] !== 'true' && !d.head.includes(t)), d.file, 'missing visible static breadcrumb navigation');
    const breadcrumbs = top.filter(node => types(node).includes('BreadcrumbList'));
    expect(breadcrumbs.length > 0, d.file, 'missing BreadcrumbList');
    for (const breadcrumb of breadcrumbs) {
      const items = breadcrumb.itemListElement;
      if (!expect(Array.isArray(items) && items.length >= 2, d.file, 'BreadcrumbList needs at least two ListItems')) continue;
      for (const [i, item] of items.entries()) {
        expect(item.position === i + 1 && normalize(item.name || item.item?.name), d.file, 'invalid breadcrumb position/name');
        const url = typeof item.item === 'string' ? item.item : item.item?.['@id'] || item.item?.url;
        if (i < items.length - 1) expect(url, d.file, 'non-final breadcrumb has no URL');
        if (url) reference(url, d.base, d.file);
      }
    }
    if (primary?.breadcrumb) {
      const value = primary.breadcrumb;
      const target = typeof value === 'string' ? byId.get(value) : value['@id'] ? byId.get(value['@id']) : value;
      expect(types(target).includes('BreadcrumbList'), d.file, 'primary breadcrumb reference does not resolve to BreadcrumbList');
    }
  }
  for (const node of all) {
    for (const key of ['datePublished', 'dateModified']) if (node[key]) validDate(node[key], d.file, key);
    if (node.datePublished && node.dateModified) expect(Date.parse(node.dateModified) >= Date.parse(node.datePublished), d.file, 'dateModified is earlier than datePublished');
  }
}

if (!Number.isFinite(END_OF_DAY)) throw new Error('SEO_AS_OF must be a YYYY-MM-DD date');
const files = fs.readdirSync(ROOT).filter(f => f.endsWith('.html')).sort();
const indexable = files.filter(f => !EXCLUDED.has(f));
const canonicals = new Set();
const titles = new Map();
const descriptions = new Map();
for (const file of files) {
  const d = document(file);
  stats.pages++;
  checkLinks(d);
  const robots = meta(d, 'robots', false);
  if (EXCLUDED.has(file)) { expect(/\bnoindex\b/i.test(robots), file, 'utility/error page must remain noindex'); continue; }
  stats.indexable++;
  expect(!/\b(?:noindex|none)\b/i.test(robots), file, 'public page is unexpectedly noindex');
  expect(/max-image-preview\s*:\s*large/i.test(robots), file, 'large search image previews are not enabled');
  const titleNodes = d.head.filter(t => t.name === 'title');
  expect(titleNodes.length === 1, file, 'there must be one static <title>');
  const title = normalize(decode(titleNodes[0]?.raw || ''));
  expect(title, file, 'empty title');
  const description = normalize(meta(d, 'description'));
  for (const [kind, value, registry] of [['title', title, titles], ['description', description, descriptions]]) {
    if (registry.has(value)) fail(file, `duplicate ${kind} with ${registry.get(value)}`);
    else registry.set(value, file);
  }
  const canonicalTags = d.head.filter(t => t.name === 'link' && /\bcanonical\b/i.test(t.attrs.rel || ''));
  expect(canonicalTags.length === 1, file, 'there must be one canonical link');
  const canonical = canonicalTags[0]?.attrs.href || '';
  expect(canonical === canonicalFor(file), file, `canonical must be ${canonicalFor(file)}`);
  try { const u = new URL(canonical); expect(u.protocol === 'https:' && !u.hash && !u.search, file, 'canonical must be absolute HTTPS without fragment/query'); } catch { fail(file, 'invalid canonical URL'); }
  expect(!canonicals.has(canonical), file, 'duplicate canonical URL');
  canonicals.add(canonical);
  const og = Object.fromEntries(['og:type', 'og:site_name', 'og:locale', 'og:title', 'og:description', 'og:url', 'og:image', 'og:image:type', 'og:image:width', 'og:image:height', 'og:image:alt'].map(k => [k, meta(d, k)]));
  const twitter = Object.fromEntries(['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image', 'twitter:image:alt'].map(k => [k, meta(d, k)]));
  expect(og['og:url'] === canonical, file, 'og:url differs from canonical');
  expect(og['og:site_name'] === 'Earth Number' && og['og:locale'] === 'ja_JP', file, 'incorrect OGP site_name/locale');
  expect(normalize(og['og:title']) === title && normalize(twitter['twitter:title']) === title, file, 'title differs between HTML/OGP/Twitter');
  expect(normalize(og['og:description']) === description && normalize(twitter['twitter:description']) === description, file, 'description differs between HTML/OGP/Twitter');
  expect(twitter['twitter:card'] === 'summary_large_image', file, 'Twitter card must use summary_large_image');
  expect(twitter['twitter:image'] === og['og:image'], file, 'OGP and Twitter use different images');
  expect(/^https:\/\//.test(og['og:image']), file, 'OGP image URL must be absolute HTTPS');
  inspectImage(og['og:image'], d, og['og:image:width'], og['og:image:height'], og['og:image:type']);
  checkSchema(d, canonical, description, og['og:image']);
}

// The signage is deliberately absent from search and is reached from a directory URL.
if (exists('signage/index.html')) {
  const d = document('signage/index.html');
  expect(/\bnoindex\b/i.test(meta(d, 'robots', false)), d.file, 'signage must remain noindex');
  checkLinks(d);
}

const legacyHome = 'distance motion atmosphere inside elements time water cycles light stars solar lightning quake airmass dna mammals species humanmass plastic cloud dust rotation seafloor gold ridge plates coreheat fungus ants bacteria minerals'.split(' ');
for (const id of legacyHome) expect(document('index.html').ids.has(id), 'index.html', `legacy anchor #${id} was removed`);
for (const id of ['moon-recession', 'rain-volume', 'ocean-pressure']) expect(document('discoveries.html').ids.has(id), 'discoveries.html', `legacy anchor #${id} was removed`);

try {
  const catalog = JSON.parse(read('catalog-data.js').replace(/^\s*const\s+EARTH_CATALOG\s*=\s*/, '').replace(/;\s*$/, ''));
  const pages = new Set();
  expect(catalog.exhibits.length === 216, 'catalog-data.js', 'expected the complete 216-exhibit catalog');
  for (const [i, item] of catalog.exhibits.entries()) {
    stats.exhibits++;
    expect(item.number === i + 1, 'catalog-data.js', `non-contiguous exhibit number ${item.number}`);
    if (item.number <= 34) expect(item.page && item.page !== item.href, 'catalog-data.js', `exhibit ${item.number} needs its own page URL`);
    const ref = item.page || item.href;
    const target = reference(ref, BASE, 'catalog-data.js');
    if (!target) continue;
    // Legacy href fragments point to an existing section inside that exhibit's
    // own document. They are valid navigation; only canonical/page URLs must
    // omit fragments. reference() above verifies the referenced ID as well.
    if (item.page) expect(!target.url.hash && !target.url.search, 'catalog-data.js', `exhibit ${item.number} page URL contains a fragment/query`);
    expect(!pages.has(target.url.pathname), 'catalog-data.js', `two exhibits share ${target.url.pathname}`);
    pages.add(target.url.pathname);
    expect(indexable.includes(target.file), 'catalog-data.js', `exhibit ${item.number} page is not indexable`);
    const expectedImage = new URL(`assets/og/${String(item.number).padStart(3, '0')}.png`, BASE).href;
    expect(meta(document(target.file), 'og:image', false) === expectedImage, target.file, `exhibit ${item.number} uses another exhibit's OGP image`);
  }
  for (const key of Object.keys(catalog.genres)) {
    stats.genres++;
    const file = `genre-${key}.html`;
    if (expect(exists(file) && indexable.includes(file), file, 'missing indexable genre landing page')) expect(meta(document(file), 'og:image', false) === new URL(`assets/og/genre-${key}.png`, BASE).href, file, 'incorrect genre OGP image');
  }
} catch (e) { fail('catalog-data.js', `catalog check failed: ${e.message}`); }
for (const [file, image] of Object.entries({ 'index.html': 'home', 'exhibits.html': 'exhibits', 'author.html': 'author', 'discoveries.html': 'discoveries' })) expect(meta(document(file), 'og:image', false) === new URL(`assets/og/${image}.png`, BASE).href, file, 'incorrect core-page OGP image');

if (expect(exists('sitemap.xml'), 'sitemap.xml', 'file missing')) {
  const xml = read('sitemap.xml');
  expect(/<urlset\b[^>]*xmlns=["']http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9["']/.test(xml), 'sitemap.xml', 'missing sitemap namespace');
  const listed = new Set();
  for (const match of xml.matchAll(/<url\b[^>]*>([\s\S]*?)<\/url>/g)) {
    const locations = [...match[1].matchAll(/<loc\b[^>]*>([\s\S]*?)<\/loc>/g)];
    expect(locations.length === 1, 'sitemap.xml', 'every <url> must have one <loc>');
    const url = decode(locations[0]?.[1]?.trim() || '');
    expect(!listed.has(url), 'sitemap.xml', `duplicate URL ${url}`);
    listed.add(url);
    expect(canonicals.has(url), 'sitemap.xml', `noncanonical/noindex/unknown URL ${url}`);
    const lastmods = [...match[1].matchAll(/<lastmod\b[^>]*>([\s\S]*?)<\/lastmod>/g)];
    expect(lastmods.length <= 1, 'sitemap.xml', `multiple lastmod values for ${url}`);
    if (lastmods[0]) validDate(lastmods[0][1].trim(), 'sitemap.xml', `lastmod for ${url}`);
  }
  for (const url of canonicals) expect(listed.has(url), 'sitemap.xml', `missing canonical URL ${url}`);
  expect(listed.size === indexable.length, 'sitemap.xml', `expected ${indexable.length} canonical pages, found ${listed.size}`);
}
stats.images = imageCache.size;
if (failures.size) {
  console.error(`SEO verification failed (${failures.size} issues; as of ${AS_OF} JST).`);
  const messages = [...failures];
  const limit = process.argv.includes('--verbose') ? messages.length : 80;
  for (const message of messages.slice(0, limit)) console.error(`- ${message}`);
  if (messages.length > limit) console.error(`… ${messages.length - limit} more; use --verbose to display all.`);
  console.error(JSON.stringify(stats));
  process.exitCode = 1;
} else {
  console.log(`SEO verification passed (as of ${AS_OF} JST).`);
  console.log(JSON.stringify(stats));
}
