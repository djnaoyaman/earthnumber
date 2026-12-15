// Regenerate the share cards with Node, Playwright, Chromium and sharp.
// CHROME_PATH=/path/to/chrome node scripts/render-og.cjs [001 087 ...]
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('playwright');
const sharp = require('sharp');
const root = path.join(__dirname,'..');
const get = p => fs.readFileSync(path.join(root,p),'utf8');
const catalog = JSON.parse(get('catalog-data.js').replace(/^const EARTH_CATALOG\s*=\s*/,'').replace(/;\s*$/,''));
const out = path.join(root,'assets/og');
const selected = new Set(process.argv.slice(2).map(s=>s.padStart(3,'0')));
const logo = 'data:image/svg+xml;base64,'+Buffer.from(get('assets/earth-number-logo.svg')).toString('base64');
const template = `<!doctype html>
<html lang="ja"><meta charset="utf-8"><style>
:root{--blue:#0033ad;--pale:#e9f2ff;--rule:#dce0e0;background:white;color:var(--blue);font-family:Helvetica,Arial,"Noto Sans CJK JP","Yu Gothic",sans-serif}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;text-align:center}
header{margin:0 54px;height:85px;display:flex;align-items:center;justify-content:space-between;border-bottom:2px solid var(--blue)}
header img{width:180px;margin-left:-15px}
header p{font-size:22px;display:flex;align-items:center;gap:26px;font-weight:500}
header strong{font:600 35px Helvetica,Arial,sans-serif;letter-spacing:.025em;border-left:2px solid var(--blue);padding-left:25px}
h1{font-size:53px;font-weight:700;letter-spacing:-.01em;line-height:1.2;text-align:center;white-space:pre;position:absolute;left:0;width:100%}
.drawing{position:absolute;left:0;width:100%;display:flex;align-items:center;justify-content:center}
footer{position:absolute;left:0;bottom:0;width:100%;height:78px;background:var(--blue);color:white;display:flex;align-items:center;justify-content:center}
footer p{font-size:25px;line-height:1.38;font-weight:500;width:1100px;text-wrap:balance;line-break:strict}
</style>
<header><img alt="Earth Number" src="${logo}"><p><span></span><strong></strong></p></header>
<h1></h1>
<div class="drawing"></div>
<footer><p></p></footer></html>`;

