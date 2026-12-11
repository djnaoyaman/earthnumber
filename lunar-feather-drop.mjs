export const WORLDS=Object.freeze({earth:9.8,moon:1.62});
export function fall(height,time,gravity){
  const duration=Math.sqrt(2*height/gravity);
  const landed=time>=duration;
  return {duration,landed,fallen:landed?height:gravity*time*time/2};
}
const controls=typeof document==='undefined'?null:document.getElementById('m-controls');
if(controls){
  const get=id=>document.getElementById(id);
  const heightInput=get('m-height'),timeInput=get('m-time');
  function draw(announce=false){
    const h=Number(heightInput.value),t=Number(timeInput.value);
    get('m-height-value').textContent=h.toFixed(1)+' m';
    get('m-time-value').textContent=t.toFixed(2)+' 秒';
    heightInput.setAttribute('aria-valuetext',h.toFixed(1)+'メートル');
    timeInput.setAttribute('aria-valuetext',t.toFixed(2)+'秒');
    const times=[];
    for(const [world,g] of Object.entries(WORLDS)){
      const r=fall(h,t,g), y=174-(h-r.fallen)*46, start=174-h*46;
      get('m-'+world+'-pair').setAttribute('transform','translate(0 '+y.toFixed(2)+')');
      get('m-'+world+'-start').setAttribute('transform','translate(0 '+start.toFixed(2)+')');
      get('m-'+world+'-seconds').textContent=r.duration.toFixed(2);
      const label=r.landed?'両方とも着地':'両方とも落下中';
      get('m-'+world+'-state').textContent=t===0?'同じ高さで静止':label;
      get('m-'+world+'-desc').textContent=`高さ${h.toFixed(1)}m、${t.toFixed(2)}秒。羽とハンマーは同じ高さで、下の面まであと${(h-r.fallen).toFixed(2)}mです。`;
      times.push(r.duration.toFixed(2));
    }
    for(const b of controls.querySelectorAll('button[data-set]')){
      b.setAttribute('aria-pressed',String(Number(b.dataset.set)===t));
    }
    if(announce)get('m-announce').textContent=`高さ${h.toFixed(1)}メートル。着地まで、地球では${times[0]}秒、月では${times[1]}秒。`;
  }
  for(const input of [heightInput,timeInput]){
    input.addEventListener('input',()=>draw());
    input.addEventListener('change',()=>draw(true));
  }
  for(const b of controls.querySelectorAll('button[data-set]')){
    b.addEventListener('click',()=>{timeInput.value=b.dataset.set;draw(true);});
  }
  draw();
  controls.hidden=false;
}
