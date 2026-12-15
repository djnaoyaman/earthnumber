'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const size = 12;
  const normalize = value => value.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g, ch=>String.fromCharCode(ch.charCodeAt(0)-96));
  const readings = {
    '月':'つき','水':'みず','雨':'あめ','海':'うみ','湖':'みずうみ','鉄':'てつ','金':'きん','空':'そら','太陽':'たいよう',
    '地球':'ちきゅう','宇宙':'うちゅう','火星':'かせい','水星':'すいせい','木星':'もくせい','土星':'どせい','金星':'きんせい',
    '惑星':'わくせい','星':'ほし','光':'ひかり','雪':'ゆき','氷':'こおり','雲':'くも','虹':'にじ','風':'かぜ','雷':'かみなり',
    '水圧':'すいあつ','気圧':'きあつ','大気':'たいき','空気':'くうき','地震':'じしん','地層':'ちそう','津波':'つなみ','山':'やま',
    '温度':'おんど','深さ':'ふかさ','時間':'じかん','速さ':'はやさ','距離':'きょり','面積':'めんせき','体積':'たいせき',
    '酸素':'さんそ','炭素':'たんそ','元素':'げんそ','音':'おと','動物':'どうぶつ','人':'ひと','赤血球':'せっけっきゅう',
    '生き物':'いきもの','生物':'せいぶつ','生命':'せいめい','植物':'しょくぶつ','細胞':'さいぼう','地下':'ちか','磁石':'じしゃく',
    '二酸化炭素':'にさんかたんそ co2','細菌':'さいきん','満月':'まんげつ','日食':'にっしょく','月食':'げっしょく','砂嵐':'すなあらし'
  };
  function searchText(text) {
    let kana = Object.entries(readings).filter(([word])=>text.includes(word)).map(([,v])=>v).join(' ');
    return normalize(text+' '+kana);
  }
  function matches(row,terms) {
    return terms.every(t=>/^(?:#|no\.?|第)?[0-9]+(?:番)?$/.test(t)
      ? row.no===Number(t.replace(/\D/g,'')) : row.text.includes(t));
  }
  const labels = {level:{all:'すべて',basic:'基本的知識',advanced:'発展的知識'},genre:{}};
  const filters = all('#catalogFilters button[data-level], #catalogFilters button[data-genre]');
  for (const b of filters) if (b.dataset.genre) labels.genre[b.dataset.genre] = b.firstChild.textContent.trim();
  const rows = all('.catalog-row').map(el=>{
    const {level,genre,no,search}=el.dataset;
    const question=el.querySelector('.q').textContent;
    return {el,level,genre,no:Number(no),question,text:searchText(question+' '+search),link:el.querySelector('a')};
  });
  const field=$('catalogSearch'), dialog=$('stage');
  let level='all',genre='all',page=1,found=[],sequence=[],index=0,opened=false;
  const dots = rows.map((row,i)=>{
    // Equal surface area per sample on a visible hemisphere, projected orthographically.
    const rank=i%2===0?i/2:rows.length-1-(i-1)/2;
    const z=(rank+.5)/rows.length, angle=rank*Math.PI*(3-Math.sqrt(5));
    const radius=99*Math.sqrt(1-z*z);
    const dot=document.createElementNS('http://www.w3.org/2000/svg','circle');
    dot.setAttribute('cx',(radius*Math.cos(angle)).toFixed(2));
    dot.setAttribute('cy',(radius*Math.sin(angle)).toFixed(2));
    dot.setAttribute('r',(1.8+z*2.55).toFixed(2));
    $('planet').append(dot);
    for(const [event,on] of [['mouseenter',true],['mouseleave',false],['focusin',true],['focusout',false]]) {
      row.el.addEventListener(event,()=>dot.classList.toggle('pin',on));
    }
    return dot;
  });
  function classification() {
    const url=new URL(location.href);
    url.search='';url.hash='';
    if(level!=='all') url.searchParams.set('level',level);
    if(genre!=='all') url.searchParams.set('genre',genre);
    return url;
  }
  function save() {
    const u=classification();
    if(location.hash==='#classification' || location.hash==='#results') u.hash=location.hash;
    if(page>1 && !field.value.trim()) u.searchParams.set('page',page);
    // Search stays in this history entry, out of shared URLs.
    try { history.replaceState({terms:field.value,page},'',u.href); } catch {}
  }
  function render(jump=false) {
    const terms=normalize(field.value).trim().split(/\s+/).filter(Boolean);
    const candidates=rows.filter(row=>matches(row,terms));
    const inLevel=r=>level==='all'||r.level===level;
    const inGenre=r=>genre==='all'||r.genre===genre;
    found=candidates.filter(r=>inLevel(r)&&inGenre(r));
    const hits=new Set(found);
    const pages=Math.max(1,Math.ceil(found.length/size));
    page=Math.min(pages,Math.max(1,Math.floor(Number(page))||1));
    const start=(page-1)*size,end=Math.min(start+size,found.length);
    const visible=new Set(found.slice(start,end));
    rows.forEach((r,i)=>{
      r.el.hidden=!visible.has(r);
      r.el.classList.toggle('match',hits.has(r));
      dots[i].classList.toggle('out',!hits.has(r));
      dots[i].classList.remove('pin');
    });
    for(const b of filters) {
      const k=b.dataset.level?'level':'genre',key=b.dataset[k];
      b.setAttribute('aria-pressed',String(key===(k==='level'?level:genre)));
      b.querySelector('span').textContent=candidates.filter(r=>(k==='level'?inGenre(r):inLevel(r))&&(key==='all'||r[k]===key)).length;
    }
    $('hits').textContent=found.length;
    $('genreName').textContent=genre==='all'?'分野':'分野　'+labels.genre[genre];
    $('fold').textContent=(genre==='all'?'分野を選ぶ':labels.genre[genre])+($('fold').getAttribute('aria-expanded')==='true'?' −':' ＋');
    $('copied').textContent='';
    $('resultTitle').textContent=[level==='all'?'':labels.level[level],genre==='all'?'':labels.genre[genre]].filter(Boolean).join(' ／ ') || (terms.length?'検索結果':'すべての展示');
    $('catalogCount').textContent=found.length?(start+1)+'–'+end+' ／ '+found.length+' 件':'0 件';
    $('catalogEmpty').hidden=found.length>0;
    $('pages').hidden=pages<=1;
    $('prev').disabled=page===1;$('next').disabled=page===pages;
    const pick=$('page');pick.replaceChildren();
    for(let i=1;i<=pages;i++) pick.add(new Option(i+' / '+pages,String(i),false,i===page));
    save();
    if(jump){$('results').focus({preventScroll:true});$('results').scrollIntoView({block:'start'});}
  }
  function restore() {
    const params=new URLSearchParams(location.search);
    const valid=k=>Object.hasOwn(labels[k],params.get(k))?params.get(k):'all';
    level=valid('level');genre=valid('genre');
    field.value=(params.get('q')||history.state?.terms||'').slice(0,100);
    page=params.get('page')||history.state?.page||1;
    render();
    const n=Number(params.get('show'));
    if(n && typeof dialog.showModal==='function' && !dialog.open && rows.some(r=>r.no===n)) start(rows,n);
  }
  function reset() {level=genre='all';field.value='';page=1;render();field.focus();}
  $('catalogFilters').addEventListener('submit',e=>{e.preventDefault();render(true);});
  filters.forEach(b=>b.addEventListener('click',()=>{
    if(b.dataset.level) level=b.dataset.level;
    if(b.dataset.genre) genre=b.dataset.genre;
    page=1;render();
  }));
  field.addEventListener('input',()=>{page=1;render();});
  $('resetFilters').onclick=$('clearAll').onclick=reset;
  $('prev').onclick=()=>{page--;render(true);};
  $('next').onclick=()=>{page++;render(true);};
  $('page').onchange=e=>{page=Number(e.target.value);render(true);};
  $('jump').onclick=()=>render(true);
  $('copy').onclick=async()=>{
    const url=classification().href;
    try {
      await navigator.clipboard.writeText(url);
      $('copied').textContent=field.value?'分類をコピーしました。入力した言葉は含みません。':'分類のURLをコピーしました。';
    } catch { $('copied').textContent='分類のURL　'+url; }
  };
  window.addEventListener('popstate',restore);

  function showModel(no) {
    const on=opened;
    let picture='',note='',action='';
    const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+t+'</text>';
    const circle=(x,y,r,fill,cls='')=>'<circle class="'+cls+'" cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>';
    const blue='#0033ad',pale='#e9f2ff';
    if(no===33) {
      picture=Array.from({length:100},(_,i)=>{
        const x=191+i%10*22,y=2+Math.floor(i/10)*22;
        return '<rect x="'+x+'" y="'+y+'" width="19" height="19" fill="'+pale+'"/>'+
          (on||i===0?'<rect class="grow" style="animation-delay:'+i*4+'ms" x="'+x+'" y="'+y+'" width="19" height="19" fill="'+blue+'"/>':'');
      }).join('');
      note=on?'100 L。1 Lが100マスぶん。雨をすべて集めたときの量です。':'1マスは1 m²。雨が1 mm降ると、青い1マスで1 L。';
      action='屋根全体に雨を降らせる';
    } else if(no===87) {
      const values=on?[12100,23000]:[82100,31500];
      const unit=on?' km³':' km²';
      values.forEach((n,i)=>{
        const x=i?442:158,r=83*Math.sqrt(n/Math.max(...values));
        picture+=circle(x,87,r,blue,'appear')+label(x,202,i?'バイカル湖':'スペリオル湖');
      });
      note=(on?'水量':'水面の広さ')+'　スペリオル湖 '+values[0].toLocaleString('ja-JP')+unit+' ／ バイカル湖 '+values[1].toLocaleString('ja-JP')+unit+'。円の面積で比べます。';
      action='水量に切り替える';
    } else if(no===13) {
      picture=circle(155,90,2.65,blue)+circle(445,90,on?2.65*Math.sqrt(1000):2.65,blue,'appear')+
        label(155,204,'M6')+label(445,204,on?'M8':'M6');
      note=on?'約1,000倍。円の面積は放出エネルギーの比です。震度は地点ごとの揺れの強さを表します。':'同じM6の地震を二つ。右だけM8にすると、円の面積はどうなる？';
      action='右をM8にする';
    } else if(no===208) {
      picture=circle(179,109,105,pale)+circle(215,93,105/190,'#000');
      if(on) picture+='<path d="M217 93L360 60" fill="none" stroke="currentColor"/>'+circle(440,106,90,pale,'appear')+circle(440,106,105/190*20,'#000','appear')+label(440,221,'20倍');
      note=on?'右は黒い点の周りを20倍に拡大。見かけの直径は、太陽の約190分の1です。':'淡い青の円は太陽の模式図です。画面の中で黒い点を探そう。';
      action='黒い点を拡大する';
    }
    $('model').hidden=!picture;
    $('picture').innerHTML=picture?'<svg viewBox="0 0 600 234" aria-hidden="true">'+picture+'</svg>':'';
    $('note').textContent=note;
    $('reveal').textContent=on?'もとに戻す':action;
  }
  function slide() {
    const item=sequence[index];
    $('lessonNo').textContent=String(item.no).padStart(3,'0')+'　'+labels.level[item.level]+' ／ '+labels.genre[item.genre];
    $('prompt').textContent=item.question;
    $('visit').href=item.link.href;
    $('before').disabled=index===0;
    $('after').disabled=index===sequence.length-1;
    opened=false;showModel(item.no);dialog.scrollTop=0;
  }
  function start(list,no){
    sequence=list;index=list.findIndex(item=>item.no===no);
    if(index<0) return;
    slide();dialog.showModal();
  }
  function move(step) {
    if(sequence[index+step]){index+=step;slide();}
  }
  if(typeof dialog.showModal==='function') {
    rows.forEach(r=>{
      const b=r.el.querySelector('.present'); b.hidden=false;
      b.onclick=()=>start(found,r.no);
    });
    const examples=all('[data-example]');
    const shortlist=examples.map(b=>rows.find(r=>r.no===Number(b.dataset.example)));
    examples.forEach(b=>b.onclick=()=>start(shortlist,Number(b.dataset.example)));
    $('lesson').hidden=false;
    $('dismiss').onclick=()=>dialog.close();
    $('reveal').onclick=()=>{opened=!opened;showModel(sequence[index].no);};
    $('before').onclick=()=>move(-1);$('after').onclick=()=>move(1);
    dialog.onkeydown=e=>{
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);}
    };
  }
  $('kana').hidden=false;
  $('kana').onclick=()=>{
    const on=document.body.classList.toggle('readings');
    $('kana').setAttribute('aria-pressed',String(on));
  };
  $('fold').onclick=()=>{
    const collapsed=$('genreFilters').classList.toggle('folded');
    $('fold').setAttribute('aria-expanded',String(!collapsed));
    $('fold').textContent=(genre==='all'?'分野を選ぶ':labels.genre[genre])+(collapsed?' ＋':' −');
  };
  restore();
  $('catalogFilters').hidden=false;
  $('pointKey').hidden=false;
})();
