'use strict';
let allMotionPaused=matchMedia('(prefers-reduced-motion: reduce)').matches,orbitPlaying=false,explode=false;
function setOrbitPlaying(on){
  orbitPlaying=on;
  $('#orbitPlay').setAttribute('aria-pressed',String(on));
  $('#orbitPlay').textContent=on?'惑星の動きを止める Ⅱ':'惑星の位置を動かす ▶';
}
function setMotionState(){document.body.classList.toggle('motion-paused',allMotionPaused);$('#motionToggle').setAttribute('aria-pressed',allMotionPaused);$('#motionToggle').setAttribute('aria-label',allMotionPaused?'動きを再開する':'動きを止める');$('#motionToggle').textContent=allMotionPaused?'▶ 動かす':'Ⅱ 止める';if(allMotionPaused){setOrbitPlaying(false);stopLight()}$('#orbitPlay').disabled=allMotionPaused;$('#orbitPlay').title=allMotionPaused?'再生するには、ページ上部で動きを再開してください。':''}
$('#motionToggle').onclick=()=>{allMotionPaused=!allMotionPaused;setMotionState()};setMotionState();
const activeSections=new Set();const sectionObserver=new IntersectionObserver(entries=>entries.forEach(e=>{e.target.classList.toggle('in-view',e.isIntersecting);if(e.isIntersecting){activeSections.add(e.target.id);e.target.classList.add('was-seen')}else activeSections.delete(e.target.id)}),{threshold:.08});$$('main>section').forEach(s=>sectionObserver.observe(s));
$('#orbitPlay').onclick=()=>{if(!allMotionPaused)setOrbitPlaying(!orbitPlaying)};
$('#phase').addEventListener('input',()=>setOrbitPlaying(false));
$('#orbitPlayback').hidden=false;
const originalSetLayer=setLayer;setLayer=function(i){originalSetLayer(i);$('.cross-section').dataset.layer=i};
$('#explodeEarth').disabled=false;$('#explodeEarth').onclick=()=>{explode=!explode;$('#explodeEarth').setAttribute('aria-pressed',String(explode));$('.cross-section').classList.toggle('exploded',explode);$('#explodeEarth').textContent=explode?'元の図に戻す −':'層を分けて見る ＋';$('.cross-section>span').textContent=explode?'層の位置をずらして見せています':'地球の中の大きさを、同じ割合で縮めた図'};
function scaleAir(){$('.air-earth').style.transform=`scale(${+$('#earthSize').value/200})`}$('#earthSize').addEventListener('input',scaleAir);scaleAir();
let prevTime=performance.now(),orbitTime=0;
function animateFrame(t){const dt=Math.min(.06,(t-prevTime)/1000);prevTime=t;if(!allMotionPaused&&!document.hidden&&orbitPlaying&&activeSections.has('distance')){orbitTime+=dt;$('#phase').value=Math.round((Math.sin(orbitTime*.3-Math.PI/2)+1)*90);updateDistance()}requestAnimationFrame(animateFrame)}requestAnimationFrame(animateFrame);
try{if(localStorage.getItem('earth-number-motion')==='paused'){allMotionPaused=true;setMotionState()}$('#motionToggle').addEventListener('click',()=>localStorage.setItem('earth-number-motion',allMotionPaused?'paused':'playing'))}catch{}
