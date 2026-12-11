'use strict';
chapters.push(['light','光の速さで旅する','COSMIC'],['stars','宇宙の星と砂粒','COSMIC'],['solar','太陽のエネルギー','COSMIC'],['lightning','世界の雷の数','GEOPHYSICS'],['quake','地震エネルギー','GEOPHYSICS'],['airmass','空気の総質量','GEOPHYSICS'],['dna','DNAをつなぐ距離','BIOLOGY'],['mammals','哺乳類のバイオマス','BIOLOGY'],['species','名前のない生物','BIOLOGY'],['humanmass','人工物と生命の重さ','HUMAN IMPACT'],['plastic','プラスチックの長さ','HUMAN IMPACT']);renderMenu();refreshSources();
// Light travel: data distances in km, time in seconds (vacuum-speed model).
const stopLight = (() => {
  const C = 299792.458;
  const number = $('#lightNum'), explanation = $('#lightExplain');
  const origin = $('#lightOrigin'), destination = $('#lightDestination');
  const slider = $('#lightSlider'), elapsed = $('#lightElapsed'), percent = $('#lightPercent');
  const photon = $('#photon'), play = $('#lightPlay'), state = $('#lightState');
  const routes = [...$('#lightTabs').querySelectorAll('[data-light]')];
  let duration = Number(routes[0].dataset.light) / C, progress = 0, frame = null, begin = 0;
  function setProgress(f) {
    progress = Math.max(0, Math.min(1, f));
    slider.value = String(progress === 1 ? 1000 : Math.min(999, Math.floor(progress * 1000 + 1e-10)));
    photon.style.left = (100 * progress) + '%';
    const shown = progress === 1 ? 100 : Math.min(99, Math.floor(100 * progress + 1e-10));
    percent.textContent = shown + '%';
    slider.setAttribute('aria-valuetext', shown + '%');
    elapsed.textContent = `${(duration * progress).toFixed(3)} 秒 / ${duration.toFixed(3)} 秒`;
  }
  function stop(message, label) {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    state.textContent = message;
    play.textContent = label;
  }
  routes.forEach(button => button.addEventListener('click', () => {
    stop('出発前', '実時間で再生');
    duration = Number(button.dataset.light) / C;
    origin.textContent = button.dataset.from;
    destination.textContent = button.dataset.to;
    explanation.textContent = button.dataset.explain;
    number.textContent = duration.toFixed(3);
    for (const route of routes) {
      route.classList.toggle('active', route === button);
      route.setAttribute('aria-pressed', String(route === button));
    }
    setProgress(0);
  }));
  slider.addEventListener('input', () => {
    const f = Number(slider.value) / 1000;
    stop(f === 1 ? '到着' : f === 0 ? '出発前' : '位置を選択中', f === 1 ? 'もう一度再生' : f > 0 ? 'ここから再生' : '実時間で再生');
    setProgress(f);
  });
  function pause() {
    if (frame === null) return;
    setProgress((performance.now() - begin) / 1000 / duration);
    stop(progress === 1 ? '到着' : '停止中', progress === 1 ? 'もう一度再生' : '再開');
  }
  play.addEventListener('click', () => {
    if (frame !== null) {
      pause();
      return;
    }
    if (progress === 1) setProgress(0);
    begin = performance.now() - progress * duration * 1000;
    play.textContent = '一時停止';
    state.textContent = '再生中';
    const tick = now => {
      setProgress((now - begin) / 1000 / duration);
      if (progress === 1) stop('到着', 'もう一度再生');
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  });
  setProgress(0);
  $('#lightControls').hidden = false;
  return pause;
})();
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
