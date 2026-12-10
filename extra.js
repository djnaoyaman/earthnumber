'use strict';
chapters.push(['light','光の速さで旅する','COSMIC'],['stars','宇宙の星と砂粒','COSMIC'],['solar','太陽のエネルギー','COSMIC'],['lightning','世界の雷の数','GEOPHYSICS'],['quake','地震エネルギー','GEOPHYSICS'],['airmass','空気の総質量','GEOPHYSICS'],['dna','DNAをつなぐ距離','BIOLOGY'],['mammals','哺乳類のバイオマス','BIOLOGY'],['species','名前のない生物','BIOLOGY'],['humanmass','人工物と生命の重さ','HUMAN IMPACT'],['plastic','プラスチックの長さ','HUMAN IMPACT']);renderMenu();refreshSources();
// Light travel — real elapsed time, explicitly started by the visitor.
let lightKm=40075,lightDuration=lightKm/299792.458,lightStart=0,lightFrame=0;
function setLightProgress(f){f=Math.max(0,Math.min(1,f));$('#lightSlider').value=f*1000;$('#photon').style.left=(f*100)+'%';$('#lightPercent').textContent=Math.round(f*100)+'%';$('#lightElapsed').textContent=`${(f*lightDuration).toFixed(3)} 秒 / ${lightDuration.toFixed(3)} 秒`}
function stopLight(){cancelAnimationFrame(lightFrame);lightFrame=0;$('#lightPlay').textContent='光と同じ速さで再生 ▶'}
$$('[data-light]').forEach(b=>b.onclick=()=>{stopLight();lightKm=+b.dataset.light;lightDuration=lightKm/299792.458;$('#lightNum').textContent=lightDuration.toFixed(3);$('#lightDestination').textContent=lightKm===40075?'地球':lightKm===384400?'月':'太陽';$('#lightExplain').textContent=lightKm===40075?'地球の赤道を1周する長さは約40,075 kmです。':lightKm===384400?'地球から月へ。平均距離での片道の時間。':`地球から太陽へ。約${Math.floor(lightDuration/60)}分${Math.round(lightDuration%60)}秒。`;$$('[data-light]').forEach(x=>x.classList.toggle('active',x===b));setLightProgress(0)});
$('#lightSlider').oninput=()=>{stopLight();setLightProgress(+$('#lightSlider').value/1000)};$('#lightPlay').onclick=()=>{if(lightFrame){stopLight();return}let f=+$('#lightSlider').value/1000;if(f>=1)f=0;lightStart=performance.now()-f*lightDuration*1000;$('#lightPlay').textContent='一時停止 Ⅱ';function step(t){const f=(t-lightStart)/(lightDuration*1000);setLightProgress(f);if(f<1)lightFrame=requestAnimationFrame(step);else stopLight()}lightFrame=requestAnimationFrame(step)};
// Deterministic star texture; no claim of individual star counts.
$('#starField').innerHTML=Array.from({length:160},(_,i)=>`<i style="left:${(i*37.7)%100}%;top:${(i*23.3)%100}%;opacity:${.3+(i%7)/10};width:${i%5===0?3:1}px;height:${i%5===0?3:1}px"></i>`).join('');$('#starExponent').oninput=()=>{const n=+$('#starExponent').value;$('#starPower').textContent=n;$('#starLabel').textContent=`10${{'22':'²²','23':'²³','24':'²⁴'}[n]} 個`;$('#starField').style.opacity=.4+(n-22)*.3};
const solarWatts=1361*Math.PI*(6371e3)**2;$('#solarMinutes').oninput=()=>{const m=+$('#solarMinutes').value,ratio=solarWatts*m*60/(Number($("#solar").dataset.supplyEj)*1e18);$('#solarLabel').textContent=m+'分';$('#solarFill').style.width=Math.min(100,ratio*50)+'%';$('#solarPercent').textContent=(ratio*100).toFixed(0)+'% / 世界の1年分'};$('#solarMinutes').oninput();
let flashVisible=false,flashTime=0,flashLast=performance.now();$('#flashDots').innerHTML='<i></i>'.repeat(44);new IntersectionObserver(entries=>{flashVisible=entries[0].isIntersecting;flashLast=performance.now()},{threshold:.1}).observe($('#lightning'));setInterval(()=>{const now=performance.now();if(flashVisible&&!document.hidden&&!(typeof allMotionPaused!=='undefined'&&allMotionPaused))flashTime+=(now-flashLast)/1000;flashLast=now;$('#flashCount').textContent=Math.floor(flashTime*44).toLocaleString('en-US');$$('#flashDots i').forEach((x,i)=>x.classList.toggle('on',i<(Math.floor(flashTime*44)%44)))},250);$('#resetFlash').onclick=()=>flashTime=0;
$('#magnitude').oninput=()=>{const m=+$('#magnitude').value,ratio=10**(1.5*(m-6));$('#magLabel').textContent='M'+m.toFixed(1);$('#quakeNum').textContent=ratio.toLocaleString('en-US',{maximumFractionDigits:1});$('#quakeCircle').style.width=(Math.sqrt(ratio)*2)+'px';$('#quakeCircle').style.height=(Math.sqrt(ratio)*2)+'px';$('#quakeCircle span').textContent='M'+m.toFixed(1)};$('#magnitude').oninput();
$$('[data-mass]').forEach(b=>b.onclick=()=>{const kg=b.dataset.mass==='kg';$('#massPower').textContent=kg?'18':'15';$('#massUnit').textContent=kg?'kg（キログラム） ≈ 510京 kg':'t（トン） ≈ 5,100兆トン';$$('[data-mass]').forEach(x=>x.classList.toggle('active',x===b))});
$('#dnaCells').oninput=()=>{const n=+$('#dnaCells').value,km=n*1e12*2/1000;$('#dnaLabel').textContent=n+'兆個';$('#dnaNum').textContent=(km/(2*149597870.7)).toFixed(1);$('#dnaLength').textContent='総延長 約'+(km/1e8).toLocaleString('ja-JP')+'億 km'};$('#dnaCells').oninput();
const speciesToggle=$('#speciesToggle'), speciesGrid=$('#speciesGrid'), speciesNum=$('#speciesNum'), speciesState=$('#speciesState');
let showKnown=false;
if (speciesToggle&&speciesGrid&&speciesNum&&speciesState) {
  speciesToggle.hidden=false;
  speciesToggle.onclick=()=>{
    showKnown=!showKnown;
    speciesNum.textContent=showKnown?'14':'86';
    speciesState.textContent=showKnown?'記載済み（2011年）':'未記載と推定（2011年）';
    speciesToggle.textContent=showKnown?'未記載と推定された約86％を見る ⇄':'記載済みの約14％を見る ⇄';
    speciesGrid.classList.toggle('highlight-known',showKnown);
  };
}
const plasticDiameterInput=$('#plasticDiameter');
const plasticRopeForDiameter=cm=>{
  const crossSection=Math.PI*(cm/200)**2;
  const lengthKm=460e9/950/crossSection/1000;
  return {lengthKm,laps:lengthKm/40075};
};
function updatePlasticRope(){
  const cm=Number(plasticDiameterInput.value);
  const {lengthKm,laps}=plasticRopeForDiameter(cm);
  $('#plasticLabel').textContent=cm+' cm';
  $('#plasticNum').textContent=laps.toLocaleString('en-US',{maximumFractionDigits:0});
  $('#plasticLength').textContent='総延長 約'+lengthKm.toLocaleString('ja-JP',{maximumFractionDigits:0})+' km';
  const cells=Math.min(1600,laps/100), rows=Math.floor(cells/40), remainder=cells-rows*40;
  const solid=Math.floor(remainder), end=(remainder-solid)*23+solid*25;
  $('#rope-filled-rows').setAttribute('height',rows*4.5);
  $('#rope-filled-tail').setAttribute('y',rows*4.5);
  $('#rope-filled-tail').setAttribute('width',end);
}
plasticDiameterInput.oninput=updatePlasticRope;
updatePlasticRope();
plasticDiameterInput.disabled=false;
// Consistent selected states for assistive technology.
$$('.segmented,.layer-buttons,.time-buttons,.mammal-blocks').forEach(group=>{const sync=()=>group.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.classList.contains('active')||b.classList.contains('chosen')));group.addEventListener('click',sync);sync()});
