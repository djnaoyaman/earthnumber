/* Only the seven local, reviewed drawing modules supply SVG to these frames. */
(() => {
  'use strict';
  window.ENScenes = Object.create(null);
  const style = `
    :host{--blue:#0033ad;--paper:#fff;--pale:#e9f2ff;--rule:#dce0e0;
      font:500 16px/1.55 Helvetica,Arial,"Yu Gothic",YuGothic,"Hiragino Kaku Gothic ProN","Noto Sans CJK JP",sans-serif;
      letter-spacing:normal;word-break:normal;color:var(--blue);background:#fff;display:block}
    *{box-sizing:border-box}
    :where(svg){display:block;width:100%;height:auto;overflow:visible;fill:var(--blue);color:var(--blue);font-variant-numeric:tabular-nums}
    :where(text:not([fill])){fill:var(--blue)}
    :where(text:not([text-anchor])){text-anchor:middle}
    :where(text:not([font-size])){font-size:24px}
    :where(text:not([font-weight])){font-weight:600}
    @keyframes en-rise{from{transform:scaleY(.001)}}
    @keyframes en-pop{from{transform:scale(.08);opacity:.2}}
    @keyframes en-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
    @keyframes en-soft{from{opacity:.32}}
    @media(prefers-reduced-motion:no-preference){
      :host(:not([data-paused])) svg{animation:en-soft .32s ease-out}
      :host(:not([data-paused])) .en-rise{transform-origin:center bottom;transform-box:fill-box;animation:en-rise .65s cubic-bezier(.22,.72,.26,1) both}
      :host(:not([data-paused])) .en-pop{transform-origin:center;transform-box:fill-box;animation:en-pop .6s cubic-bezier(.22,.72,.26,1) both}
      :host(:not([data-paused])) .en-draw{stroke-dasharray:1;animation:en-draw .85s ease-out both}
    }`;
  function frame(no,on,host) {
    const scene = window.ENScenes[no];
    if(typeof scene!=='function') return null;
    const {art,note,action}=scene(on);
    if(!art || !note || !action) return null;
    if(document.body.classList.contains('motion-paused'))host.setAttribute('data-paused','');
    else host.removeAttribute('data-paused');
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','-4 -4 728 308');
    svg.setAttribute('role','img');
    svg.innerHTML=art;
    const labels=Array.from(svg.querySelectorAll('text'),t=>t.textContent.trim()).filter(Boolean);
    svg.setAttribute('aria-label',labels.length?labels.join('、'):note);
    return {svg,note,action};
  }
  window.ENArt={style,frame};
})();