export const bedrockRate=(h,coefficient=77,decay=.023)=>Number.isFinite(h)&&h>=0&&h<=100?coefficient*Math.exp(-decay*h):null;
const shortRate=r=>r<10?r.toFixed(1):String(Math.round(r));
const surface='M25 49 Q141 59 258 91 T491 130';
export const sectionPaths=h=>{
 const d=h*.88;
 const boundary=`M25 ${49+d} Q141 ${59+d} 258 ${91+d} T491 ${130+d}`;
 // The reflected second quadratic control is x=375 y=123, not the endpoint's height.
 const soil=`${surface} L491 ${130+d} Q375 ${123+d} 258 ${91+d} Q141 ${59+d} 25 ${49+d}Z`;
 return {boundary,soil,arrow:`M258 ${127+d}v-32`,label:128+d};
};
if(typeof document!=='undefined'){
 const by=id=>document.getElementById(id);
 const data=JSON.parse(by('sf-data').textContent).model;
 const input=by('sf-depth');
 const group=by('sf-controls');
 const buttons=[...group.querySelectorAll('[data-sf-depth]')];
 const patch=(id,k,v)=>by(id).setAttribute(k,String(v));
 const set=h=>{
  const rate=bedrockRate(h,data.coefficient,data.decayPerCm);
  if(rate===null)return;
  const p=sectionPaths(h);
  input.value=h;input.setAttribute('aria-valuetext',h===0?'土なし':`${h}センチメートル`);
  by('sf-thick').textContent=by('sf-fig-depth').textContent=h===0?'土なし':`${h} cm`;
  by('sf-rate').textContent='約'+shortRate(rate);
  by('sf-desc').textContent=`${h===0?'土なし（研究式の切片）':'土の厚さ'+h+' cm'}。岩盤が土に変わる速さは、岩盤換算で千年あたり約${shortRate(rate)} mm。`+(h===0?'':'茶色の点線は斜面を下る土の移動。');
  by('sf-bar').style.width=100*rate/80+'%';
  for(const id of ['sf-soil-base','sf-soil-dots']){patch(id,'d',p.soil);by(id).toggleAttribute('hidden',h===0);}
  by('sf-transfer').toggleAttribute('hidden',h===0);
  patch('sf-boundary','d',p.boundary);patch('sf-prod','d',p.arrow);patch('sf-prod-text','y',p.label);
  for(const b of buttons)b.setAttribute('aria-pressed',String(Number(b.dataset.sfDepth)===h));
 };
 input.addEventListener('input',()=>set(input.valueAsNumber));
 for(const b of buttons)b.addEventListener('click',()=>set(Number(b.dataset.sfDepth)));
 set(input.valueAsNumber);group.hidden=false;
}
