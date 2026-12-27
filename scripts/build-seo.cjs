#!/usr/bin/env node
'use strict';
// Static metadata, navigation, sitemap and readable catalog from one source.
// Run after build-discovery.cjs and build-exhibits.cjs. No production runtime.
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const exists=p=>fs.existsSync(path.join(root,p));
const check=process.argv.includes('--check');
const explicitDate=process.argv.find(a=>a.startsWith('--date='))?.slice(7);
const today=explicitDate||new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
if(!/^\d{4}-\d{2}-\d{2}$/.test(today))throw Error('Use --date=YYYY-MM-DD');
const base='https://djnaoyaman.github.io/earthnumber/';
const website=base+'#website',person=base+'author.html#person';
const catalog=JSON.parse(read('catalog-data.js').replace(/^const EARTH_CATALOG\s*=\s*/,'').replace(/;\s*$/,''));
const search=Object.assign({},...['data/search-001.json','data/search-105.json'].map(p=>JSON.parse(read(p))));
const fields=JSON.parse(read('data/fields.json'));
const pageOf=x=>x.page||x.href.split('#')[0];
const canonical=p=>base+(p==='index.html'?'':p);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const unesc=s=>String(s).replace(/&#(x[\da-f]+|\d+);/gi,(_,v)=>String.fromCodePoint(v[0].toLowerCase()==='x'?parseInt(v.slice(1),16):Number(v))).replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&nbsp;',' ').replaceAll('&amp;','&');
const attrs=s=>Object.fromEntries([...s.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(m=>[m[1].toLowerCase(),unesc(m[2]??m[3])]));
const text=s=>unesc(s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'').replace(/<rt\b[^>]*>[\s\S]*?<\/rt>/gi,'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ')).trim();
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const count=l=>catalog.exhibits.filter(x=>x.level===l).length;
const total=catalog.exhibits.length;
if(total!==Object.keys(search).length)throw Error('Search copy must cover the entire catalog');
const byPage=new Map(catalog.exhibits.map(x=>[pageOf(x),x]));
if(byPage.size!==total)throw Error('Each exhibit requires a unique page');
for(const x of catalog.exhibits){if(!exists(pageOf(x)))throw Error('Missing exhibit page '+pageOf(x));if(!search[x.number]?.title||!search[x.number]?.description)throw Error('Missing copy '+x.number);}
const block=(name,content)=>`<!-- ${name}:START -->\n${content}\n<!-- ${name}:END -->`;
const stripBlock=(html,name)=>html.replace(new RegExp('<!-- '+name+':START -->[\\s\\S]*?<!-- '+name+':END -->\\s*','g'),'');
const headOf=h=>h.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1]||'';
const metaOf=(h,key)=>{for(const m of headOf(h).matchAll(/<meta\b[^>]*>/gi)){const a=attrs(m[0]);if((a.name||a.property)===key)return a.content||'';}return '';};
const originalTitle=h=>unesc(headOf(h).match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]||'');
const homes={
 'index.html':{title:`Earth Number｜地球の数字を動かして体感する${total}の展示`,description:`地球の大きさ、月との距離、雨の水量。宇宙・大気・海・生命など${total}の展示を、動く図と数字で体感する科学図鑑です。出典と計算の条件をたどり、基本・発展の2段階と8分野から探せます。`,image:'home',label:'Earth Number',type:'CollectionPage'},
 'exhibits.html':{title:`地球の科学図鑑・展示一覧｜${total}の問いを探す｜Earth Number`,description:`Earth Numberの全${total}展示を、問い・番号・8つの分野から探せます。基本的知識${count('basic')}件、発展的知識${count('advanced')}件。図を動かして比べ、授業では問いを大きく映せます。`,image:'exhibits',label:'展示一覧',type:'CollectionPage'},
 'author.html':{title:'作者と作品について｜Earth Number・宮崎直哉',description:'地球の大きさを、数字だけでなく実感できたら。見て、動かして確かめるEarth Numberの制作意図と、作者・宮崎直哉を紹介します。',image:'author',label:'作者と作品',type:'ProfilePage'},
 'discoveries.html':{title:'月・雨・水圧を動かす3つの展示｜Earth Number',description:'月が1年で遠ざかる距離、雨1 mmを屋根に集めた水の量、海の深さで変わる水圧。3つの図を動かし、数値の条件と出典も確かめられます。',image:'discoveries',label:'月・雨・水圧の展示',type:'CollectionPage'},
 'water.html':{image:'007',label:'地球の水・共有画像と授業の問い'},
 'moon.html':{image:'032',label:'月の距離・共有画像と授業の問い'},
 'rain.html':{image:'033',label:'雨の水量・共有画像と授業の問い'}
};
function info(file,html){
 const exhibit=byPage.get(file);
 if(exhibit){const s=search[exhibit.number];return{...s,title:s.title+'｜Earth Number',image:String(exhibit.number).padStart(3,'0'),label:exhibit.title,exhibit,type:'WebPage'};}
 const genre=Object.keys(fields).find(g=>file==='genre-'+g+'.html');
 if(genre){const list=catalog.exhibits.filter(x=>x.genre===genre);return{title:`${fields[genre][0]}｜${list.length}の展示｜Earth Number`,description:fields[genre][1],image:'genre-'+genre,label:catalog.genres[genre],genre,type:'CollectionPage'};}
 const known=homes[file]||{};
 return{title:originalTitle(html),description:metaOf(html,'description'),image:'home',label:originalTitle(html).split(/[|｜]/)[0].trim(),type:'WebPage',...known};
}
function breadcrumb(file,m){
 if(file==='index.html')return[];
 const trail=[{name:'Earth Number',url:base}];
 if(m.exhibit)trail.push({name:catalog.genres[m.exhibit.genre],url:base+'genre-'+m.exhibit.genre+'.html'});
 else if(m.genre)trail.push({name:'展示一覧',url:base+'exhibits.html'});
 trail.push({name:m.label,url:canonical(file)});
 return trail;
}
function breadcrumbHTML(trail){return trail.length?'<nav class="seo-breadcrumb" aria-label="パンくず"><ol>'+trail.map((x,i)=>'<li>'+(i===trail.length-1?'<span aria-current="page">'+esc(x.name)+'</span>':'<a href="'+esc(x.url===base?'./':x.url.slice(base.length))+'">'+esc(x.name)+'</a>')+'</li>').join('')+'</ol></nav>':'';}
function fieldsHTML(){return '<section class="seo-fields" aria-labelledby="seo-fields-heading"><h2 id="seo-fields-heading">8つの分野から、地球をたどる。</h2><ul>'+Object.entries(catalog.genres).map(([g,n])=>`<li><a href="genre-${g}.html"><span>${catalog.exhibits.filter(x=>x.genre===g).length} 展示</span><strong>${esc(n)} ↗</strong></a></li>`).join('')+'</ul></section>';}
function relatedHTML(m){
 const x=m.exhibit;
 if(!x||x.page||x.reading)return''; // New standalone pages already contain curated related links.
 const list=catalog.exhibits.filter(y=>y.genre===x.genre&&y.number!==x.number);
 const position=list.findIndex(y=>y.number>x.number);
 const from=position<0?Math.max(0,list.length-3):Math.min(position,Math.max(0,list.length-3));
 const connections={37:[5,31,24],41:[42,144,198],42:[41,140,145],175:[208,43,176],208:[175,201,43],53:[52,56,138],110:[108,5,37],168:[143,164,165]};
 const related=connections[x.number]?.map(n=>catalog.exhibits[n-1]) || list.slice(from,from+3);
 return '<aside class="seo-related" aria-labelledby="seo-related-heading"><h2 id="seo-related-heading">'+esc(catalog.genres[x.genre])+'を、もう少し。</h2><ul>'+related.map(y=>`<li><a href="${esc(pageOf(y))}"><span>展示 ${String(y.number).padStart(3,'0')}</span><strong>${esc(y.question)}</strong></a></li>`).join('')+`</ul><p><a href="genre-${x.genre}.html">この分野をすべて見る ↗</a>　制作 <a href="author.html">宮崎直哉</a> ／ Earth Number</p></aside>`;
}
function cleanHead(h){
 return stripBlock(h,'SEO').replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi,'')
 .replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>\s*/gi,'')
 .replace(/<meta\b[^>]*>\s*/gi,t=>{const a=attrs(t),key=a.name||a.property||'';return /^(description|robots|author|keywords|twitter:.*|og:.*)$/.test(key)?'':t;})
 .replace(/<link\b[^>]*>\s*/gi,t=>{const a=attrs(t);return a.rel==='canonical'||(a.rel==='stylesheet'&&a.href?.split('?')[0]==='seo.css')?'':t;});
}
const stateFile='data/seo-state.json';
const oldState=exists(stateFile)?JSON.parse(read(stateFile)):{pages:{}};
const state={version:1,pages:{}};
const outputs=new Map();
const pages=[];
for(const file of fs.readdirSync(root).filter(n=>n.endsWith('.html')).sort()){
 const original=read(file);
 if(file==='404.html'||/\bnoindex\b/.test(metaOf(original,'robots')))continue;
 const m=info(file,original),url=canonical(file),image=base+'assets/og/'+m.image+'.png';
 if(!m.title||!m.description)throw Error('Missing metadata '+file);
 const imagePath='assets/og/'+m.image+'.png';
 if(!exists(imagePath))throw Error('Missing social image '+imagePath);
 const trail=breadcrumb(file,m);
 let html=stripBlock(stripBlock(original,'SEO:NAV'),'SEO:RELATED');
 html=html.replace(/<head\b([^>]*)>([\s\S]*?)<\/head>/i,(_,a,h)=>'<head'+a+'>'+cleanHead(h)+'</head>');
 // Refresh shared navigation code without touching the discovery-owned body.
 if(!m.exhibit?.page&&!m.exhibit?.reading&&!m.genre)html=html.replace(/(<script\b[^>]*\bsrc=["'])(app|catalog|share|en-plate|catalog-data)\.js(?:\?[^"']*)?(["'])/gi,(_,a,name,z)=>a+name+'.js?v='+(['share','catalog','en-plate'].includes(name)?'mina-20261228':['index.html','exhibits.html'].includes(file)?'edition216':'seo-20261215')+z);
 // Preserve historical brand dates; visible catalog counts are current.
 html=html.replace(/全(?:31|34|35|43|52|\d+)展示を見る/g,'全'+total+'展示を見る');
 if(!m.exhibit?.page&&!m.exhibit?.reading&&!m.genre){
  const nav=block('SEO:NAV',breadcrumbHTML(trail));
  if(/<main\b/i.test(html))html=html.replace(/<main\b/i,nav+'\n<main');
 }else{
  // The discovery generator reserves this position outside its owned content.
  html=html.replace(/<!-- DISCOVERY:START -->/,block('SEO:NAV',breadcrumbHTML(trail))+'\n<!-- DISCOVERY:START -->');
 }
 const related=(file==='index.html'||file==='exhibits.html')?fieldsHTML():relatedHTML(m);
 if(related)html=html.replace(/<footer\b/i,block('SEO:RELATED',related)+'\n<footer');
 const fingerprint=sha(html+'\n'+JSON.stringify(m)+'\n'+sha(fs.readFileSync(path.join(root,imagePath))));
 const previous=oldState.pages[file];
 const lastmod=previous?.hash===fingerprint?previous.lastmod:today;
 state.pages[file]={hash:fingerprint,lastmod};
 const imageAlt=m.exhibit?`展示${String(m.exhibit.number).padStart(3,'0')}「${m.exhibit.question}」の問いと比較図。Earth Numberの青い図解。`:m.genre?`${catalog.genres[m.genre]}の展示を紹介する問いと比較図。Earth Number。`:file==='index.html'?'Earth Numberのロゴと、地球の平均直径12,742 kmを示す青い図解。':file==='author.html'?'Earth Numberのロゴと作者・宮崎直哉の名前。':file==='exhibits.html'?`${total}の展示を一つずつ点にした地球と、展示数を示す図。`:m.label+'を紹介するEarth Numberの共有図。';
 const page={'@type':m.type,'@id':url+'#page',url,name:m.title,description:m.description,inLanguage:'ja',isPartOf:{'@id':website},author:{'@id':person},dateModified:lastmod,isAccessibleForFree:true,primaryImageOfPage:{'@id':url+'#image'}};
 const graph=[{'@type':'WebSite','@id':website,url:base,name:'Earth Number',alternateName:'アースナンバー',inLanguage:'ja',creator:{'@id':person}}, {'@type':'Person','@id':person,name:'宮崎直哉',url:base+'author.html'}, {'@type':'ImageObject','@id':url+'#image',url:image,contentUrl:image,width:1200,height:630,caption:imageAlt},page];
 if(trail.length){page.breadcrumb={'@id':url+'#breadcrumb'};graph.push({'@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:trail.map((x,i)=>({'@type':'ListItem',position:i+1,name:x.name,item:x.url}))});}
 const listFor=(items)=>({'@type':'ItemList',numberOfItems:items.length,itemListElement:items.map((x,i)=>({'@type':'ListItem',position:i+1,item:{'@type':'WebPage',url:canonical(pageOf(x)),name:x.question}}))});
 if(m.exhibit){
  page.mainEntity={'@id':url+'#learning-resource'};
  const x=m.exhibit;
  const learning={'@type':'LearningResource','@id':url+'#learning-resource',url,name:x.question,description:m.description,inLanguage:'ja',image:{'@id':url+'#image'},author:{'@id':person},creator:{'@id':person},isPartOf:{'@id':website},mainEntityOfPage:{'@id':url+'#page'},learningResourceType:'インタラクティブな科学展示',educationalLevel:catalog.levels[x.level].name,about:{'@type':'Thing',name:catalog.genres[x.genre]},isAccessibleForFree:true,dateModified:lastmod};
  const sources=[...html.matchAll(/<a\b[^>]*>/gi)].map(z=>attrs(z[0])).filter(a=>/^https:\/\//.test(a.href||'')&&!a.href.startsWith(base)&&(x.page||x.reading||/source|reference|citation/.test(a.class||''))).map(a=>a.href);
  if(sources.length)learning.citation=[...new Set(sources)];
  graph.push(learning);
 }else if(m.genre)page.mainEntity=listFor(catalog.exhibits.filter(x=>x.genre===m.genre));
 else if(file==='exhibits.html')page.mainEntity=listFor(catalog.exhibits);
 else if(file==='discoveries.html')page.mainEntity=listFor(catalog.exhibits.filter(x=>x.number>=32&&x.number<=34));
 else if(file==='index.html')page.mainEntity={'@type':'ItemList',numberOfItems:Object.keys(fields).length,itemListElement:Object.entries(fields).map(([g,v],i)=>({'@type':'ListItem',position:i+1,item:{'@type':'CollectionPage',name:v[0],url:base+'genre-'+g+'.html'}}))};
 else if(file==='author.html')page.mainEntity={'@id':person};
 const tags=[`<title>${esc(m.title)}</title>`,`<meta name="description" content="${esc(m.description)}">`,`<meta name="author" content="宮崎直哉">`,`<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">`,`<link rel="canonical" href="${url}">`,...Object.entries({'og:type':'website','og:site_name':'Earth Number','og:locale':'ja_JP','og:title':m.title,'og:description':m.description,'og:url':url,'og:image':image,'og:image:secure_url':image,'og:image:type':'image/png','og:image:width':'1200','og:image:height':'630','og:image:alt':imageAlt}).map(([k,v])=>`<meta property="${k}" content="${esc(v)}">`),...Object.entries({'twitter:card':'summary_large_image','twitter:title':m.title,'twitter:description':m.description,'twitter:image':image,'twitter:image:alt':imageAlt}).map(([k,v])=>`<meta name="${k}" content="${esc(v)}">`),'<link rel="stylesheet" href="seo.css?v=20261215">','<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')+'</script>'];
 html=html.replace(/<\/head>/i,block('SEO',tags.join('\n'))+'\n</head>');
 outputs.set(file,html);pages.push({file,url,lastmod,m});
}
outputs.set(stateFile,JSON.stringify(state,null,2)+'\n');
outputs.set('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+pages.map(p=>`  <url><loc>${esc(p.url)}</loc><lastmod>${p.lastmod}</lastmod></url>`).join('\n')+'\n</urlset>\n');
const manifest=JSON.parse(read('site.webmanifest'));manifest.description=homes['index.html'].description;outputs.set('site.webmanifest',JSON.stringify(manifest,null,2)+'\n');
const release=JSON.parse(read('release.json'));Object.assign(release,{release:'2026-12-15-edition-216',exhibits:total,basic:count('basic'),advanced:count('advanced'),genres:Object.keys(fields).length,seo:{pages:pages.length,exhibitPages:total,shareCards:fs.readdirSync(path.join(root,'assets/og')).filter(x=>x.endsWith('.png')).length}});outputs.set('release.json',JSON.stringify(release,null,2)+'\n');
const llms=['# Earth Number','',`> 数字から、地球を感じる。${total}の展示を動かして比べる日本語の科学図鑑。`,'','## 主要なページ','',`- [展示一覧](${base}exhibits.html) — 基本的知識${count('basic')}件・発展的知識${count('advanced')}件。分類は編集上の学習目安。`,`- [作者と作品](${base}author.html)`,`- [展示本文のテキスト](${base}llms-full.txt)`,'','## 数字を引用するときに','', '- 対象年、単位、計算条件、推定幅を本文の出典と一緒に確認してください。','- 動く値は表示された条件による計算であり、実況やライブ観測ではありません。','- 地球全体と地殻、元素と鉱物、総質量と回収可能な資源量は区別します。','- 同じサイトの案内を機械でも読めるようにした索引です。',''];
for(const [g,n]of Object.entries(catalog.genres)){
 llms.push(`## [${n}](${base}genre-${g}.html)`,'');
 for(const x of catalog.exhibits.filter(x=>x.genre===g))llms.push(`- [${String(x.number).padStart(3,'0')} ${search[x.number].title}](${canonical(pageOf(x))}) — ${search[x.number].description}`);
 llms.push('');
}
outputs.set('llms.txt',llms.join('\n').trimEnd()+'\n');
// Keep the existing text export accurate; no claim of a special search protocol.
const full=['# Earth Number — 展示本文のテキスト','',`全${total}展示。図と操作は各ページで確認してください。対象年や出典は本文の表記を引き継ぎます。`,''];
for(const x of catalog.exhibits){const html=outputs.get(pageOf(x))||read(pageOf(x));const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1]||html;const science=main.replace(/<!-- SEO:RELATED:START -->[\s\S]*?<!-- SEO:RELATED:END -->/g,'').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'').replace(/<rt\b[^>]*>[\s\S]*?<\/rt>/gi,'').replace(/<\/(?:p|h[1-6]|section|div|li|dl|dd|dt|tr|details|figure)>/gi,'\n').replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi,(_,a,c)=>{const href=attrs(a).href;return text(c)+(href&&/^https?:/.test(href)?' ('+href+')':'');}).replace(/<[^>]+>/g,'');full.push('## '+String(x.number).padStart(3,'0')+' '+x.question,canonical(pageOf(x)),'',unesc(science).split('\n').map(l=>l.replace(/\s+/g,' ').trim()).filter(Boolean).join('\n'),'');}
outputs.set('llms-full.txt',full.join('\n').trimEnd()+'\n');
const changed=[...outputs].filter(([p,v])=>!exists(p)||read(p)!==v);
if(check&&changed.length){console.error('SEO output needs regeneration:',changed.map(x=>x[0]).join(', '));process.exitCode=1;}
else if(!check){for(const[p,v]of changed)fs.writeFileSync(path.join(root,p),v);}
console.log(JSON.stringify({mode:check?'check':'write',pages:pages.length,exhibits:total,genres:Object.keys(fields).length,changed:changed.length}));
