const root=document.querySelector('#dew-point');
export function dewPoint(t,rh){
 const a=17.62,b=243.12;
 const g=Math.log(rh/100)+a*t/(b+t);return b*g/(a-g);
}
if(root){
 const form=root.querySelector('form'), finder=(q)=>root.querySelector(q);
 if(form instanceof HTMLFormElement){
   form.hidden=false;
   form.addEventListener('change',ev=>{
     const fields=new FormData(form), t=Number(fields.get('air')), rh=Number(fields.get('rh')), glass=Number(fields.get('glass'));
     if(![15,20,25,30].includes(t)||![40,60,80,100].includes(rh)||![5,11,13,15,20,25,30].includes(glass))return;
     const d=dewPoint(t,rh);
     const state=Math.abs(glass-d)<1e-9?'edge':glass<d?'wet':'dry';
     finder('.dew-figure').dataset.state=state;
     finder('#dew-value').textContent=d.toFixed(1);
     finder('#glass-value').textContent=String(glass);
     finder('#dew-window-note').textContent=state==='wet'?'露点より冷たい｜結露の条件':state==='edge'?'露点と同じ｜飽和の境目':'露点より暖かい｜結露の条件に達しない';
     finder('#dew-basis').textContent='室温 '+t+' °C、相対湿度 '+rh+' %';
     finder('#dew-marker').style.setProperty('--at',100*d/30+'%');
     finder('#glass-marker').style.setProperty('--at',100*glass/30+'%');
     finder('#dew-marker').style.setProperty('--edge',100*d/30+'%');
     ev.earthNumberDewChanged=true;
   });
 }
}

