import {sunlight,SEASONS,duration,clock,latitudeLabel} from './daylight-model.mjs';
const $=id=>document.getElementById(id), slider=$('latitude');
const seasonButtons=[...document.querySelectorAll('button[data-season]')];
const presets=[...document.querySelectorAll('button[data-lat]')];
let season='june';
function setTrack(id,key,value) {
  const bar=$(id);
  bar.style.setProperty('--start', value.start/14.4+'%');
  bar.style.setProperty('--day', value.min/14.4+'%');
  bar.dataset.state=value.status;
  const {hours,minutes}=duration(value.min);
  bar.setAttribute('aria-label', SEASONS[key].label+'：昼 '+hours+'時間'+minutes+'分');
  $(id+'-season').textContent=SEASONS[key].label;
  const rise=value.status==='crossing'?'日の出 '+clock(value.start):value.status==='always'?'太陽が沈まない（白夜）':'太陽が昇らない（極夜）';
  const set=value.status==='crossing'?'日の入り '+clock(value.end):'';
  $(id+'-rise').textContent=rise;
  $(id+'-set').textContent=set;
  return {hours,minutes,rise,set};
}
function update() {
  const lat=Number(slider.value);
  const place=latitudeLabel(lat);
  const alt=SEASONS[season].opposite;
  const a=setTrack('main-bar',season,sunlight(lat,season));
  const c=setTrack('other-bar',alt,sunlight(lat,alt));
  $( 'hours').textContent=a.hours;
  $( 'minutes').textContent=String(a.minutes).padStart(2,'0');
  $( 'lat-reading').textContent=place;
  $( 'place').textContent=place;
  $( 'season-selected').textContent=SEASONS[season].label;
  $( 'other-total').textContent=c.hours+'時間'+c.minutes+'分';
  slider.setAttribute('aria-valuetext',place);
  $( 'read-change').textContent=place+'、'+SEASONS[season].label+'の昼は'+a.hours+'時間'+a.minutes+'分。'+a.rise+(a.set?'、'+a.set:'')+'。';
  for(const b of seasonButtons)b.setAttribute('aria-pressed',String(b.dataset.season===season));
  for(const b of presets)b.setAttribute('aria-pressed',String(Number(b.dataset.lat)===lat));
}
for(const b of seasonButtons)b.addEventListener('click',()=>{season=b.dataset.season;update()});
for(const b of presets)b.addEventListener('click',()=>{slider.value=b.dataset.lat;update()});
slider.addEventListener('input',update);
update();
$('daylight-controls').hidden=false;
slider.addEventListener('keydown', event=>{
  const delta={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1,PageDown:-10,PageUp:10}[event.key];
  if(delta===undefined)return;
  event.preventDefault();
  slider.value=String(Math.max(-89,Math.min(89,Number(slider.value)+delta)));
  update();
});
