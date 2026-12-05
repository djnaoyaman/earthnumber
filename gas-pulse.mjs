export const lifetime=Object.freeze({ch4:11.8,n2o:109});
export const remaining=(t,gas)=>100*Math.exp(-t/lifetime[gas]);
export const point=(t,gas)=>[35+t*2,154-remaining(t,gas)*1.29];
const format=n=>n>=10?n.toFixed(1)+'%':n>=.01?n.toFixed(2)+'%':'0.01%未満';
const root=globalThis.document?.querySelector('main#gas-pulse');
if(root){
root.querySelector(".controls").hidden=false;
const slider=root.querySelector('#pulse-years'),marker=root.querySelector('#cursor'), status=root.querySelector('[role=status]');
const draw=()=>{
 const t=Number(slider.value),out={ch4:format(remaining(t,'ch4')),n2o:format(remaining(t,'n2o'))};
 root.querySelector('#phase').textContent=t;
 for(const gas of Object.keys(lifetime)){const [x,y]=point(t,gas),o=root.querySelector('#point-'+gas); o.setAttribute('cx',x);o.setAttribute('cy',y);root.querySelector('#value-'+gas).textContent=out[gas];}
 const [x]=point(t,'ch4');marker.setAttribute('x1',x);marker.setAttribute('x2',x);
 for(const b of root.querySelectorAll('[data-years]'))b.setAttribute('aria-pressed',String(+b.dataset.years===t));
 slider.setAttribute('aria-valuetext',t+'年後');status.textContent=t+'年後、メタン '+out.ch4+'、一酸化二窒素 '+out.n2o;
};
slider.addEventListener('input',draw);for(const b of root.querySelectorAll('[data-years]'))b.addEventListener('click',event=>{const old=slider.value;slider.value=b.dataset.years;draw();event.earthNumberPulseChanged=old!==slider.value;});draw();
}
