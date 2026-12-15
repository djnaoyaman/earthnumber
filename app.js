'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const chapters=[['distance','惑星との距離','SPACE'],['motion','宇宙を進む速さ','MOTION'],['atmosphere','大気の薄さ','ATMOSPHERE'],['inside','地球の内側','BELOW OUR FEET'],['elements','地球をつくる元素','ELEMENTS'],['time','45.4億年の時計','DEEP TIME'],['water','すべての水を一滴に','WATER'],['cycles','森林と炭素の循環','LIVING PLANET']];
function renderMenu(){const c=EARTH_CATALOG;$('#menuLinks').innerHTML=Object.entries(c.levels).map(([level,l])=>`<section class="menu-level-group"><h2>${l.name}<small>${l.range}</small></h2>${Object.entries(c.genres).map(([genre,g])=>{let es=(c.indexOrder||c.exhibits.map(e=>e.number)).map(n=>c.exhibits[n-1]).filter(e=>e.level===level&&e.genre===genre);return es.length?`<section class="menu-category"><h3>${g}</h3><div class="menu-category-links">${es.map(e=>`<a href="${e.page||e.href.split('#')[0]}" data-search="${[e.title,e.description,e.concepts,e.keywords,e.question,String(e.number).padStart(3,'0'),g,l.name].join(' ').toLowerCase()}"><span>${String(e.number).padStart(3,'0')}</span>${e.supplement ? e.supplement+'　' : e.partOf ? '↳ ' : ''}${e.question || e.title} ↗</a>`).join('')}</div></section>`:''}).join('')}</section>`).join('');$('#menuLinks').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>toggleMenu(false)));}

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
  $('#menuSearchCount').textContent=count+' / '+EARTH_CATALOG.exhibits.length+' の展示';$('#menuEmpty').hidden=count!==0;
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
  $('#phase').setAttribute('aria-valuetext', result.phaseLabel);
  $('#orbit').innerHTML=orbitDistance.diagram(planetIndex,deg);
  $$('[data-planet]').forEach((b,i)=>{b.classList.toggle('active',i===planetIndex);b.setAttribute('aria-pressed',i===planetIndex)});
}
$$('[data-planet]').forEach(b=>b.onclick=()=>{planetIndex=+b.dataset.planet;updateDistance()});$('#phase').oninput=updateDistance;updateDistance();
$$('#distance [data-orbit-control]').forEach(el => el.hidden = false);
const earthSizeControl = $('#earthSize');
function updateAtmosphereThickness(){
  const cm = earthSizeControl.valueAsNumber;
  const size = cm + ' cm';
  $('#sizeLabel').textContent = size;
  earthSizeControl.setAttribute('aria-valuetext', size);
  $('#airNum').textContent = (cm * 10 * 50 / 12742).toFixed(2);
}
updateAtmosphereThickness();
earthSizeControl.addEventListener('input', updateAtmosphereThickness);
earthSizeControl.disabled = false;
const layers=[["地殻（外側の岩の層）","海の下は約5 km・陸の下は平均約30 km","場所で厚さが変わる岩の層。この図では厚さ35 kmの例を描いています。",25.62],["マントル","地殻の下から深さ約2,900 kmまで","ほとんどが固体の岩石。長い時間をかけて、ゆっくり流れるように変形します。",90],["外核（外側の核）","深さ約2,900〜5,150 km","主に鉄を含む液体の層。液体の動きが地球の磁場に関わります。",160],["内核（中心の核）","深さ約5,150 kmから中心まで","高い圧力のもとで固体になっている、主に鉄からなる層です。",225]];
$('#layerButtons').innerHTML=layers.map((l,i)=>`<button type="button" data-layer="${i}" class="${i===0?'active':''}" aria-pressed="${i===0}">${l[0]}</button>`).join('');function setLayer(i){const l=layers[i];$('#layerInfo').innerHTML=`<b>${l[1]}</b>${l[2]}`;$('#layerMarker').setAttribute('cy',l[3]);$$('#layerButtons button[data-layer]').forEach((b,k)=>{b.classList.toggle('active',i===k);b.setAttribute('aria-pressed',String(i===k))})}$$('#layerButtons button[data-layer]').forEach(b=>b.onclick=()=>setLayer(+b.dataset.layer));setLayer(0);
const elementOptions = [...document.querySelectorAll('#elementBlocks button[data-element]')];
elementOptions.forEach(button => {
  button.disabled = false;
  button.addEventListener('click', () => {
    elementOptions.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
    const name = button.dataset.elementName;
    const percent = parseInt(button.querySelector('.element-pct').textContent, 10);
    $('#elementNum').textContent = percent;
    $('#elementInfo').textContent = name + '：地球を100 kgとすると、約' + percent + ' kg分。' + button.dataset.elementDetail;
    $('#elementAnnounce').textContent = name + '、約' + percent + 'パーセント。';
  });
});
const timeButtons = [...document.querySelectorAll('#timeButtons button[data-event]')];
const timeEarthAge = Number(timeButtons[0]?.dataset.ageYears);
function renderEarthTime(button) {
  const f = 1 - Number(button.dataset.ageYears) / timeEarthAge;
  const s = Math.round(f * 86400);
  const result = [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(n => String(n).padStart(2, '0')).join(':');
  const title = button.dataset.eventTitle, age = button.dataset.eventAge;
  $('#clock').innerHTML = result.split(':').join('<span>:</span>');
  $('#timeTitle').textContent = title;
  $('#timeAge').textContent = age;
  $('#timeAnnounce').textContent = title + '、' + age + '。この時計で' + result + '。';
  $('#timeProgress').style.width = (f * 100) + '%';
  $('#timeDot').style.left = (f * 100) + '%';
  $('#dayArc').setAttribute('stroke-dasharray', (f * 100) + ' 101');
  $('#clockHand').style.transform = 'rotate(' + (f * 360) + 'deg)';
  timeButtons.forEach(el => {
    el.classList.toggle('active', el === button);
    el.setAttribute('aria-pressed', String(el === button));
  });
}
timeButtons.forEach(button => {
  button.disabled = false;
  button.addEventListener('click', () => renderEarthTime(button));
});
$('#forestGrid').innerHTML='<span></span>'.repeat(120);$('#forestSeconds').oninput=()=>{const s=+$('#forestSeconds').value,n=4.12e6*10000/(365.25*86400)*s/46755;$('#forestLabel').textContent=s+'秒';$('#forestDomes').textContent=n.toFixed(1);$$('#forestGrid span').forEach((x,i)=>x.classList.toggle('lost',i<Math.min(120,Math.ceil(n))))};$('#forestSeconds').oninput();
function refreshSources(){const links=$$('.exhibit .source');$('#sourceList').innerHTML=links.map(a=>`<li><a href="${a.href}" target="_blank" rel="noopener">${a.textContent}</a></li>`).join('')+'<li>各模型の値は本文に示した式・前提に基づいて計算。惑星距離は余弦定理、水球は直径比、地球模型上の寸法は平均直径12,742 kmとの比。表示は四捨五入。</li>'}
renderMenu();refreshSources();
let progressPending=false;window.addEventListener('scroll',()=>{if(progressPending)return;progressPending=true;requestAnimationFrame(()=>{$('#scrollProgress').style.width=(scrollY/(document.documentElement.scrollHeight-innerHeight)*100)+'%';progressPending=false})},{passive:true});
