const root=document.getElementById('deep-ocean-age');
const q=root.querySelector('.wave-controls');const b=[...q.querySelectorAll('button')];q.hidden=false;
const descriptions={atlantic:'北大西洋の深層は約100〜300年。',southern:'南大洋は約300〜500年。',pacific:'北太平洋の中深層では、長い所で約1,300〜1,400年。'};
for(const x of b)x.addEventListener('click',()=>{
 for(const el of b)el.setAttribute('aria-pressed',String(x===el));
 for(const el of root.querySelectorAll('.age-row'))el.dataset.active=String(el.dataset.water===x.dataset.ageSelect);
 root.querySelector('.age-status').textContent=descriptions[x.dataset.ageSelect]+' 比較の目盛りは変わりません。';
});
