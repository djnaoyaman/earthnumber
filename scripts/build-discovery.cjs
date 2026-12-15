#!/usr/bin/env node
'use strict';

// Static reading pages for selected exhibits and the eight subject guides.
// The original experiments and their fragment addresses remain unchanged.
// node scripts/build-discovery.cjs [--check]
// build-seo.cjs owns the SEO and SEO:NAV blocks; this generator preserves them.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const catalog = JSON.parse(read('catalog-data.js').replace(/^const EARTH_CATALOG\s*=\s*/, '').replace(/;\s*$/, ''));
const fields = JSON.parse(read('data/fields.json'));
const search = {...JSON.parse(read('data/search-001.json')), ...JSON.parse(read('data/search-105.json'))};
const readings = JSON.parse(read('data/readings-209.json'));
const {exhibits, genres, levels} = catalog;
const byNumber = new Map(exhibits.map(item => [item.number, item]));
const base = 'https://djnaoyaman.github.io/earthnumber/';
const check = process.argv.includes('--check');
const startMarker = '<!-- DISCOVERY:START -->';
const endMarker = '<!-- DISCOVERY:END -->';
const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const number = value => String(value).padStart(3, '0');
const address = item => item.page || item.href.split('#')[0];
const sceneContext = {window: {ENScenes: Object.create(null)}};
vm.runInNewContext(read('en-scenes-1.js'), sceneContext, {filename: 'en-scenes-1.js', timeout: 1000});

vm.runInNewContext(read('en-scenes-7.js'), sceneContext, {filename:'en-scenes-7.js',timeout:1000});

// The catalog has stable exhibit identities. These editorial links connect a
// particular comparison to its closest related experiments across subjects.
const related = {
  1: [40, 38, 157], 2: [66, 56, 51], 3: [35, 59, 14], 4: [54, 99, 27],
  5: [37, 31, 110], 6: [111, 70, 17], 7: [77, 86, 130], 8: [69, 116, 115],
  9: [40, 197, 134], 10: [200, 134, 201], 11: [45, 67, 68], 12: [137, 63, 60],
  13: [99, 100, 98], 14: [57, 58, 35], 15: [124, 30, 122], 16: [112, 18, 121],
  17: [112, 118, 113], 18: [16, 112, 19], 19: [18, 54, 128], 20: [61, 60, 33],
  21: [142, 207, 51], 22: [66, 41, 46], 23: [93, 76, 106], 24: [75, 113, 31],
  25: [93, 26, 104], 26: [99, 100, 101], 27: [96, 97, 54], 28: [127, 109, 119],
  29: [112, 120, 122], 30: [113, 124, 15], 31: [5, 37, 110], 32: [40, 41, 55],
  33: [63, 85, 86], 34: [35, 126, 76]
};

const decode = value => value.replace(/&#(x[0-9a-f]+|[0-9]+);/gi, (_, code) =>
  String.fromCodePoint(code[0].toLowerCase() === 'x' ? parseInt(code.slice(1), 16) : Number(code)))
  .replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'")
  .replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&nbsp;', ' ');
const plain = html => decode(html.replace(/<rt\b[^>]*>[\s\S]*?<\/rt>/gi, '').replace(/<[^>]*>/g, ''))
  .replace(/\s+/g, ' ').trim();

