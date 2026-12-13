const time=document.querySelector('#ph-time');
const moon=document.querySelector('#ph-moon');
const label=document.querySelector('#ph-read');
if(time&&moon&&label){
  const draw=()=>{
    const t=Math.min(32,Math.max(0,Number(time.value)));
    if(!Number.isFinite(t)) return;
    moon.setAttribute('transform',`translate(${33+254*t/32} 113)`);
    label.textContent=`${t} 秒`;
    time.setAttribute('aria-valuetext',`${t}秒 / 32秒`);
  };
  time.addEventListener('input',draw);
  draw();
  time.closest('.ph-controls').hidden=false;
}
