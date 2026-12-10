'use strict';
chapters.push(['cloud','雲の水滴の重さ','WEATHER'],['dust','宇宙からの塵','COSMIC'],['rotation','一日の長さの変化','GEOPHYSICS'],['seafloor','海底の未測量領域','OCEAN'],['gold','海水中の金','OCEAN'],['ridge','海底の山脈','OCEAN'],['plates','プレートの動く速さ','GEOLOGY'],['coreheat','地球内部の温度','GEOLOGY'],['fungus','巨大な菌類個体','BIOLOGY'],['ants','地球のアリの数','BIOLOGY'],['bacteria','体内の細菌の数','BIOLOGY'],['minerals','鉄と地球のミネラル','ELEMENTS']);renderMenu();refreshSources();
const newIds=['cloud','dust','rotation','seafloor','gold','ridge','plates','coreheat','fungus','ants','bacteria','minerals'];newIds.forEach(id=>sectionObserver.observe($('#'+id)));
const openedAt=performance.now();
{
 const slider=document.getElementById('cloudSize');
 const format=(value,maximumFractionDigits)=>value.toLocaleString('ja-JP',{maximumFractionDigits});
 const redraw=()=>{
  const tenths=Math.round(Number(slider.value)*10);
  const side=tenths/10;
  const volume=tenths**3/1000;
  const mass=tenths**3/2;
  const sideLabel=side.toFixed(1)+' km';
  const volumeLabel=format(volume,3)+' km³';
  const amount=format(mass,1);
  $('#cloudLabel').textContent=sideLabel;
  $('#cloud20-edge').textContent=sideLabel;
  $('#cloud20-volume').textContent=volumeLabel;
  $('#cloudNum').textContent=amount;
  $('#cloud20-mass').textContent=amount+' t';
  $('#cloud20-cube').setAttribute('transform','translate(190 155) scale('+(tenths/20)+') translate(-190 -155)');
  slider.setAttribute('aria-valuetext',sideLabel);
  return '一辺'+sideLabel+'。体積'+volumeLabel+'。水滴は'+amount+'トン。空気・水蒸気・氷を除く。';
 };
 slider.addEventListener('input',redraw);
 slider.addEventListener('change',()=>{$('#cloud20-announcement').textContent=redraw()});
 redraw();
}
$('#dustCounter')?.removeAttribute('hidden');
$('#dustScene').insertAdjacentHTML('beforeend',Array.from({length:24},(_,i)=>`<i style="left:${(i*47)%100}%;animation-delay:${-i*.43}s;animation-duration:${4+i%5}s"></i>`).join(''));let dustElapsed=0,dustLast=performance.now();setInterval(()=>{const now=performance.now();if(!allMotionPaused&&!document.hidden)dustElapsed+=(now-dustLast)/1000;dustLast=now;$('#dustNum').textContent=(dustElapsed*100000/86400).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});$('#plateNano').textContent=(dustElapsed*(+$('#plateSpeed').value)*1e7/(365.25*86400)).toFixed(1)},100);
$('#rotationYears').oninput=()=>{const y=+$('#rotationYears').value;$('#rotationLabel').textContent=y.toLocaleString('ja-JP')+'年';$('#rotationNum').textContent=(y/100*1.8).toFixed(1)};
function updatePlate(){
 const speed=+$('#plateSpeed').value, years=+$('#plateYears').value, metres=speed*years/100;
 $('#plateSpeedLabel').textContent=speed+' cm / 年';
 $('#plateYearsLabel').textContent=years+'年';
 $('#plateNum').textContent=metres.toFixed(1);
 $('#plateMoving').setAttribute('transform','translate('+Number((metres*1.4).toFixed(3))+' 0)');
 $('#plateDiagramTitle').textContent='Aを基準に、Bが右へ'+metres.toFixed(1)+' m移動した模式図。';
}
for(const id of ['plateSpeed','plateYears']){const input=$('#'+id);input.disabled=false;input.addEventListener('input',updatePlate);}
$('#plateElapsed').hidden=false;
updatePlate();
let branches='';function branch(x,y,len,a,depth){if(depth<0)return;const xx=x+Math.cos(a)*len,yy=y+Math.sin(a)*len;branches+=`<path d="M${x} ${y}L${xx} ${yy}" fill="none" stroke="#547E77" stroke-width="${Math.max(.6,depth*.5)}" style="animation-delay:${(6-depth)*.12}s"/>`;branch(xx,yy,len*.65,a-.55,depth-1);branch(xx,yy,len*.65,a+.55,depth-1)}for(let i=0;i<7;i++)branch(80+i*140,130,48,i%2?-.8:.7,5);$('#fungusNetwork').innerHTML=branches;
const antSvg='<svg viewBox="0 0 60 40"><path d="M12 20L5 7M12 20L4 32M27 20L22 5M27 20L22 36M40 20L49 8M40 20L50 34" fill="none" stroke="currentColor" stroke-width="1.5"/><ellipse cx="12" cy="20" rx="6" ry="5" fill="currentColor"/><ellipse cx="27" cy="20" rx="7" ry="5" fill="currentColor"/><ellipse cx="43" cy="20" rx="10" ry="7" fill="currentColor"/></svg>';
$('#antParade').innerHTML=Array.from({length:18},(_,i)=>`<i style="animation-delay:${-i*.4}s;left:${i%9*11}%;top:${i<9?18:61}%">${antSvg}</i>`).join('');$('#antPeople').oninput=()=>{const p=+$('#antPeople').value;$('#antPeopleLabel').textContent=p+'億人';$('#antNum').textContent=(2e16/(p*1e8)/1e4).toFixed(0)};
$('#microScene').innerHTML=Array.from({length:38},(_,i)=>`<i style="left:${(i*29.2)%94}%;top:${(i*37.3)%85}%;animation-delay:${-i*.7}s;transform:rotate(${i*37}deg)"></i>`).join('');$$('[data-bacteria]').forEach(b=>b.onclick=()=>{$('#bacteriaNum').textContent=b.dataset.bacteria;$$('[data-bacteria]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',x===b)});$('#microScene').classList.toggle('human-cells',b.dataset.bacteria==='30')});
const minerals=[['Fe','鉄',32.1,26,'核の主要成分。マントルや地殻にも鉱物中の元素として含まれます。'],['Mg','マグネシウム',13.9,12,'マントルのケイ酸塩鉱物を構成する主要元素のひとつ。'],['Si','ケイ素',15.1,14,'酸素などと結びつき、岩石を構成する多くの鉱物の骨格に。'],['Ca','カルシウム',1.5,20,'ケイ酸塩鉱物や炭酸塩鉱物などに含まれる元素。'],['Al','アルミニウム',1.4,13,'長石など、地殻の多くの鉱物を構成します。'],['Ni','ニッケル',1.8,28,'鉄とともに核の主要な金属元素のひとつ。'],['S','硫黄',2.9,16,'硫化物などに含まれ、核の軽元素としても議論されます。'],['O','酸素',30.1,8,'地球全体でも大きな割合を占める元素。大半は気体ではなく鉱物中にあります。']];
$('#mineralTable').innerHTML=minerals.map((m,i)=>`<button data-mineral="${i}" aria-pressed="${i===0}" class="${i===0?'active':''}"><small>${m[3]}</small><strong>${m[0]}</strong><span>${m[1]}</span><b>${m[2]}%</b></button>`).join('');
function selectMineral(i){const m=minerals[i],mass=5.9722e24*m[2]/100,exp=Math.floor(Math.log10(mass));$('#mineralTitle').textContent=m[0]+' / '+m[1];$('#mineralPct').textContent=m[2];$('#mineralMantissa').textContent=(mass/10**exp).toFixed(2);$('#mineralExponent').textContent=exp;$('#mineralText').textContent=m[4];$('#mineralFill').style.width=m[2]+'%';$$('[data-mineral]').forEach((b,k)=>{b.classList.toggle('active',i===k);b.setAttribute('aria-pressed',i===k)})}$$('[data-mineral]').forEach(b=>b.onclick=()=>selectMineral(+b.dataset.mineral));selectMineral(0);
// All 34 published exhibits, using the shared learning-level and genre catalog.
$('#menuLinks').insertAdjacentHTML('beforebegin','<a class="menu-catalog-link" href="exhibits.html">レベル・ジャンルで絞り込む展示一覧 ↗</a>');
$$('.exhibit').forEach((s,i)=>{s.insertAdjacentHTML('beforeend',`<div class="chapter-nav"><a href="${i===0?'#home':'#'+chapters[i-1][0]}">← ${i===0?'はじめに':chapters[i-1][1]}</a><button class="text-button">全${EARTH_CATALOG.exhibits.length}展示</button><a href="${i===chapters.length-1?'#sources':'#'+chapters[i+1][0]}">${i===chapters.length-1?'データと出典':chapters[i+1][1]} →</a></div>`);s.querySelector('.chapter-nav button').onclick=()=>toggleMenu(true)});
// Fit large, live numeric strings without clipping their units at small widths.
const numericTargets=$$('.value,.power-number,.counter,.time-display');
let fitScheduled=false;function fitNumbers(){if(fitScheduled)return;fitScheduled=true;requestAnimationFrame(()=>{numericTargets.forEach(el=>{el.style.removeProperty('font-size');const available=el.classList.contains('counter')?el.parentElement.clientWidth-50:el.clientWidth;if(el.scrollWidth>available+1&&available>0){const size=parseFloat(getComputedStyle(el).fontSize);el.style.fontSize=Math.max(30,size*available/el.scrollWidth*.97)+'px'}});fitScheduled=false})}window.addEventListener('resize',fitNumbers);document.fonts.ready.then(fitNumbers);$$('input,button').forEach(el=>el.addEventListener('input',fitNumbers));setInterval(fitNumbers,2000);
