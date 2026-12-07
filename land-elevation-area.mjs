const el=id=>document.getElementById('le-'+id);
const controls=el('controls');
if(controls) {
  const results=await Promise.all([
    fetch(new URL('./data/etopo-2022-land-elevation.json',import.meta.url)),
    fetch(new URL('./assets/land-elevation-map-rle.bin',import.meta.url))
  ]).then(a=>{if(a.some(r=>!r.ok)) throw Error('data unavailable');return Promise.all([a[0].json(),a[1].arrayBuffer()]);}).catch(()=>null);
  if(results) {
    const [d,buf]=results, raw=new Uint8Array(buf), {width,height}=d.map;
    const codes=new Uint8Array(width*height);
    let cur=0, mapMax=0;
    for(let i=0;i<raw.length;i+=2) {
      if(!raw[i] || raw[i+1]>39 || cur+raw[i]>codes.length) {cur=-1;break;}
      mapMax=Math.max(mapMax,raw[i+1]);
      codes.fill(raw[i+1],cur,cur+=raw[i]);
    }
    if(cur===codes.length) {
      const ctx=el('map').getContext('2d');
      const out=ctx?.createImageData(width,height), input=el('range'), fmt=new Intl.NumberFormat('ja-JP');
      const colors=[[233,246,251],[143,160,183],[0,51,173]];
      const td=[...document.querySelectorAll('[data-le-row]')];
      function render(i,announce=true) {
        if(!Number.isInteger(i) || !d.thresholds[i]) return;
        const {lowerM:t,km2}=d.thresholds[i], pct=100*km2/d.globalLandKm2;
        const title=t===null?'陸地全体':`標高 ${fmt.format(t)} m 以上`, lim=t===null?1:2+t/250;
        const percent=pct<.01 ? '0.01%未満' : `${pct.toFixed(1)}%`;
        el('threshold').textContent=title; el('share').textContent=percent;
        el('area').textContent=`約 ${fmt.format(Math.round(km2))} km²`;
        el('marker').style.width=`${pct}%`;
        input.value=i; input.setAttribute('aria-valuetext',title);
        el('map-note').hidden=mapMax>=lim || km2===0;
        el('map').setAttribute('aria-label',`${title}を青で示す地図。陸地の${percent}`);
        if(out) {
          for(let j=0;j<codes.length;j++) {
            const [r,g,b]=colors[codes[j]===0?0:codes[j]>=lim?2:1], k=j*4;
            out.data[k]=r;out.data[k+1]=g;out.data[k+2]=b;out.data[k+3]=255;
          }
          ctx.putImageData(out,0,0);
        }
        controls.querySelectorAll('button[data-le-target]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.leTarget)===i)));
        td.forEach((row,j)=>row.classList.toggle('is-current',i===j));
        if(announce) el('status').textContent=`${title}、陸地の${percent}`;
      }
      if(out) {
        input.addEventListener('input',()=>render(Number(input.value)));
        controls.querySelectorAll('button[data-le-target]').forEach(b=>b.addEventListener('click',()=>render(Number(b.dataset.leTarget))));
        render(5,false);
        el('static').hidden=true;el('map').hidden=false;controls.hidden=false;
      }
    }
  }
}
