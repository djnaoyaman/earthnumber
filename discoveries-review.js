'use strict';
(()=>{const old=update;
const arrows=q('.pressure-arrows');arrows.innerHTML='<span class="push-right">→</span><span class="push-left">←</span><span class="push-down">↓</span><span class="push-up">↑</span>';
update=function(){old();const depth=+inputs.ocean.value;arrows.style.top=(8+depth/11000*65)+'%';arrows.style.setProperty('--push-size',(20+10*Math.log10(1+1025*9.80665*depth/101325))+'px');arrows.setAttribute('aria-label','深い場所ほど水が強く押すことを、四方からの矢印で表しています。矢印の大きさは正確な圧力の比ではありません。');};Object.values(inputs).forEach(i=>i.addEventListener('input',update));q('#rainArea').addEventListener('change',update);document.querySelectorAll('[data-player] button').forEach(b=>b.addEventListener('click',update));update();
// A moon ruler, not an unexplained apparent change of scale.
const moon=q('#moon-recession .new-scene');const caption=moon.querySelector('small');caption.textContent='月のずれを大きくして見せています。地球と月の、本当の大きさや間のきょりを表す図ではありません。';
const sp=q('#ocean-pressure .new-scene small');sp.textContent='矢印は水がまわりから押すようす。深いほど大きくします。正確な圧力のくらべ方は、数字で見てください。';const key=document.createElement('p');key.className='visual-key';key.textContent=sp.textContent;sp.hidden=true;sp.parentElement.insertAdjacentElement('afterend',key);
})();