// Semantic breaks keep names, quantities and units together even in a square crop.
const breaks={1:'距離は、',2:'間に、',3:'なら、',4:'下は、',5:'分けると、',6:'なら、',7:'水を',8:'吸収量は、',11:'1時間で、',13:'違うと、',14:'空気を',15:'にしたら、',16:'哺乳類、',17:'生き物は、',18:'生き物、',19:'ごみ、',20:'集めたら、',21:'ちりは、',25:'伸ばしたら、',26:'100年で',27:'表面、',28:'キノコは',29:'アリは、',30:'細菌、',33:'屋根に',34:'潜ると、',35:'登ると、',36:'陸の氷、',37:'地球全体、',42:'満ち欠け、',43:'月は、',44:'なのに、',46:'地軸は、',47:'表面を、',49:'地球は、',50:'基準は、',51:'離れるには、',52:'でも、',56:'加速度は、',57:'分けると、',59:'ごとに、',62:'同じでも、',63:'1秒で、',65:'黒い道。',66:'一日、',67:'100、',68:'同じ。',69:'CO₂は、',71:'集めると、',72:'メタンは、',73:'気温。',74:'熱、',75:'リットル。',78:'津波は、',79:'波、',80:'同じ港、',81:'水、',89:'氷が',90:'なると、',91:'同じ熱で、',92:'何度で、',96:'100 m、',97:'中から、',98:'下ると、',99:'波は、',100:'上がると、',101:'なっても、',103:'中心から、',104:'表面は、',105:'陸は、',106:'浅い海は、',107:'30 cmに、',108:'「1差」は、',109:'岩は',112:'生き物は、',113:'1 mLに、',116:'土と空、',117:'酸素、',118:'どこまで、',119:'いのち、',120:'年齢は、',121:'たび、',122:'なら、',123:'プランクトン、',124:'幅に、',125:'気孔は、',126:'のと',127:'根は、',128:'立つと、',129:'昼、',130:'水、',131:'窒素、',132:'だけで、',133:'水平線は、',134:'距離を、',135:'音は、',136:'なると、',137:'9秒。',138:'ハンマーを',139:'夕焼け、',140:'半分は、',141:'オーロラは、',142:'1秒で',143:'空気は、',144:'のに、',145:'なのに、',146:'のに、',147:'なのに、',148:'またぐと、',149:'影から、',150:'高さから、',151:'のは、',152:'輪は、',153:'のに、',154:'木星は、',155:'夕焼け、',156:'太陽は、',157:'1年は、',158:'春夏秋冬は、',159:'月、',160:'高さ、',161:'谷は、',162:'氷、',163:'すると、',164:'火星では、',165:'砂嵐は、',166:'日食は、',167:'あったと、',168:'ヘリは、',169:'つむじ風。',170:'夕空で、',171:'夕空で、',172:'1年、',173:'水星に、',174:'太陽光は、',175:'黒い点。',176:'輪は、',177:'月は、',178:'間に、',179:'大赤斑は、',180:'噴煙は、',181:'海は、',182:'氷には、',183:'生まれる',184:'湖は、',185:'水蒸気は、',186:'一周。',187:'六角形、',188:'極で、',189:'風、',191:'衝突。',192:'月に、',194:'真北、',195:'富山湾では、',196:'虹に、',197:'遅れた。',198:'顔。',199:'もや、',200:'幅に、',201:'惑星。',202:'数秒で、',203:'太陽は、',205:'月は、',206:'まで、',207:'光、',208:'水星の',209:'引力で、',210:'ぼこりが、',211:'穴。',212:'川」。',213:'km。',214:'は、',215:'衛星、',216:'農地、'};
const items = catalog.exhibits.map(x=>({id:String(x.number).padStart(3,'0'),no:x.number,question:x.question,section:catalog.genres[x.genre],breakAfter:breaks[x.number]}));
const total=catalog.exhibits.length;
const nGenres=Object.keys(catalog.genres).length;
const blue='#0033ad';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
function globe(){
  return `<g stroke="${blue}" fill="none" stroke-width="1.7">
    <circle r="143" cx="360" cy="150"/>
    ${[.38,.7,.91].map(s=>`<ellipse rx="${s*143}" ry="143" cx="360" cy="150"/><ellipse ry="${s*143}" rx="143" cx="360" cy="150"/>`).join('')}
    <path d="M217,150H503M360,7V293"/>
    </g><rect y="89" width="720" height="118" fill="white"/>
    <text x="328" y="187" font-size="130" font-weight="700" letter-spacing="-6">12,742</text>
    <text x="555" y="184" font-size="41">km</text>`;
}
function planet(){
  // One dot per exhibit, using the same projection as the catalog.
  return repeat(total,i=>{
    const z=(i+.5)/total,angle=i*Math.PI*(3-Math.sqrt(5)),rad=135*Math.sqrt(1-z*z);
    return `<circle cx="${190+rad*Math.cos(angle)}" cy="${150+rad*Math.sin(angle)}" r="${(1.8+z*2.55)*135/99}"/>`;
  })+`<text x="525" y="173" font-size="150" font-weight="700" letter-spacing="-6">${total}</text>
      <text x="525" y="249" font-size="32">の展示</text>`;
}
function signature(){
  const sphere=get('assets/earth-number-logo.svg').match(/<g clip-path="url\(#sphere\)">([\s\S]*?)<\/g>/)[1];
  return `<g transform="translate(88 12) scale(1.38)">
    <defs><clipPath id="sphere"><circle cx="100" cy="100" r="88"/></clipPath></defs>
    <g clip-path="url(#sphere)">${sphere}</g></g>
    <text x="489" y="154" font-size="50">宮崎直哉</text>
    <text x="489" y="199" font-size="22">MIYAZAKI Naoya</text>`;
}
items.push(
  {id:'home',section:'地球の数字',tag:'EARTH NUMBER',question:'小さな星。大きな数字。',art:globe(),note:'地球の平均直径は12,742 km。見て、動かして、数字を実感する図鑑。'},
  {id:'exhibits',section:'地球の数字',tag:'INDEX',question:'展示をさがす',art:planet(),note:`ひとつの点が、ひとつの展示。基本と発展、${nGenres}つの分野から探せます。`},
  {id:'author',section:'この図鑑について',tag:'AUTHOR',question:'数字を、実感に。',art:signature(),note:'地球の大きさを、数字だけでなく実感できたら。見て、動かして確かめる図鑑をつくっています。'},
  {id:'discoveries',section:'地球の数字',tag:'032 — 034',no:33,question:'月・雨・水圧を動かす',note:'月はどれだけ遠ざかる？　屋根に雨が1 mm降ったら？　海で水圧はどう変わる？'}
);
const examples={space:152,air:12,water:87,geology:103,matter:5,physics:9,life:16,environment:18};
for(const [genre,name] of Object.entries(catalog.genres)){
  const subset=catalog.exhibits.filter(e=>e.genre===genre);
  const example=subset.find(e=>e.number===examples[genre])??subset[0];
  items.push({id:'genre-'+genre,section:'分野別の展示',tag:String(subset.length)+' 展示',
    question:name,no:example.number,note:'展示'+String(example.number).padStart(3,'0')+'　'+example.question});
}

