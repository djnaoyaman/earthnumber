export const budget=Object.freeze({incoming:100,reflectedShortwave:29,airAbsorbed:23,surfaceAbsorbed:48,airLongwave:59,surfaceLongwave:12});
export function ledger(b=budget){
 const absorbed=b.airAbsorbed+b.surfaceAbsorbed;
 const longwave=b.airLongwave+b.surfaceLongwave;
 const outgoing=b.reflectedShortwave+longwave;
 if (b.reflectedShortwave+absorbed!==b.incoming || outgoing!==b.incoming) throw new RangeError('Rounded illustration does not close');
 return Object.freeze({incoming:b.incoming,absorbed,longwave,outgoing});
}
const exhibit=typeof document==='undefined'?null:document.querySelector('[data-radiation-budget]');
if(exhibit){
 const controls=exhibit.querySelector('form');
 controls.hidden=false;
 controls.addEventListener('change',e=>{
   if(!e.target.matches('input[name="units"]')) return;
   const watts=e.target.value==='watts';
   exhibit.querySelectorAll('[data-parts]').forEach(n=>{
     const p=Number(n.dataset.parts);
     n.textContent=watts?'約'+Math.round(p*3.4)+' W/m²':String(p);
   });
   exhibit.querySelector('[role="status"]').textContent=watts?'丸めた例を平均の日射約340 W/m²に換算して表示':'入る太陽光を100とした比で表示';
 });
}
