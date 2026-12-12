export const meteorSpeeds=Object.freeze({geminids:35,perseids:61,leonids:71});
export const allowedSeconds=Object.freeze([.25,.5,1]);
export function meteorDistances(seconds){
 if(!allowedSeconds.includes(seconds))return null;
 return Object.fromEntries(Object.entries(meteorSpeeds).map(([k,v])=>[k,v*seconds]));
}
export function showInterval(seconds,root=document){
 const distances=meteorDistances(seconds);if(!distances)return;
 for(const k of Object.keys(distances)){
  const row=root.querySelector('[data-meteor="'+k+'"]');
  row.querySelector('output').textContent=distances[k]+' km';
  row.querySelector('.m-streak').style.width=(100*distances[k]/75).toFixed(3)+'%';
 }
 for(const b of root.querySelectorAll('[data-m-time]'))b.setAttribute('aria-pressed',String(Number(b.dataset.mTime)===seconds));
 root.querySelector('#m-time-summary').textContent=seconds+' 秒の比較：'+Object.values(distances).join('、')+' km';
}
if(typeof document!=='undefined'){
 const c=document.querySelector('#m-time-controls');
 for(const b of c?.querySelectorAll('[data-m-time]')??[])b.addEventListener('click',()=>showInterval(Number(b.dataset.mTime)));
 if(c)c.hidden=false;
}
