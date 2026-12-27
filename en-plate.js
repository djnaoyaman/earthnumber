/* Keep the existing lab, source, and data controls at their original addresses. */
(() => {
  'use strict';
  if(!window.ENArt || typeof EARTH_CATALOG==='undefined') return;
  const ids=document.currentScript.dataset.items.split(',').map(Number);
  const items=EARTH_CATALOG.exhibits;
  const single=ids.length===1;
  const number=n=>String(n).padStart(3,'0');
  const pageOf=item=>item.page||item.href.split('#')[0];
  const style=window.ENArt.style+`
    :host{display:block;background:#fff;color:#0033ad;text-align:left;max-width:none}
    article{width:min(90%,1280px);margin:auto;min-height:clamp(540px,calc(100svh - 90px),1020px);display:grid;grid-template-rows:auto 1fr auto}
    .line,nav,.links{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
    .line,nav{min-height:60px;font-size:14px}
    .line{border-bottom:1px solid var(--rule);padding:9px 0}
    .links{justify-content:flex-start;gap:18px}
    a,button{color:var(--blue);font:inherit;text-decoration:none;padding:0;background:transparent;border:0;cursor:pointer;min-height:44px;display:inline-flex;align-items:center;justify-content:center;touch-action:manipulation}
    a:hover,button:hover{text-decoration:underline;text-underline-offset:5px}
    a:focus-visible,button:focus-visible{outline:3px solid #000;outline-offset:3px}
    .number{font:600 19px "Instrument Sans",Helvetica,Arial,sans-serif;letter-spacing:.04em;font-variant-numeric:tabular-nums}
    ruby{font-weight:600}rt{font-size:.55em}
    .label{display:inline-flex;align-items:center;gap:12px}
    .send{min-width:4em}
    .share-feedback{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
    .show svg{width:19px;height:19px;margin-right:9px}
    nav{border-top:1px solid var(--rule);padding:10px 0}
    .details{font-weight:600;font-size:15px}
    .detailLink{border-bottom:1px solid var(--blue)}
    .main{text-align:center;align-self:center;padding:clamp(14px,2.6svh,46px) 0}
    h1,h2{font:600 clamp(28px,min(3.3vw,5.2svh),53px)/1.45 Helvetica,Arial,"Yu Gothic",YuGothic,"Noto Sans CJK JP",sans-serif;letter-spacing:.005em;text-wrap:balance;word-break:auto-phrase;max-width:26em;margin:auto}
    .picture{width:min(100%,106svh,1040px);margin:clamp(10px,2.4svh,40px) auto}
    .note{font-size:clamp(16px,min(1.65vw,2.7svh),25px);line-height:1.72;max-width:40em;margin:0 auto 2.4svh;color:#000;text-wrap:balance;overflow-wrap:anywhere}
    .act{font-size:clamp(16px,min(1.5vw,2.5svh),22px);font-weight:600;background:var(--blue);color:#fff;padding:12px 30px;line-height:1.5;min-width:208px;min-height:52px;gap:1em}
    .act:hover{background:var(--pale);color:var(--blue);text-decoration:none}
    .act[aria-pressed=true]{background:#e9f2ff;color:#0033ad}
    .act span{font:500 1.2em Helvetica,Arial}
    @media(max-height:800px) and (min-width:761px){
      .line,nav{padding:3px 0;min-height:50px}
      .main{padding:1.6svh 0}.picture{width:min(100%,95svh);margin:1.4svh auto}
      .note{font-size:clamp(16px,2.5svh,21px);margin-bottom:1.8svh}
      .act{padding:9px 24px;min-height:46px}
    }
    @media(max-width:760px){
      article{width:92%;min-height:clamp(490px,calc(100svh - 108px),820px)}
      .line,nav,.details{font-size:13px;gap:6px;padding:6px 0}
      .main{padding:24px 0}.number{font-size:16px}.label,.links{gap:9px}
      .picture{margin:clamp(24px,4.4svh,42px) auto}
      h1,h2{font-size:clamp(23px,6.3vw,34px);line-height:1.56;letter-spacing:0}
      .note{font-size:16px;line-height:1.8;max-width:28em;margin:0 auto 22px}
      .show svg{width:16px;margin-right:4px}.show .wide{display:none}
      .act{padding:11px 18px;min-width:175px;font-size:16px}
    }
    @media(max-width:399px){nav,.details{font-size:12px}.line{font-size:12px}.label,.links{gap:6px}.number{font-size:14px}}
    @media(max-width:560px){nav.has-experiment{justify-content:center}nav.has-experiment .links{width:100%;justify-content:space-between;gap:6px}}
    @media print{button,.show,nav{display:none}article{min-height:0}.picture{max-width:600px}}
  `;
  const roots=[];
  function plate(n){
    const item=items[n-1];
    if(!item) return;
    const target=single?document.querySelector('body > main'):document.getElementById(item.id);
    if(!target || !window.ENScenes[n]) return;
    const tag=single?'h1':'h2';
    const level=item.level==='basic'?'<ruby>基本的知識<rt>きほんてきちしき</rt></ruby>':'<ruby>発展的知識<rt>はってんてきちしき</rt></ruby>';
    const path='exhibits.html?level='+item.level+'&amp;genre='+item.genre;
    const next=items[n];
    const address=pageOf(item);
    const host=document.createElement('en-plate');
    const root=host.attachShadow({mode:'open'});
    host.dataset.number=n;
    root.innerHTML=`<style>${style}</style>
     <article aria-labelledby="q">
       <div class="line">
         <div class="links"><a class="number" href="${address}" aria-label="展示${number(n)}の専用ページ">${number(n)}</a><a class="label" href="${path}">${level} <span>${EARTH_CATALOG.genres[item.genre]}</span></a></div>
         <div class="links"><button type="button" class="send" aria-label="展示${number(n)}のURLをコピー">共有</button><a class="show" href="exhibits.html?show=${n}" aria-label="展示${number(n)}を教室で映す"><svg aria-hidden="true" viewBox="0 0 20 20"><path d="M2 8V3H8M12 3H18V8M2 12V17H8M12 17H18V12" stroke="currentColor" fill="none" stroke-width="1.6"/></svg><span class="wide">教室で</span>映す</a></div>
         <span class="share-feedback" role="status" aria-live="polite"></span>
       </div>
       <div class="main"><${tag} id="q"></${tag}><div class="picture"></div>
         <p role="status" aria-live="polite" class="note"></p>
         <button type="button" class="act"></button>
       </div>
       <nav aria-label="展示${number(n)}の移動">
         <button type="button" class="details" aria-expanded="false">もっと詳しく・出典 ↓</button>
         <div class="links"><a href="exhibits.html?page=${Math.ceil((EARTH_CATALOG.indexOrder ? EARTH_CATALOG.indexOrder.indexOf(n)+1 : n)/12)}#results">展示一覧</a>
         ${next?'<a class="forward" href="'+pageOf(next)+'">次の展示 '+number(n+1)+' →</a>':'<a href="index.html">地球の数字へ ↗</a>'}</div>
       </nav>
     </article>`;
    const find=q=>root.querySelector(q);
    find('#q').textContent=item.question;
    const send=find('.send'),feedback=find('.share-feedback');
    let shareReset;
    send.onclick=async event=>{
      const url=new URL(address,document.querySelector('link[rel="canonical"]')?.href||location.href).href;
      try{
        await navigator.clipboard.writeText(url);
        if (event?.isTrusted) { try { window.minaTrack?.('share', {method:'copy_link'}); } catch {} }
        send.textContent='コピー済';
        feedback.textContent='展示'+number(n)+'のURLをコピーしました。';
        clearTimeout(shareReset);
        shareReset=setTimeout(()=>{send.textContent='共有';feedback.textContent='';},2300);
      }catch{
        window.prompt('この展示のURLをコピー',url);
      }
    };
    // Dedicated entry pages keep the complete experiment at its established URL.
    if(single && item.page && location.pathname===new URL(item.page,location.href).pathname){
      const experiment=document.createElement('a');
      const source=new URL(item.href,location.href);
      source.searchParams.set('detail',String(n));
      experiment.href=source.href;
      experiment.className='experiment';
      experiment.textContent='本編を動かす ↗';
      find('nav .links').prepend(experiment);
      find('nav').classList.add('has-experiment');
    }
    const button=find('.act'),disclose=find('.details');
    let on=false;
    function paint(){
      const result=window.ENArt.frame(n,on,host);
      if(!result)throw Error('Incomplete exhibit '+n);
      find('.picture').replaceChildren(result.svg);
      find('.note').textContent=result.note;
      button.setAttribute('aria-pressed',String(on));
      button.textContent=on?'もとに戻す':result.action;
      const arrow=document.createElement('span');arrow.setAttribute('aria-hidden','true');arrow.textContent=on?'↺':'→';
      button.append(arrow);
    }
    button.onclick=()=>{on=!on;paint()};
    paint();
    // Add the enhanced reading only when the drawing is available.
    const first=target.firstElementChild;
    target.prepend(host);
    target.classList.add('en-has-plate');
    if(single)document.body.classList.add('en-single');
    const open=(expand,scroll)=>{
      target.classList.toggle('en-unfold',expand);
      disclose.setAttribute('aria-expanded',String(expand));
      disclose.textContent=expand?'詳しい展示を閉じる ↑':'もっと詳しく・出典 ↓';
      if(expand) window.dispatchEvent(new Event('resize'));
      if(scroll)requestAnimationFrame(()=>{
        if(expand && first){
          host.scrollIntoView({block:'end',behavior:'instant'});
          const r=host.getBoundingClientRect();
          window.scrollBy({top:r.bottom-86,behavior:'instant'});
          if(!first.hasAttribute('tabindex'))first.setAttribute('tabindex','-1');
          first.classList.add('en-context');
          first.focus({preventScroll:true});
        }else host.scrollIntoView({block:'start',behavior:'instant'});
      });
    };
    disclose.onclick=()=>open(!target.classList.contains('en-unfold'),true);
    roots.push({n,host,target,open});
  }
  for(const n of ids){try{plate(n)}catch(e){console.warn('Earth Number',n,e)}}
  function focusLink(initial){
    const anchor=document.getElementById(location.hash.slice(1));
    const detail=initial?Number(new URLSearchParams(location.search).get('detail')):0;
    for(const {n,host,target,open} of roots){
      if(detail===n){open(true,true);return;}
      if(anchor===target || (single && anchor?.id===items[n-1].id)){
        if(!single || anchor!==target)host.scrollIntoView({block:'start',behavior:'instant'});
        return;
      }
      if(anchor && target.contains(anchor)){
        open(true,false);requestAnimationFrame(()=>anchor.scrollIntoView({block:'start'}));return;
      }
    }
  }
  focusLink(true);
  window.addEventListener('hashchange',()=>focusLink(false));
})();
