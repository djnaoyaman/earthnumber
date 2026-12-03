'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const chapters=[['distance','惑星との距離','SPACE'],['motion','宇宙を進む速さ','MOTION'],['atmosphere','大気の薄さ','ATMOSPHERE'],['inside','地球の内側','BELOW OUR FEET'],['elements','地球をつくる元素','ELEMENTS'],['time','45.4億年の時計','DEEP TIME'],['water','すべての水を一滴に','WATER'],['cycles','森林と炭素の循環','LIVING PLANET']];
function renderMenu(){const c=EARTH_CATALOG;$('#menuLinks').innerHTML=Object.entries(c.levels).map(([level,l])=>`<section class="menu-level-group"><h2>${l.name}<small>${l.range}</small></h2>${Object.entries(c.genres).map(([genre,g])=>{let es=c.exhibits.filter(e=>e.level===level&&e.genre===genre);return es.length?`<section class="menu-category"><h3>${g}</h3><div class="menu-category-links">${es.map(e=>`<a href="${e.href}" data-search="${[e.title,e.description,e.concepts,g,l.name].join(' ').toLowerCase()}"><span>${String(e.number).padStart(2,'0')}</span>${e.title} ↗</a>`).join('')}</div></section>`:''}).join('')}</section>`).join('');$('#menuLinks').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>toggleMenu(false)));}

