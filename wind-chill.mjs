export const temps=[0,-5,-10], winds=[10,20,30,50];
export function windChill(t,v){
  if(!temps.includes(t)||!winds.includes(v)) throw new RangeError('Unsupported model choice');
  const p=v**0.16;
  return 13.12+0.6215*t-11.37*p+0.3965*t*p;
}
export const gaugeX=n=>34+(n+25)*12;
const main=typeof document==='object' ? document.querySelector('#wind-chill') : null;
if(main){
  let air=-5, wind=30;
  const controls=[...main.querySelectorAll('[data-wc-axis]')];
  const display=n=>String(n).replace('-','−');
  const mark=(id,n)=>main.querySelector(id).setAttribute('transform',`translate(${gaugeX(n)} 0)`);
  function draw(){
    const chill=windChill(air,wind);
    main.querySelector('#wc-air').textContent=display(air);
    main.querySelector('#wc-chill').textContent=display(Math.round(chill));
    main.querySelector('#wc-speed').textContent=wind;
    mark('#wc-air-marker',air);mark('#wc-index-marker',chill);
    main.querySelector('#wc-gap').setAttribute('x1',gaugeX(chill));
    main.querySelector('#wc-gap').setAttribute('x2',gaugeX(air));
    main.querySelector('.wc-art').dataset.wind=wind;
    for(const b of controls) b.setAttribute('aria-pressed',+b.value===(b.dataset.wcAxis==='air'?air:wind));
  }
  for(const b of controls)b.addEventListener('click',event=>{
    const n=+b.value;
    if(b.dataset.wcAxis==='air'){if(n===air||!temps.includes(n))return;air=n;}
    else {if(n===wind||!winds.includes(n))return;wind=n;}
    draw();event.earthNumberWcChanged=true;
  });
  draw();main.querySelector('.wc-controls').hidden=false;
}
