const positions=[[199,126],[126,53],[53,126],[126,199],[199,126]];
const steps=["出発","4分の1周","半周","4分の3周","1周"], seen=["正面","端","見えない","反対側の端","正面"];
const panel=document.querySelector('.m144-sim');
const buttons=[...panel.querySelectorAll('button[data-step]')];
for(const button of buttons)button.addEventListener('click',()=>{
 const i=Number(button.dataset.step),[x,y]=positions[i];
 panel.querySelector('[data-moon="sync"]').setAttribute('transform',`translate(${x} ${y}) rotate(${-90*i})`);
 panel.querySelector('[data-moon="fixed"]').setAttribute('transform',`translate(${x} ${y})`);
 panel.querySelector('[data-angle]').textContent=`${i*90}°`;
 panel.querySelector('[data-fixed]').textContent=seen[i];
 panel.querySelector('[data-now]').textContent=steps[i];
 panel.querySelector('[data-summary]').textContent=`${steps[i]}。1周で1回転する月は${i*90}度回転し、印は正面。自転しない月の印：${seen[i]}。`;
 for(const b of buttons)b.setAttribute('aria-pressed',String(b===button));
});
panel.querySelector('.m144-controls').hidden=false;