async function main(){
  fs.mkdirSync(out,{recursive:true});
  const browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});
  try{
    const p=await browser.newPage({viewport:{width:1200,height:630},deviceScaleFactor:1,reducedMotion:'reduce',locale:'ja-JP'});
    await p.route('**/*',r=>r.abort());
    await p.setContent(template);
    for(const file of ['en-art.js',...[1,2,3,4,5,6,7].map(n=>'en-scenes-'+n+'.js')]){
      await p.addScriptTag({content:get(file)});
    }
    await p.evaluate(async()=>{
      await document.fonts.ready;
      await document.images[0].decode();
      const shadow=document.querySelector('.drawing').attachShadow({mode:'open'});
      shadow.innerHTML='<style>'+window.ENArt.style+'</style><div></div>';
    });
    let count=0,max=0;
    for(const item of items){
      if(selected.size&&!selected.has(item.id))continue;
      const issues=await p.evaluate(x=>{
        const $=s=>document.querySelector(s),issues=[];
        const h=$('h1'),caption=$('footer p'),fig=$('.drawing');
        $('header span').textContent=x.section;
        $('header strong').textContent=x.tag||x.id;
        const context=document.createElement('canvas').getContext('2d');
        context.font='700 53px '+getComputedStyle(h).fontFamily;
        const width=s=>context.measureText(s).width;
        const parts=[x.question];
        if(width(x.question)>670&&x.breakAfter&&x.question.includes(x.breakAfter)){
          const at=x.question.lastIndexOf(x.breakAfter)+x.breakAfter.length;
          parts.splice(0,1,x.question.slice(0,at),x.question.slice(at));
        }
        const size=Math.min(56,Math.floor(660*53/Math.max(...parts.map(width))));
        h.style.fontSize=size+'px';
        h.textContent=parts.join('\n');
        h.style.top='99px';
        if(size<42)issues.push('title size '+size+' '+h.innerText);
        const frame=x.no?window.ENArt.frame(x.no,false,fig):null;
        const note=x.note||frame.note;
        const svg=frame?.svg||document.createElementNS('http://www.w3.org/2000/svg','svg');
        if(x.art){
          svg.setAttribute('viewBox','-4 -4 728 308');
          svg.innerHTML=x.art;
        }
        fig.shadowRoot.querySelector('div').replaceChildren(svg);
        const top=h.getBoundingClientRect().bottom+10;
        fig.style.top=top+'px';
        const space=537-top;
        let box=svg.getBBox();
        const scale=Math.min(1.31,space/(box.height+8),820/(box.width+8));
        const w=728*scale,hh=308*scale;
        svg.style.width=w+'px';svg.style.height=hh+'px';
        svg.style.margin='0 auto';
        svg.style.transform='translate('+((360-box.x-box.width/2)*scale)+'px,'+((space-hh)/2+(150-box.y-box.height/2)*scale)+'px)';
        caption.textContent=note;
        let csize=26;
        do{caption.style.fontSize=csize+'px';csize--;}while(caption.offsetHeight>72&&csize>=19);
        if(caption.offsetHeight>72||caption.scrollWidth>caption.clientWidth)issues.push('caption');
        const labels=[...svg.querySelectorAll('text')].map(t=>({...t.getBoundingClientRect().toJSON(),name:t.textContent}));
        for(const [i,a] of labels.entries()){
          if(!a.name.trim())continue;
          if(a.left<35||a.right>1165||a.top<top-4||a.bottom>548)issues.push('bounds '+a.name);
          for(let b of labels.slice(i+1)){
            if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>3&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>7)
              issues.push('overlap '+a.name+' + '+b.name);
          }
        }
        return issues;
      },item);
      if(issues.length)throw Error(item.id+' '+issues.join(', '));
      // Preserve all three color channels exactly while recompressing the raster.
      const bytes=await sharp(await p.screenshot({type:'png'})).png({compressionLevel:9,adaptiveFiltering:false}).toBuffer();
      fs.writeFileSync(path.join(out,item.id+'.png'),bytes);
      count++;max=Math.max(bytes.length,max);
    }
    console.log('Cards:',count,'maximum bytes:',max);
  }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
