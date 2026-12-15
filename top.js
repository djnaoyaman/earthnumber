'use strict';
(()=>{const b=document.createElement('button');b.type='button';b.className='back-to-top';b.hidden=true;b.setAttribute('aria-label','ページのトップへ戻る');b.title='トップへ戻る';b.textContent='↑';document.body.append(b);let scheduled=false;
const gallery=document.getElementById('selection');
if(gallery && 'IntersectionObserver' in window) {
  const watcher=new IntersectionObserver(([entry])=>{
    b.classList.toggle('over-selection',entry.isIntersecting);
  });
  watcher.observe(gallery);
}
function update(){b.hidden=window.scrollY<500;scheduled=false}window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update)}},{passive:true});b.addEventListener('click',()=>{window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});const target=document.querySelector('h1')||document.querySelector('main');if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true})}});update()})();
