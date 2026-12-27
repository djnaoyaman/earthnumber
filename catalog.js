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
    const question=el.querySelector('.q').lastChild.textContent;
    return {el,level,genre,no:Number(no),question,text:searchText(question+' '+(el.querySelector('.catalog-role')?.textContent||'')+' '+search),link:el.querySelector('a')};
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
    if(n && typeof dialog.showModal==='function' && !dialog.open && rows.some(r=>r.no===n)){
      const list=found.some(r=>r.no===n)?found:rows;
      if(!history.state?.terms && !params.has('page')){
        page=Math.floor(list.findIndex(r=>r.no===n)/size)+1;
        render();
      }
      start(list,n);
    }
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
  $('copy').onclick=async event=>{
    const url=classification().href;
    try {
      await navigator.clipboard.writeText(url);
      if (event?.isTrusted) { try { window.minaTrack?.('share', {method:'copy_link'}); } catch {} }
      $('copied').textContent=field.value?'分類をコピーしました。入力した言葉は含みません。':'分類のURLをコピーしました。';
    } catch { $('copied').textContent='分類のURL　'+url; }
  };
  window.addEventListener('popstate',restore);

  function showModel(no) {
    const picture=$('picture');
    const result=window.ENArt?.frame(no,opened,picture);
    $('model').hidden=!result;
    if(!result) return;
    picture.replaceChildren(result.svg);
    $('note').textContent=result.note;
    $('reveal').textContent=opened?'もとに戻す':result.action;
    $('reveal').setAttribute('aria-pressed',String(opened));
  }
  function slide() {
    const item=sequence[index];
    $('lessonNo').textContent=String(item.no).padStart(3,'0')+'　'+labels.level[item.level]+' ／ '+labels.genre[item.genre];
    $('prompt').textContent=item.question;
    const source=new URL(item.el.dataset.experiment||item.link.href,location.href);
    source.searchParams.set('detail',String(item.no));
    $('visit').href=source.href;
    $('copyQuestion').textContent='この問いを共有';
    const u=classification();
    u.searchParams.set('show',String(item.no));
    try{history.replaceState({terms:field.value,page},'',u.href)}catch{}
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
  $('copyQuestion').onclick=async event=>{
    const u=new URL(sequence[index].link.getAttribute('href'),document.querySelector('link[rel="canonical"]')?.href||location.href);
    u.search='';u.hash='';
    try {
      await navigator.clipboard.writeText(u.href);
      if (event?.isTrusted) { try { window.minaTrack?.('share', {method:'copy_link'}); } catch {} }
      $('copyQuestion').textContent='コピーしました';
    } catch { window.prompt('この問いのURL',u.href); }
  };
  dialog.addEventListener('close',()=>{if(!dialog.open)save()});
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
      if(e.code==='KeyR' && !e.ctrlKey && !e.metaKey && !e.altKey){e.preventDefault();if(!$('model').hidden)$('reveal').click();}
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
