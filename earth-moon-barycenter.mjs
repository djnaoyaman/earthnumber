const earthGM=398600.435507, moonGM=4902.800118, earthRadius=6371.0084;
const massRatios=new Set([0.5,1,1.4,1.5]), lunarDistances=new Set([363300,384400,405500]);
const state={mass:1,distance:384400};
const fmt=new Intl.NumberFormat('ja-JP',{maximumFractionDigits:0});
const id=x=>document.getElementById(x);
const controls=id('bary-controls');
controls.hidden=false;
const options=controls.querySelectorAll('button[data-dimension]');
function render(announce) {
  const q=moonGM/earthGM*state.mass, x=state.distance*q/(1+q), gap=earthRadius-x;
  const marker=36+330*x/8000, moon=36+330*state.distance/420000;
  const surface=gap>=0?'内側':'外側';
  id('bary-mode').textContent=state.mass===1?'実際の月の質量':('仮想：月の質量 '+state.mass+'倍');
  id('bary-distance').textContent=fmt.format(x);
  id('bary-surface').textContent='模型の地表より約'+fmt.format(Math.abs(gap))+' km'+surface;
  id('bary-marker').setAttribute('transform','translate('+marker+' 55)');
  id('bary-gap').setAttribute('x1',String(marker));
  id('bary-separation').textContent=fmt.format(state.distance)+' km';
  id('bary-moon').setAttribute('cx',String(moon));
  id('bary-full-line').setAttribute('x2',String(moon));
  id('bary-detail-title').textContent='地球中心から月方向へ0〜8,000 km。重心は'+fmt.format(x)+' km、'+id('bary-surface').textContent+'。';
  id('bary-overview-title').textContent='地球中心から月中心まで'+fmt.format(state.distance)+' km。天体のマークの大きさは縮尺外。';
  options.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.value===state[b.dataset.dimension])));
  if(announce) id('bary-status').textContent=id('bary-mode').textContent+'。中心間距離 '+id('bary-separation').textContent+'。重心は地球中心から '+fmt.format(x)+' km。'+id('bary-surface').textContent+'。';
}
options.forEach(b=>b.addEventListener('click',(event)=>{
  const key=b.dataset.dimension, val=Number(b.dataset.value);
  const valid=(key==='mass'&&massRatios.has(val))||(key==='distance'&&lunarDistances.has(val));
  if(valid&&state[key]!==val){state[key]=val;render(true);event.earthNumberBaryChanged=true;}
}));
render(false);