let menuReturnFocus=null,menuPreviousOverflow='',menuBackground=[];
function toggleMenu(open){
  const menu=$('#menu');
  if(open===!menu.hidden)return;
  if(open){
    menuReturnFocus=document.activeElement;menuPreviousOverflow=document.body.style.overflow;
    menuBackground=[...document.body.children].filter(e=>e!==menu&&!['SCRIPT','STYLE'].includes(e.tagName)).map(e=>[e,e.inert]);
    menuBackground.forEach(([e])=>e.inert=true);menu.hidden=false;document.body.style.overflow='hidden';$('#menuSearch').focus();
  }else{
    menu.hidden=true;document.body.style.overflow=menuPreviousOverflow;menuBackground.forEach(([e,was])=>e.inert=was);menuBackground=[];
    (menuReturnFocus?.isConnected?menuReturnFocus:$('#menuBtn')).focus({preventScroll:true});
  }
  $('#menuBtn').setAttribute('aria-expanded',String(open));
}
$('#menuBtn').onclick=()=>toggleMenu(true);$('#closeMenu').onclick=()=>toggleMenu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#menu').hidden){e.preventDefault();toggleMenu(false)}});
$('#menu').addEventListener('keydown',e=>{
  if(e.key!=='Tab')return;
  const els=[...$('#menu').querySelectorAll('button,a,input')].filter(e=>!e.disabled&&!e.closest('[hidden]'));
  const first=els[0],last=els.at(-1);
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
});
function filterMenu(){
  const query=$('#menuSearch').value.trim().normalize('NFKC').toLocaleLowerCase();let count=0;
  $$('#menuLinks a').forEach(a=>{a.hidden=!!query&&!a.dataset.search.normalize('NFKC').includes(query);if(!a.hidden)count++});
  $$('#menuLinks .menu-category').forEach(g=>g.hidden=![...g.querySelectorAll('a')].some(a=>!a.hidden));
  $$('#menuLinks .menu-level-group').forEach(g=>g.hidden=![...g.querySelectorAll('a')].some(a=>!a.hidden));
  $('#menuSearchCount').textContent=count+' / 34 の展示';$('#menuEmpty').hidden=count!==0;
}
$('#menuSearch').addEventListener('input',filterMenu);$('#clearMenuSearch').onclick=()=>{$('#menuSearch').value='';filterMenu();$('#menuSearch').focus()};
$('#menu').addEventListener('click',e=>{if(e.target.closest('a'))toggleMenu(false)});
const {planets,initialPlanetIndex}=orbitDistance;let planetIndex=initialPlanetIndex;
$('#planetButtons').innerHTML=planets.map((p,i)=>`<button data-planet="${i}" aria-pressed="${i===initialPlanetIndex}" class="${i===initialPlanetIndex?'active':''}">${p[0]}</button>`).join('');
function updateDistance(){
  const deg=+$('#phase').value, result=orbitDistance.readout(planetIndex,deg);
  $('#destEn').textContent=result.name;
  $('#distanceNum').textContent=result.distance;
  $('#lightTime').textContent=result.lightTime;
  $('#phaseLabel').textContent=result.phaseLabel;
  $('#orbit').innerHTML=orbitDistance.diagram(planetIndex,deg);
  $$('[data-planet]').forEach((b,i)=>{b.classList.toggle('active',i===planetIndex);b.setAttribute('aria-pressed',i===planetIndex)});
}
$$('[data-planet]').forEach(b=>b.onclick=()=>{planetIndex=+b.dataset.planet;updateDistance()});$('#phase').oninput=updateDistance;updateDistance();
let start=performance.now(),motionSpeed=29.78;
$$('[data-speed]').forEach(b=>b.onclick=()=>{motionSpeed=+b.dataset.speed;start=performance.now();$$('[data-speed]').forEach(x=>x.classList.toggle('active',x===b));$('#speedValue').textContent=b.dataset.speed;$('#speedText').textContent=motionSpeed===.4651?'赤道上の地表が地軸のまわりを回る速さ':motionSpeed===29.78?'太陽を基準にした地球の平均公転速度':'銀河中心を基準にした太陽系の公転速度（概数）'});$('#resetMotion').onclick=()=>start=performance.now();
setInterval(()=>{if(window.reviewMotionTick)window.reviewMotionTick()},100);
$('#earthSize').oninput=()=>{let cm=+$('#earthSize').value;$('#sizeLabel').textContent=cm+' cm';$('#airNum').textContent=(cm*10*50/12742).toFixed(2)};
const layers=[['地殻','厚さ 約5–70 km','海洋地殻は薄く、大陸地殻は厚い。足元の固い外皮。図では代表値35 kmで描画。',26],['マントル','地表から約2,900 kmまで','ほとんどは固体の岩石。長い時間をかけて流動し、地球内部の熱を運ぶ。',90],['外核','深さ 約2,900–5,150 km','主に鉄の合金からなる液体の層。内部の流れは地球の磁場に関わる。',160],['内核','深さ 約5,150 kmから中心まで','非常に高い圧力のもとで固体となった、主に鉄の合金。',225]];
$('#layerButtons').innerHTML=layers.map((l,i)=>`<button data-layer="${i}" class="${i===0?'active':''}">${l[0]}</button>`).join('');function setLayer(i){const l=layers[i];$('#layerInfo').innerHTML=`<b>${l[1]}</b>${l[2]}`;$('#layerMarker').setAttribute('cy',l[3]);$$('[data-layer]').forEach((b,k)=>b.classList.toggle('active',i===k))}$$('[data-layer]').forEach(b=>b.onclick=()=>setLayer(+b.dataset.layer));setLayer(0);
const elements=[['Fe','鉄',32,'#e6ecda'],['O','酸素',30,'#c5dd6d'],['Si','ケイ素',15,'#f8794e'],['Mg','マグネシウム',14,'#b3c4a2'],['＋','その他',9,'#818978']];$('#elementBlocks').innerHTML=elements.map((e,i)=>`<button data-element="${i}" style="flex:${e[2]};background:${e[3]};color:#191c17" aria-label="${e[1]} 約${e[2]}パーセント">${e[0]}<small>${e[2]}%</small><em>${e[1]}</em></button>`).join('');$$('[data-element]').forEach(b=>b.onclick=()=>{const e=elements[+b.dataset.element];$('#elementNum').textContent=e[2];$('#elementInfo').innerHTML=`${e[0]} — ${e[1]}<br>地球全体の質量に占める推定割合。`;$$('[data-element]').forEach(x=>x.classList.toggle('selected',x===b))});
const events=[['地球の誕生',4.54e9,'約45.4億年前'],['生命の証拠',3.5e9,'約35億年前'],['海の生き物が増えた時代',539e6,'約5億3,900万年前'],['鳥以外の恐竜が絶滅',66e6,'約6,600万年前'],['今の私たちと同じ種類の人',300000,'約30万年前'],['現在',0,'いま、この瞬間']];$('#timeButtons').innerHTML=events.map((e,i)=>`<button data-event="${i}" class="${i===4?'active':''}">${e[0]}</button>`).join('');function setTime(i){const e=events[i],s=(1-e[1]/4.54e9)*86400;let h=Math.floor(s/3600),m=Math.floor(s%3600/60),sec=(s%60).toFixed(1).padStart(4,'0');$('#clock').innerHTML=`${String(h).padStart(2,'0')}<span>:</span>${String(m).padStart(2,'0')}<span>:</span>${sec}`;$('#timeTitle').textContent=e[0];$('#timeAge').textContent=e[2];$('#timeProgress').style.width=(s/864)+'%';$('#timeDot').style.left=(s/864)+'%';$$('[data-event]').forEach((b,k)=>b.classList.toggle('active',k===i))}$$('[data-event]').forEach(b=>b.onclick=()=>setTime(+b.dataset.event));setTime(4);
const waters=[[1385,'全水量','海、氷、地下水、川、大気中の水まで。<br>地球上のすべての水を球にすると。'],[272.8,'液体の淡水','地下水や湖、川などにある、こおっていない淡水。<br>氷河や氷床はふくみません。'],[56.2,'湖と川の淡水','淡水のうち、湖と川にある水。<br>氷や地下水を除いた、ごく一部。']];$$('[data-water]').forEach(b=>b.onclick=()=>{const w=waters[+b.dataset.water];$('#waterNum').textContent=w[0].toLocaleString('en-US');$('#waterSphere').style.width=`calc(var(--earth-d)*${w[0]/12742})`;$('#waterSphereLabel').textContent=w[1];$('#waterText').innerHTML=w[2];$$('[data-water]').forEach(x=>{const selected=x===b;x.classList.toggle('active',selected);x.setAttribute('aria-pressed',String(selected))})});
$('#forestGrid').innerHTML='<span></span>'.repeat(120);$('#forestSeconds').oninput=()=>{const s=+$('#forestSeconds').value,n=4.12e6*10000/(365.25*86400)*s/46755;$('#forestLabel').textContent=s+'秒';$('#forestDomes').textContent=n.toFixed(1);$$('#forestGrid span').forEach((x,i)=>x.classList.toggle('lost',i<Math.min(120,Math.ceil(n))))};$('#forestSeconds').oninput();
function refreshSources(){const links=$$('.exhibit .source');$('#sourceList').innerHTML=links.map(a=>`<li><a href="${a.href}" target="_blank" rel="noopener">${a.textContent}</a></li>`).join('')+'<li>各模型の値は本文に示した式・前提に基づいて計算。惑星距離は余弦定理、水球は直径比、地球模型上の寸法は平均直径12,742 kmとの比。表示は四捨五入。</li>'}
renderMenu();refreshSources();
let progressPending=false;window.addEventListener('scroll',()=>{if(progressPending)return;progressPending=true;requestAnimationFrame(()=>{$('#scrollProgress').style.width=(scrollY/(document.documentElement.scrollHeight-innerHeight)*100)+'%';progressPending=false})},{passive:true});
