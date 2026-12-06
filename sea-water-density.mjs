const main=document.querySelector('#sea-water-density');
const controls=main?.querySelector('.density-controls');
if(controls){
 const states=JSON.parse(main.querySelector('#density-states').textContent);
 const get=(s)=>main.querySelector('#density-'+s);
 const factors=['sa','ct','p'].map(get);
 const key=()=>factors.map(x=>x.value).join('/');
 const mark=main.querySelector('.density-mark');
 let last=key();
 function update(e){
   const current=key();
   if(current===last)return;
   last=current;
   if(e)e.earthNumberDensityChanged=true;
   const p=factors[2].value;
   const value=states[current], ref=states['35/15/'+p];
   const delta=value-ref;
   get('value').textContent=value.toFixed(2);
   get('summary').textContent=(Math.abs(delta)<.005?'基準と同じ質量':'基準より '+Math.abs(delta).toFixed(2)+' g '+(delta>0?'重い':'軽い'))+'（基準 '+ref.toFixed(2)+' g・海圧 '+Number(p).toLocaleString('ja-JP')+' dbar）。';
   mark.style.setProperty('--mark',(50+delta*100/12)+'%');
 }
 controls.hidden=false;
 controls.addEventListener('change',e=>{if(factors.includes(e.target))update(e)});
 get('reset').addEventListener('click',e=>{factors.forEach((x,i)=>x.value=['35','15','0'][i]);update(e)});
}