function attributes(tag) {
  const result = {};
  const body = tag.replace(/^<\/?[\w:-]+/, '').replace(/\/?\s*>$/, '');
  for (const match of body.matchAll(/([^\s=<>\/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
    result[match[1].toLowerCase()] = decode(match[2] ?? match[3] ?? match[4] ?? '');
  }
  return result;
}

function originalSection(item) {
  const file = item.href.split('#')[0];
  const source = read(file);
  const expression = new RegExp('<section\\b[^>]*\\bid=["\\\']' + item.id + '["\\\'][^>]*>', 'i');
  const found = expression.exec(source);
  if (!found) throw Error('Missing original section ' + item.href);
  const tail = source.slice(found.index);
  let depth = 0;
  for (const token of tail.matchAll(/<section\b(?:[^>"']|"[^"]*"|'[^']*')*>|<\/section\s*>/gi)) {
    depth += /^<\//.test(token[0]) ? -1 : 1;
    if (depth === 0) return {file, html: tail.slice(0, token.index + token[0].length)};
  }
  throw Error('Unclosed original section ' + item.href);
}

// A small range parser is enough for the existing, explicit HTML tags. Keep
// exact source text inside each paragraph instead of rephrasing science facts.
function ranges(source) {
  const nodes = [], stack = [];
  const voids = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
  for (const token of source.matchAll(/<!--[\s\S]*?-->|<\/?[a-z][\w:-]*(?:[^>"']|"[^"]*"|'[^']*')*>/gi)) {
    if (token[0].startsWith('<!--')) continue;
    const name = token[0].match(/^<\/?([\w:-]+)/)[1].toLowerCase();
    if (token[0].startsWith('</')) {
      const index = stack.findLastIndex(node => node.tag === name);
      if (index < 0) continue;
      const node = stack[index];
      node.close = token.index;
      node.end = token.index + token[0].length;
      stack.length = index;
    } else {
      const node = {tag: name, attrs: attributes(token[0]), start: token.index,
        open: token.index + token[0].length, parent: stack.at(-1)};
      nodes.push(node);
      if (voids.has(name) || /\/\s*>$/.test(token[0])) node.end = node.open;
      else stack.push(node);
    }
  }
  return nodes.filter(node => Number.isInteger(node.end));
}

function hasAncestor(node, tag) {
  for (let parent = node.parent; parent; parent = parent.parent) if (parent.tag === tag) return true;
  return false;
}

function safeMarkup(html, sourceFile) {
  // Interactive controls belong to the full experiment. This section keeps its
  // scientific prose, units, formulas, tables and source links.
  const cleaned = html.replace(/<(script|style|svg|noscript|button|select)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '');
  const allowed = new Set(['p', 'div', 'span', 'br', 'strong', 'em', 'b', 'i', 'sup', 'sub', 'ruby', 'rt', 'rp',
    'a', 'ul', 'ol', 'li', 'dl', 'dt', 'dd', 'table', 'caption', 'thead', 'tbody', 'tr', 'th', 'td', 'abbr', 'code', 'time']);
  return cleaned.replace(/<!--[\s\S]*?-->|<\/?[a-z][\w:-]*(?:[^>"']|"[^"]*"|'[^']*')*>/gi, tag => {
    if (tag.startsWith('<!--')) return '';
    const name = tag.match(/^<\/?([\w:-]+)/)[1].toLowerCase();
    if (!allowed.has(name)) return '';
    if (tag.startsWith('</')) return '</' + name + '>';
    const attrs = attributes(tag);
    const keep = [];
    if (name === 'a' && attrs.href) {
      const href = attrs.href.startsWith('#') ? sourceFile + attrs.href : attrs.href;
      keep.push('href="' + esc(href) + '"');
    }
    if (name === 'time' && attrs.datetime) keep.push('datetime="' + esc(attrs.datetime) + '"');
    if (name === 'abbr' && attrs.title) keep.push('title="' + esc(attrs.title) + '"');
    if (name === 'th' && attrs.scope) keep.push('scope="' + esc(attrs.scope) + '"');
    for (const key of ['colspan', 'rowspan']) if (['th', 'td'].includes(name) && /^\d+$/.test(attrs[key] || '')) keep.push(key + '="' + attrs[key] + '"');
    return '<' + name + (keep.length ? ' ' + keep.join(' ') : '') + '>';
  }).trim();
}

function originalReading(item) {
  const {file, html} = originalSection(item);
  const nodes = ranges(html);
  const inner = node => html.slice(node.open, node.close);
  const methods = nodes.filter(node => node.tag === 'details' && !('data-extra-lab' in node.attrs) && !hasAncestor(node, 'details')).map(node => {
    const content = inner(node).replace(/<summary\b[^>]*>[\s\S]*?<\/summary>/gi, '');
    return safeMarkup(content, file);
  });
  const cautions = nodes.filter(node => node.tag === 'p' && /(?:^|\s)kid-caution(?:\s|$)/.test(node.attrs.class || '')
    && !hasAncestor(node, 'details') && !/JavaScript|有効に|ボタン|再生するには/.test(plain(inner(node))))
    .map(node => '<p>' + safeMarkup(inner(node), file) + '</p>');
  const facts = nodes.filter(node => ['dl', 'table'].includes(node.tag) && !hasAncestor(node, 'details'))
    .map(node => safeMarkup(html.slice(node.start, node.end), file));
  const sources = new Map();
  for (const node of nodes.filter(node => node.tag === 'a' && /^https?:\/\//.test(node.attrs.href || ''))) {
    if (!sources.has(node.attrs.href)) {
      const label = plain(inner(node)).replace(/^DATA\s*\/\s*/i, '').replace(/\s*[↗↗︎]+\s*$/, '').trim();
      sources.set(node.attrs.href, label || new URL(node.attrs.href).hostname);
    }
  }
  if (!methods.length || !sources.size) throw Error('Incomplete scientific reading ' + item.number);
  return {methods, cautions, facts, sources};
}

function experimentLink(item) {
  const url = new URL(item.href, base);
  url.searchParams.set('detail', item.number);
  return url.pathname.slice('/earthnumber/'.length) + url.search + url.hash;
}

function header() {
  return `<a class="discovery-skip" href="#main">本文へ進む</a>
<header class="discovery-header">
  <a href="index.html" aria-label="Earth Number ホーム"><img class="brand-lockup" src="assets/earth-number-logo.svg?v=20261031-c" width="360" height="154" alt="Earth Number" decoding="async"></a>
  <nav aria-label="サイト案内"><a href="exhibits.html">展示一覧</a><a href="author.html">作者と作品</a></nav>
</header>`;
}

function footer() {
  return `<footer class="discovery-footer">
  <nav aria-label="フッター"><a href="index.html">Earth Number</a><a href="exhibits.html">${exhibits.length}の展示をさがす</a><a href="author.html">作者と作品</a><button type="button" data-share aria-label="このページを共有">共有する ↗</button></nav>
  <p class="share-status" role="status" aria-live="polite"></p>
  <small>数字から、地球を感じる。<span>ブランド表示改訂 <time datetime="2026-10-31">2026.10.31</time></span></small>
</footer>
<script src="share.js?v=seo-20261215" defer></script>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-BRYWJ6L872"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-BRYWJ6L872', {
    page_location: location.origin + location.pathname,
    page_referrer: (document.referrer || '').split(/[?#]/)[0]
  });
</script>`;
}

function card(item, options = {}) {
  const info = search[item.number];
  if (!info) throw Error('Missing search text ' + item.number);
  const heading = options.heading || 'h3';
  return `<li class="discovery-card">
  <a href="${esc(address(item))}"><img src="assets/og/${number(item.number)}.png" width="1200" height="630" alt="${esc(item.question)}" loading="lazy" decoding="async"><span class="discovery-card-label">${number(item.number)} <span>${esc(levels[item.level].name)}</span></span><${heading}>${esc(item.question)}</${heading}></a>
  <p>${esc(info.description)}</p>
</li>`;
}

function pageFrame({file, title, description, body, scripts = '', isExhibit = false}) {
  let seo = `<!-- SEO:START -->\n<title>${esc(title)}｜Earth Number</title>\n<meta name="description" content="${esc(description)}">\n<!-- SEO:END -->`;
  let nav = '<!-- SEO:NAV:START -->\n<!-- SEO:NAV:END -->';
  const existing = fs.existsSync(path.join(root, file)) ? read(file) : '';
  seo = existing.match(/<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/)?.[0] || seo;
  nav = existing.match(/<!-- SEO:NAV:START -->[\s\S]*?<!-- SEO:NAV:END -->/)?.[0] || nav;
  return `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0033AD">
${seo}
<link rel="icon" href="favicon.ico?v=20261031-c" sizes="any">
<link rel="icon" href="icon.svg?v=20261031-c" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/icon-180.png?v=20261031-c" sizes="180x180">
<link rel="manifest" href="site.webmanifest">
<link rel="stylesheet" href="brand.css?v=20261031-c">
${isExhibit ? '<link rel="stylesheet" href="en-plate.css?v=class15">\n' : ''}<link rel="stylesheet" href="discovery.css?v=20261215">
</head>
<body class="discovery-page${isExhibit ? ' discovery-exhibit' : ' discovery-guide'}">
${header()}
${nav}
${startMarker}
${body}
${footer()}
${scripts}
${endMarker}
</body>
</html>
`.replace(/[ \t]+$/gm, '');
}

function exhibitPage(item) {
  const info = search[item.number];
  const entry = readings[item.number];
  const science = entry ? {
    facts: ['<p><strong>'+esc(entry.answer)+'</strong></p>'],
    methods: [entry.mechanism,entry.calculation].map(p=>'<p>'+esc(p)+'</p>'),
    cautions: ['<p>'+esc(entry.caveat)+'</p>'],
    sources: new Map(entry.sources.map(([label,url])=>[url,label]))
  } : originalReading(item);
  const scene = sceneContext.window.ENScenes[item.number];
  if (typeof scene !== 'function' || (!item.page && !entry)) throw Error('Missing dedicated page/scene ' + item.number);
  const before = scene(false), after = scene(true);
  const prev = byNumber.get(item.number - 1), next = byNumber.get(item.number + 1);
  const method = science.methods.map(markup => '<div class="discovery-method">' + markup + '</div>').join('\n');
  const factMarkup = science.facts.length ? '<div class="discovery-facts">' + science.facts.join('\n') + '</div>' : '';
  const sourceMarkup = [...science.sources].map(([url, label]) => `<li><a href="${esc(url)}">${esc(label)} ↗</a></li>`).join('\n');
  const neighbors = (entry?.related || related[item.number]).map(no => card(byNumber.get(no))).join('\n');
  const body = `<main id="main">
<article class="discovery-reading" aria-labelledby="discovery-title">
  <header class="discovery-title">
    <p class="discovery-kicker">EXHIBIT ${number(item.number)} <a href="genre-${item.genre}.html">${esc(genres[item.genre])}</a></p>
    <h1 id="discovery-title">${esc(item.question)}</h1>
    <p class="discovery-intro">${esc(info.description)}</p>
  </header>
  <figure class="discovery-static">
    <svg viewBox="-4 -4 728 308" role="img" aria-labelledby="static-title-${item.number}"><title id="static-title-${item.number}">${esc(item.question)}</title>${after.art}</svg>
    <figcaption>${esc(after.note)}</figcaption>
  </figure>
  ${entry ? '' : `<section class="discovery-compare" aria-labelledby="compare-heading">
    <h2 id="compare-heading">比べてみよう</h2>
    <p>${esc(before.note)}</p>
    <p><a class="discovery-launch" href="${esc(experimentLink(item))}">本編で条件を変えてみる ↗</a></p>
  </section>`}
  <section class="discovery-science" aria-labelledby="method-heading">
    <h2 id="method-heading">${entry ? '数字の読み方' : '本編の計算と条件'}</h2>
    ${factMarkup}
    ${method}
    ${science.cautions.length ? '<aside class="discovery-cautions" aria-label="数字を読むときに">' + science.cautions.join('\n') + '</aside>' : ''}
  </section>
  <section class="discovery-sources" aria-labelledby="sources-heading"><h2 id="sources-heading">出典</h2><ul>${sourceMarkup}</ul></section>
  <section class="discovery-related" aria-labelledby="related-heading"><h2 id="related-heading">つながる展示</h2><ul class="discovery-cards">${neighbors}</ul></section>
  <nav class="discovery-sequence" aria-label="前後の展示">${prev ? '<a href="' + esc(address(prev)) + '">← ' + number(prev.number) + ' ' + esc(prev.question) + '</a>' : '<a href="exhibits.html">展示一覧へ</a>'}${next ? '<a href="' + esc(address(next)) + '">' + number(next.number) + ' ' + esc(next.question) + ' →</a>' : ''}</nav>
</article>
</main>`;
  const scripts = `<script src="catalog-data.js?v=edition216" defer></script>
<script src="en-art.js?v=class15" defer></script>
<script src="en-scenes-${entry ? 7 : 1}.js?v=edition216" defer></script>
<script src="en-plate.js?v=edition216" data-items="${item.number}" defer></script>`;
  return pageFrame({file: address(item), title: info.title, description: info.description, body, scripts, isExhibit: true});
}

function guidePage(genre, field, index) {
  const [title, description, featured, groups] = field;
  const subset = exhibits.filter(item => item.genre === genre);
  const grouped = Object.values(groups).flat();
  if (new Set(grouped).size !== subset.length || grouped.length !== subset.length || grouped.some(no => byNumber.get(no)?.genre !== genre)) {
    throw Error('Invalid guide membership ' + genre);
  }
  const menu = Object.keys(groups).map((heading, i) => `<a href="#field-${i + 1}">${esc(heading)} <span>${groups[heading].length}</span></a>`).join('\n');
  function groupCards(numbers) {
    return numbers.filter(no=>!numbers.includes(byNumber.get(no).partOf)).map(no=>{
      const item = byNumber.get(no);
      const follow = (item.follows||[]).filter(n=>numbers.includes(n)).map(n=>byNumber.get(n));
      if (!follow.length) return card(item);
      const links = follow.map(y=>'<a href="'+esc(address(y))+'">'+number(y.number)+'　'+esc(y.question)+' ↗</a>').join('<br>');
      return card(item).replace('</li>','<p class="discovery-continuation">続けて見る<br>'+links+'</p></li>');
    }).join('\n');
  }
  const sections = Object.entries(groups).map(([heading, numbers], i) => `<section class="discovery-group" id="field-${i + 1}" aria-labelledby="field-heading-${i + 1}">
  <div class="discovery-section-heading"><h2 id="field-heading-${i + 1}">${esc(heading)}</h2><span>${numbers.length} 展示</span></div>
  <ul class="discovery-cards">${groupCards(numbers)}</ul>
</section>`).join('\n');
  const more = Object.entries(fields).filter(([key]) => key !== genre).map(([key, value]) =>
    `<li><a href="genre-${key}.html"><span>${esc(value[0])}</span><span>${exhibits.filter(item => item.genre === key).length} 展示 ↗</span></a></li>`).join('\n');
  const body = `<main id="main" class="discovery-guide-main">
<header class="discovery-title discovery-guide-title">
  <p class="discovery-kicker">FIELD GUIDE ${String(index + 1).padStart(2, '0')} <span>${subset.length} 展示</span></p>
  <h1>${esc(title)}</h1><p class="discovery-intro">${esc(description)}</p>
  <nav class="discovery-jump" aria-label="この分野のテーマ">${menu}</nav>
</header>
<section class="discovery-featured" aria-labelledby="featured-heading">
  <div class="discovery-section-heading"><h2 id="featured-heading">まずは、この3つから</h2><a href="exhibits.html?genre=${genre}">一覧で絞り込む ↗</a></div>
  <ul class="discovery-cards">${featured.map(no => card(byNumber.get(no))).join('\n')}</ul>
</section>
${sections}
<section class="discovery-more" aria-labelledby="more-heading"><h2 id="more-heading">ほかの分野へ</h2><ul>${more}</ul></section>
</main>`;
  return pageFrame({file: 'genre-' + genre + '.html', title, description, body});
}

function contentRegion(value) {
  const start = value.indexOf(startMarker), end = value.indexOf(endMarker);
  if (start < 0 || end < start) return '';
  return value.slice(start, end + endMarker.length);
}

const output = new Map();
for (const item of exhibits.filter(item => item.number <= 34 || item.reading)) output.set(address(item), exhibitPage(item));
for (const [i, [genre, field]] of Object.entries(fields).entries()) output.set('genre-' + genre + '.html', guidePage(genre, field, i));
const stale = [];
for (const [file, html] of output) {
  const target = path.join(root, file);
  if (check) {
    if (!fs.existsSync(target) || contentRegion(read(file)) !== contentRegion(html)) stale.push(file);
  } else fs.writeFileSync(target, html);
}
if (stale.length) throw Error('Run node scripts/build-discovery.cjs; stale content: ' + stale.join(', '));
console.log((check ? 'Checked ' : 'Generated ') + output.size + ' discovery pages (reading pages and subject guides).');
