'use strict';
(() => {
  function sharingData() {
    const current=new URL(location.href);
    const canonical=document.querySelector('link[rel="canonical"]')?.href||current.href;
    const url=new URL(canonical);
    url.search='';url.hash='';
    const catalog=typeof EARTH_CATALOG==='undefined'?null:EARTH_CATALOG;
    const normalize=pathname=>pathname.replace(/\/index\.html$/,'/');
    // A fragment identifies a work in the two original collection pages.
    const item=current.hash&&catalog?.exhibits.find(exhibit=>{
      const source=new URL(exhibit.href,current);
      return normalize(source.pathname)===normalize(current.pathname)&&source.hash===current.hash;
    });
    if(item){
      const dedicated=new URL(item.page||item.href.split('#')[0],url);
      return {title:item.question+'｜Earth Number',text:item.question,url:dedicated.href};
    }
    if(current.pathname.endsWith('/exhibits.html')){
      // Shared classifications never contain the free-text search or tracking data.
      for(const [name,options] of [['level',catalog?.levels],['genre',catalog?.genres]]){
        const value=current.searchParams.get(name);
        if(options&&Object.hasOwn(options,value))url.searchParams.set(name,value);
      }
    }
    return {
      title:document.title,
      text:document.querySelector('meta[property="og:title"]')?.content||document.title,
      url:url.href
    };
  }
  document.querySelectorAll('[data-share]').forEach(button=>button.addEventListener('click',async event=>{
    const scope=button.closest('main,section,article,footer')||document;
    const status=scope.querySelector('.share-status')||document.querySelector('.share-status');
    const announce=message=>{if(status)status.textContent=message;};
    const data=sharingData();
    try{
      if(navigator.share){
        await navigator.share(data);
        if (event?.isTrusted) { try { window.minaTrack?.('share', {method:'native'}); } catch {} }
        announce('共有しました。');
      }else{
        await navigator.clipboard.writeText(data.url);
        if (event?.isTrusted) { try { window.minaTrack?.('share', {method:'copy_link'}); } catch {} }
        announce('URLをコピーしました。');
      }
    }catch(error){
      if(error.name!=='AbortError'){
        if(status)announce('このURLを共有できます。 '+data.url);
        else window.prompt('このページのURLをコピー',data.url);
      }
    }
  }));
})();
