export const low = 5.6, high = 8.1;
export const metrics = Object.freeze({
 length: {a:-3.22,b:.69,sigma:.22,max:400,unit:'km'},
 slip: {a:-4.80,b:.69,sigma:.36,max:15,unit:'m'}
});
export function estimate(m){
 if(!Number.isFinite(m)||m<low||m>high)throw new RangeError('Mw 5.6–8.1');
 return Object.fromEntries(Object.entries(metrics).map(([key,{a,b,sigma}])=>{
  const log=a+b*m;
  return [key,{centre:10**log,lower:10**(log-sigma),upper:10**(log+sigma)}];
 }));
}
export const format = n => n.toLocaleString('ja-JP',{maximumFractionDigits:n<1?2:n<100?1:0});
if(typeof document!=='undefined'){
 const get=id=>document.getElementById(id);
 const input=get('fr-mw'), presets=[...document.querySelectorAll('[data-fr]')];
 function update(){
  const m=input.valueAsNumber, result=estimate(m);
  const label=`Mw ${m.toFixed(1)}`;
  get('fr-current').textContent=label;
  input.setAttribute('aria-valuetext',label);
  presets.forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.fr)===m));
  for(const [key,{centre,lower,upper}] of Object.entries(result)){
   const {unit,max}=metrics[key], toPercent=n=>(n/max*100).toFixed(4)+'%';
   const graph=get('fr-'+key+'-axis');
   graph.style.setProperty('--fr-mid',toPercent(centre));
   graph.style.setProperty('--fr-lo',toPercent(lower));
   graph.style.setProperty('--fr-band',toPercent(upper-lower));
   get('fr-'+key+'-value').textContent=`約 ${format(centre)} ${unit}`;
   get('fr-'+key+'-range').textContent=`${format(lower)}〜${format(upper)} ${unit}`;
  }
  get('fr-summary').textContent=`${label}、地表の破断長 約 ${format(result.length.centre)} キロメートル。地表の平均ずれ 約 ${format(result.slip.centre)} メートル。`;
 }
 input.addEventListener('input',update);
 presets.forEach(b=>b.addEventListener('click',()=>{input.value=b.dataset.fr;update();}));
 update();get('fr-controls').hidden=false;
}
