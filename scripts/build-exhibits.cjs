// Regenerate the static index after editing catalog-data.js. No browser build.
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const catalog = JSON.parse(read('catalog-data.js').replace(/^const EARTH_CATALOG\s*=\s*/,'').replace(/;\s*$/,''));
const {exhibits,levels,genres} = catalog;
const htmlFile = path.join(root,'exhibits.html');
const total = exhibits.length;
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const pad = n => String(n).padStart(3,'0');
const pageOf = x => x.page || x.href.split('#')[0];
const seen = new Set();
for (const [i,x] of exhibits.entries()) {
  if(!levels[x.level] || !genres[x.genre] || i+1!==x.number || seen.has(x.id) || seen.has(x.href) || !x.question) throw Error('Invalid exhibit '+x.number);
  seen.add(x.id);
  seen.add(x.href);
  const [file,hash] = x.href.split('#');
  const target=read(file);
  if (hash && !target.includes('id="'+hash+'"') && !target.includes("id='"+hash+"'")) throw Error('Missing '+x.href);
  if (!fs.existsSync(path.join(root,pageOf(x)))) throw Error('Missing exhibit page '+pageOf(x));
}
const order=catalog.indexOrder||exhibits.map(x=>x.number);
if(order.length!==total || new Set(order).size!==total || order.some(n=>!exhibits[n-1])) throw Error('Invalid index order');
const rows = order.map(n=>exhibits[n-1]).map(x => {
  const parent=x.partOf, supplement=x.supplement;
  const role=parent?'続き　'+pad(parent)+' → '+pad(x.number):supplement||(x.follows?'つながる問い　'+[x.number,...x.follows].map(pad).join('・'):'');
  const keywords = [x.title,x.description,x.concepts,x.keywords,genres[x.genre],x.id].filter(Boolean).join(' ');
  return `<li class="catalog-row" data-no="${x.number}" data-experiment="${esc(x.href)}" data-genre="${x.genre}" data-level="${x.level}" data-search="${esc(keywords)}" ${parent?'data-parent="'+parent+'"':supplement?'data-supplement="true"':''}><a href="${esc(pageOf(x))}"><span class="serial">${pad(x.number)}</span><span class="q">${role?'<small class="catalog-role">'+esc(role)+'</small>':''}${esc(x.question)}</span><span class="kind">${levels[x.level].name.slice(0,2)}</span><span class="go" aria-hidden="true">↗</span></a><button type="button" class="present" aria-label="展示${pad(x.number)}の問いを映す" title="問いを映す" hidden><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 8V3H8M12 3H18V8M2 12V17H8M12 17H18V12" stroke="currentColor" stroke-width="1.6" fill="none"/></svg></button></li>`;
}).join('\n');
const fields = Object.entries(genres).map(([g,name]) =>
  `<button data-genre="${g}" type="button" aria-pressed="false"><b>${name}</b><span>${exhibits.filter(x=>x.genre===g).length}</span></button>`).join('\n');
const base='https://djnaoyaman.github.io/earthnumber/';
const old = read('exhibits.html');
// SEO-marked heads belong to build-seo.cjs; this generator owns the visible index.
const seoManaged=old.includes('<!-- SEO:START -->');
let schema;
if(!seoManaged){
  schema=JSON.parse(old.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const collection=schema['@graph']?.find(node=>node['@type']==='CollectionPage')||schema;
  const prev=new Map(collection.mainEntity.itemListElement.map(({item,...entry})=>[(item||entry).url,item||entry]));
  collection.mainEntity.numberOfItems=total;
  collection.mainEntity.itemListElement=exhibits.map(x=>{
    const url=base+pageOf(x);
    const data=prev.get(url)||prev.get(base+x.href)||{};
    const {position,...meta}=data;
    return {'@type':'ListItem',position:x.number,item:{...meta,'@type':'LearningResource',name:x.question,url,educationalLevel:levels[x.level].range,about:genres[x.genre],description:meta.description||x.description}};
  });
}
const count=level=>exhibits.filter(x=>x.level===level).length;
const next=old.replace(/exhibits\.html\?page=\d+#results(?=">新作と資料)/, 'exhibits.html?page='+Math.ceil(total/12)+'#results').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,match=>seoManaged?match:'<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>')
  .replace(/<!-- rows -->[\s\S]*?<!-- end rows -->/,()=>'<!-- rows -->\n'+rows+'\n<!-- end rows -->')
  .replace(/<!-- fields -->[\s\S]*?<!-- end fields -->/,()=>'<!-- fields -->\n'+fields+'\n<!-- end fields -->')
  .replace(/(data-total>)\d+/g,(_,p)=>p+total)
  .replace(/(data-count="(basic|advanced)">)\d+/g,(_,p,k)=>p+count(k))
  .replace(/\d+(?=展示を、基本的知識|展示｜Earth Number)/g,String(total));
if ((next.match(/class="catalog-row"/g)||[]).length!==total) throw Error('Incomplete index');
const home=read('index.html');
const updated=home.replace(/\d+の展示(?=をさがす|<\/p>)/g,total+'の展示').replace(/\d+の展示一覧　基本的知識 \d+ ／ 発展的知識 \d+/,total+'の展示一覧　基本的知識 '+count('basic')+' ／ 発展的知識 '+count('advanced'))
  .replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/,(match,raw)=>{
    if(home.includes('<!-- SEO:START -->'))return match;
    const data=JSON.parse(raw);
    const page=data['@graph'].find(node=>node['@type']==='CollectionPage');
    const list=exhibits.map(x=>({
      '@type':'ListItem',position:x.number,item:{'@type':'LearningResource',url:base+pageOf(x),name:x.question,educationalLevel:levels[x.level].range}
    }));
    page.mainEntity={'@type':'ItemList',numberOfItems:total,itemListElement:list};
    return '<script type="application/ld+json">'+JSON.stringify(data).replaceAll('<','\\u003c')+'</script>';
  });
if (process.argv.includes('--check')) {
  if(next!==old || home!==updated) throw Error('Run node scripts/build-exhibits.cjs');
} else {
  fs.writeFileSync(htmlFile,next);
  fs.writeFileSync(path.join(root,'index.html'),updated);
}
console.log({total,basic:count('basic'),advanced:count('advanced')});
