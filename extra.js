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
const solarWatts=1361*Math.PI*(6371e3)**2;$('#solarMinutes').oninput=()=>{const m=+$('#solarMinutes').value,ratio=solarWatts*m*60/(Number($("#solar").dataset.supplyEj)*1e18);$('#solarLabel').textContent=m+'分';$('#solarFill').style.width=Math.min(100,ratio*50)+'%';$('#solarPercent').textContent=(ratio*100).toFixed(0)+'% / 世界の1年分'};$('#solarMinutes').oninput();
// A fixed 44-dot example works without JavaScript. Only the optional number advances.
{
 const box=$('#lightning-timer'), count=$('#flashCount'), run=$('#playFlash'), status=$('#lightning-timer-status');
 let playing=false, elapsed=0, last=performance.now(), visible=true, total=-1;
 const stoppedGlobally=()=>document.body.classList.contains('motion-paused');
 const paint=()=>{const value=Math.floor(elapsed*44);if(value!==total){total=value;count.textContent=value.toLocaleString('ja-JP');}};
 const tick=()=>{const now=performance.now();if(playing&&visible&&!document.hidden&&!stoppedGlobally())elapsed+=Math.min(.5,(now-last)/1000);last=now;paint();};
 const stop=()=>{playing=false;run.textContent='数え始める';};
 box.hidden=false;
 if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{tick();visible=e.isIntersecting;last=performance.now();}).observe(box);
 run.addEventListener('click',()=>{
  tick();
  if(playing){stop();run.textContent='途中から数える';status.textContent='カウントを止めました。';return;}
  if(stoppedGlobally()){status.textContent='「動きを再開」を選ぶと、カウントを始められます。';return;}
  playing=true;last=performance.now();run.textContent='カウントを止める';status.textContent='';
 });
 $('#resetFlash').addEventListener('click',()=>{stop();elapsed=0;last=performance.now();paint();status.textContent='0回に戻しました。';});
 document.addEventListener('visibilitychange',()=>{last=performance.now();});
 setInterval(tick,250);
}
{
  const magnitude = $('#magnitude');
  const energyText = $('#quakeNum');
  const amplitudeText = $('#quakeAmplitude');
  const magLabel = $('#magLabel');
  const chartLabel = $('#quakeCompareLabel');
  const a = $('#quakeReference');
  const b = $('#quakeCompared');
  const format = new Intl.NumberFormat('ja-JP', {maximumFractionDigits: 1});
  const roundRatio = new Intl.NumberFormat('ja-JP', {maximumSignificantDigits: 3});
  function showQuake() {
    const val = Number(magnitude.value);
    const difference = val - 6;
    const energyRatio = 10 ** (1.5 * difference);
    const amplitudeRatio = 10 ** difference;
    const sizeRatio = Math.sqrt(energyRatio);
    const r = Math.min(2, 110 / sizeRatio);
    const label = 'M' + val.toFixed(1);
    magLabel.textContent = label;
    chartLabel.textContent = label + ' · 比較';
    magnitude.setAttribute('aria-valuetext', 'マグニチュード' + val.toFixed(1));
    energyText.textContent = roundRatio.format(energyRatio);
    amplitudeText.textContent = format.format(amplitudeRatio);
    a.setAttribute('r', r);
    b.setAttribute('r', r * sizeRatio);
  }
  magnitude.addEventListener('input', showQuake);
  showQuake();
  $('#quakeControls').hidden = false;
}
const massTabs=$('#massTabs'), massPower=$('#massPower'), massUnit=$('#massUnit');
if (massTabs && massPower && massUnit) {
  const buttons=[...massTabs.querySelectorAll('[data-mass]')];
  for(const button of buttons) button.addEventListener('click',()=>{
    const inKg=button.dataset.mass==='kg';
    massPower.textContent=inKg?'18':'15';
    massUnit.textContent=inKg?'kg（キログラム） ≈ 510京 kg':'t（トン） ≈ 5,100兆トン';
    for(const option of buttons) {
      option.classList.toggle('active',option===button);
      option.setAttribute('aria-pressed',String(option===button));
    }
  });
  massTabs.hidden=false;
}
// One representative nuclear-DNA length, not a human-body estimate.
const dnaCells=$('#dnaCells'), dnaLabel=$('#dnaLabel'), dnaNum=$('#dnaNum');
const dnaLength=$('#dnaLength'), dnaBar=$('#dnaBar'), dnaControls=$('#dnaControls');
if (dnaCells&&dnaLabel&&dnaNum&&dnaLength&&dnaBar&&dnaControls) {
  const drawDna=()=>{
    const cellsInTrillions=Number(dnaCells.value);
    const lengthKm=cellsInTrillions*1e12*2/1000, roundTrips=lengthKm/(2*149597870.7);
    const cellLabel=cellsInTrillions.toLocaleString('ja-JP',{maximumFractionDigits:1})+'兆個';
    dnaLabel.textContent=cellLabel;
    dnaCells.setAttribute('aria-valuetext',cellLabel);
    dnaNum.textContent=roundTrips.toFixed(1);
    dnaLength.textContent='つないだ長さ：約'+(lengthKm/1e8).toLocaleString('ja-JP')+'億 km';
    dnaBar.setAttribute('width',String(roundTrips*10));
  };
  drawDna();
  dnaCells.addEventListener('input',drawDna);
  dnaControls.hidden=false;
}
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
