const R=6371008.4, w=7.292115e-5,g0=9.80665;
const choices=new Set([0,15,30,45,60,75,90]);
const $=id=>document.getElementById(id);
const controls=$('spin-controls');
const buttons=[...controls.querySelectorAll('[data-dimension=latitude]')];
let lat=45;
const format=new Intl.NumberFormat('ja-JP',{maximumFractionDigits:0});
function set(id, attrs){
  const el=$(id); for(const [key,value] of Object.entries(attrs)) el.setAttribute(key,value);
}
function line(id,x1,y1,x2,y2) {set(id,{x1,y1,x2,y2});}
function render(announce){
  const theta=lat*Math.PI/180,c=lat===90?0:Math.cos(theta),s=Math.sin(theta);
  const r=R*c,a=w*w*r,up=a*c;
  const X=146,Y=121,rc=88,x=X+rc*c,y=Y-rc*s,unit=85/(w*w*R);
  $('spin-angle').textContent=lat+'°';
  $('spin-radius-value').textContent=format.format(r/1000);
  $('spin-axis-value').textContent=a.toFixed(4);
  $('spin-up-value').textContent=up.toFixed(4);
  $('spin-gravity').textContent=(up/g0*100).toFixed(2);
  const where=lat===90?'極では、軸までの距離も二つの加速度もゼロです。':lat===0?'赤道では二つの矢印が重なります。':'二つの矢印は別の向きです。';
  $('spin-place-note').textContent=where;
  set('spin-latitude',{d:'M'+X+' '+Y+'L'+x+' '+y});
  line('spin-radius',X,y,x,y);
  line('spin-axis-arrow',x,y,x+a*unit,y);
  line('spin-up-arrow',x,y,x+up*unit*c,y-up*unit*s);
  for(const name of ['spin-radius','spin-axis-arrow','spin-up-arrow'])set(name,{visibility:lat===90?'hidden':'visible'});
  set('spin-point',{cx:x,cy:y});
  $('spin-svg-title').textContent='緯度'+lat+'度。軸から外向き '+a.toFixed(4)+'、地面の真上への成分 '+up.toFixed(4)+' メートル毎秒毎秒。 '+where;
  for(const b of buttons)b.setAttribute('aria-pressed',String(+b.dataset.value===lat));
  if(announce)$('spin-status').textContent=$('spin-svg-title').textContent;
}
for(const b of buttons) b.addEventListener('click',event=>{
  const next=Number(b.dataset.value);
  if(!choices.has(next)||next===lat)return;
  lat=next;
  render(true);
  event.earthNumberSpinChanged=true;
});
render(false);
controls.hidden=false;
