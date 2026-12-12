const box=document.querySelector('.e145-sim');
const buttons=[...box.querySelectorAll('button[data-pos]')];
const y=[54,115,176], text=['約34,000 km 上','0 km（影の中心）','約34,000 km 下'];
const outside='満月は地球の影を外れる。月食にならない。';
const inside='満月が地球の本影を通る。中心を通るこの例は皆既月食。';
for(const button of buttons)button.addEventListener('click',()=>{
 const i=Number(button.dataset.pos), result=i===1?inside:outside;
 box.querySelector('[data-marker]').setAttribute('transform',`translate(292 ${y[i]})`);
 box.querySelector('[data-disc]').setAttribute('fill',i===1?'#b26345':'#ffe6a2');
 box.querySelector('[data-disc]').setAttribute('stroke',i===1?'#fff3db':'#634700');
 box.querySelector('[data-value]').textContent=text[i];
 box.querySelector('[data-outcome]').textContent=result;
 box.querySelector('[data-announce]').textContent=text[i]+'。'+result;
 for(const b of buttons)b.setAttribute('aria-pressed',String(b===button));
});
box.querySelector('.e145-controls').hidden=false;
