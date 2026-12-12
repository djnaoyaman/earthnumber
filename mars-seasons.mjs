const sols = [194,178,142,154];
const seasons = ['春','夏','秋','冬'];
export const solHours = 24 + 39/60 + 35.244/3600;
export const seasonalRows = (hemisphere='north') => sols.map((duration,i)=>({
  name:seasons[(i+(hemisphere==='south'?2:0))%4],
  start:i*90,end:(i+1)*90,sols:duration,days:Math.round(duration*solHours/24)
}));

if(typeof document!=='undefined'){
  const exhibit=document.querySelector('[data-mars-seasons]');
  if(exhibit){
    const controls=Array.from(exhibit.querySelectorAll('fieldset'));
    const values=Array.from(exhibit.querySelectorAll('[data-duration]'));
    const label=exhibit.querySelector('#season-scale');
    const result=exhibit.querySelector('#season-result');
    const render=()=>{
      const hemisphere=exhibit.querySelector('input[name="hemisphere"]:checked').value;
      const earth=exhibit.querySelector('input[name="season-unit"]:checked').value==='earth';
      const unit=earth?'地球日':'ソル';
      const data=seasonalRows(hemisphere);
      exhibit.querySelectorAll('[data-season-name]').forEach((e,i)=>{e.textContent=data[i].name;});
      values.forEach((e,i)=>{e.textContent=data[i][earth?'days':'sols'];});
      exhibit.querySelectorAll('[data-unit]').forEach(e=>{e.textContent=unit;});
      label.textContent=earth?'右端＝約206地球日（200ソル）':'右端＝200ソル';
      const longest=data.reduce((a,b)=>a.sols>b.sols?a:b);
      const shortest=data.reduce((a,b)=>a.sols<b.sols?a:b);
      const delta=longest.sols-shortest.sols;
      result.textContent=(hemisphere==='south'?'南':'北')+'半球では、'+longest.name+'が'+shortest.name+'より約'+(earth?Math.round(delta*solHours/24):delta)+unit+'長い。';
    };
    exhibit.addEventListener('change',render);
    render();
    controls.forEach(x=>{x.hidden=false;});
  }
}
