export function dailyRange(highs,lows){
 if(!Array.isArray(highs)||!Array.isArray(lows)||!highs.length||!lows.length||![...highs,...lows].every(Number.isFinite))throw new RangeError('Numeric extrema required');
 const d=Math.max(...highs)-Math.min(...lows);if(d<0)throw new RangeError('Inverted extrema');return d;
}
const root=typeof document==='undefined'?null:document.getElementById('tidal-range');
if(root){
 const phases={new:[133,114,'新月：地球から見て月と太陽はほぼ同じ方向。潮を起こす効果が強め合い、満潮と干潮の差が大きくなりやすくなります。','太陽、月、地球がほぼ一直線。'],quarter:[188,59,'上弦：地球から見た月と太陽の方向はほぼ直角。二つの潮を起こす効果が一部打ち消し合い、満潮と干潮の差は小さくなりやすくなります。','地球を中心に、月と太陽の方向はほぼ直角。'],full:[243,114,'満月：地球から見て月と太陽はほぼ反対方向。新月のころと同じく、潮を起こす効果が強め合います。','太陽、地球、月がほぼ一直線。']};
 const controls=root.querySelector('.wave-controls');const buttons=[...controls.querySelectorAll('button')];controls.hidden=false;
 for(const b of buttons)b.addEventListener('click',()=>{
  const p=phases[b.dataset.phase];if(!p)return;
  for(const a of buttons)a.setAttribute('aria-pressed',String(a===b));
  root.querySelector('#tide-moon').setAttribute('transform',`translate(${p[0]} ${p[1]})`);
  root.querySelector('#phase-status').textContent=p[2];
  root.querySelector('.tide-diagram').setAttribute('aria-label',b.textContent+'の模式図。'+p[3]);
 });
}
