const sample = {"water":["水（20°C）",1],"granite":["花こう岩の試料",2.63],"mean":["地球の平均",5.51]};
const profile = {"10":["地殻",2.6],"100":["上部マントル",3.37],"1000":["下部マントル",4.58],"2890":["下部マントル（境界の外）",5.57],"2892":["外核（境界の内）",9.91],"3000":["外核",10.07],"5149":["外核（境界の外）",12.17],"5150":["内核（境界の内）",12.76],"6371":["中心",13.09]};
const number = new Intl.NumberFormat('ja-JP');
const status = document.getElementById('density-status');
const summary = {
  water: '20°Cの水は、同じ1 Lで約1.00 kg。',
  granite: '花こう岩の試料は、同じ1 Lの水の約2.63倍。',
  mean: '地球の平均は、同じ1 Lの水の約5.52倍。'
};
const boundary = {
  10:'深さ10 kmは、このモデルでは地殻にあたります。',
  2890:'約2,891 kmの境界の手前。まだマントルです。',
  2892:'約2,891 kmの境界を越えた外核。約2 kmの違いで、モデル密度が大きく変わります。',
  5149:'約5,149.5 kmの境界の手前。まだ外核です。',
  5150:'約5,149.5 kmの境界を越えた内核です。',
  6371:'地球の中心です。このモデルでは同じ1 Lが約13.09 kgに相当します。'
};
const byId = id => document.getElementById(id);
const setPressed = (key,value) => document.querySelectorAll('[data-dimension="'+key+'"]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.value===value)));
document.querySelectorAll('[data-enhanced]').forEach(el=>{el.hidden=false;});
document.querySelectorAll('[data-dimension]').forEach(button=>button.addEventListener('click',event=>{
  if (button.getAttribute('aria-pressed')==='true') return;
  event.earthNumberDensityChanged=true;
  const {dimension,value}=button.dataset;
  if(dimension==='sample' && Object.hasOwn(sample,value)) {
    const [label,mass]=sample[value];
    setPressed('sample',value);
    document.querySelectorAll('[data-sample-row]').forEach(row=>row.classList.toggle('is-active',row.dataset.sampleRow===value));
    byId('density-sample-summary').textContent=summary[value];
    status.textContent=label+'：1 Lで約'+mass.toFixed(2)+' kg。';
  }
  if(dimension==='depth' && Object.hasOwn(profile,value)) {
    const d=Number(value), [zone,mass]=profile[value], depth='深さ '+number.format(d)+' km';
    setPressed('depth',value);
    byId('density-depth-label').textContent=depth;
    byId('density-zone').textContent=zone;
    byId('density-mass').textContent=mass.toFixed(2);
    byId('density-depth-bar').style.setProperty('--density-width',mass/14*100+'%');
    byId('density-pin').setAttribute('cy',String(18+92*d/6371));
    byId('density-svg-title').textContent='地球の中心を通る断面。'+depth+'、'+zone+'を示しています。';
    byId('density-boundary').textContent=boundary[d] || 'PREMが示すこの深さの密度から、1 Lあたりの質量を求めた値です。';
    status.textContent=depth+'、'+zone+'：1 Lで約'+mass.toFixed(2)+' kg。';
  }
}));
