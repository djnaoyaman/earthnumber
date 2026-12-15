const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
(async()=>{
  const browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});
  try{
    const p=await browser.newPage({viewport:{width:1280,height:720},reducedMotion:'reduce'});
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    await p.route('https://**',r=>r.abort());
    const url=pathToFileURL(path.resolve(process.argv[2]||'exhibits.html')).href;
    p.setDefaultTimeout(8000);
    await p.goto(url);
    const ok=await p.evaluate(()=>{
      const $=id=>document.getElementById(id);
      const click=(key,name)=>document.querySelector('button[data-'+key+'="'+name+'"]').click();
      const rows=Array.from(document.querySelectorAll('.catalog-row'));
      const visible=()=>rows.filter(x=>!x.hidden);
      const test=(x,m)=>{if(!x)throw Error('Fail '+m);};
      test($('planet').children.length===rows.length,'dot count');
      for(const level of ['all','basic','advanced']){
        click('level',level);
        for(const g of document.querySelectorAll('button[data-genre]')){
          const genre=g.dataset.genre;
          g.click();
          const expected=rows.filter(x=>(level==='all'||level===x.dataset.level)&&(genre==='all'||genre===x.dataset.genre));
          test(+$('hits').textContent===expected.length,level+genre);
          test(document.querySelectorAll('#planet circle:not(.out)').length===expected.length,'planet '+genre);
          let shown=visible();
          while(!$('next').disabled){$('next').click();shown.push(...visible());if(shown.length>rows.length)throw Error('loop');}
          test(expected.length===shown.length&&shown.every((x,i)=>x===expected[i]),'pages');
        }
      }
      $('resetFilters').click();
      const query=q=>{$('catalogSearch').value=q;$('catalogSearch').dispatchEvent(new Event('input'));};
      for(const row of rows){
        query(row.dataset.no.padStart(3,'0'));
        test(visible().length===1&&visible()[0]===row,'number '+row.dataset.no);
        row.querySelector('.present').click();
        test($('stage').open&&new URL($('visit').href).searchParams.get('detail')===row.dataset.no && $('picture').querySelector('svg') && !$('model').hidden,'projection');
        const first=$('picture').innerHTML;
        $('reveal').click();
        test(first!==$('picture').innerHTML && !!$('note').textContent,'change '+row.dataset.no);
        $('reveal').click();
        test(first===$('picture').innerHTML,'reset '+row.dataset.no);
        $('dismiss').click();
      }
      for(const [q,n] of [['０３３',33],['つき',39],['すいあつ',34],['かせい 砂嵐',165],['鉄',31],['みずうみ',87]]){
        query(q);test(visible().some(x=>+x.dataset.no===n),'search '+q);
      }
      query('zzzzz');test(!$('catalogEmpty').hidden&&!location.href.includes('zzzzz'),'empty');
      $('clearAll').click();return rows.length;
    });
    console.log('Passed filters, pages, search and all projections',ok);
    await p.goto(url+'?level=advanced&genre=water');
    assert.equal(await p.locator('#resultTitle').evaluate(n=>n.innerText.includes('海洋')),true);
    await p.goto(url+'?show=87');
    assert(await p.locator('#stage').isVisible());
    await p.keyboard.press('Escape');await p.locator('summary').click();
    for (const width of [320,390,768,1024,1280,1920]){
      await p.setViewportSize({width,height:width===1280?720:width===1920?1080:844});
      for(const kana of [false,true]){
        if(kana)await p.locator('#kana').click();
        if(width<=390)await p.locator('#fold').click();
        const overflow=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
        assert(overflow<=0,'page width '+width+' '+overflow);
        for(const id of [33,87,13,208]){
          await p.locator('button[data-example="'+id+'"]').click();
          const before=await p.locator('#picture').innerHTML();
          await p.locator('#reveal').click();
          const after=await p.locator('#picture').innerHTML();
          assert.notEqual(before,after);
          const dims=await p.locator('#stage').evaluate(el=>[el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight]);
          assert(dims[0]<=0,'projection overflow '+width+' / '+id+' / '+dims);
          if(dims[1]>0)console.log('vertical',width,kana,id,dims);
          await p.locator('#reveal').click();
          assert.equal(before,await p.locator('#picture').innerHTML());
          await p.keyboard.press('Escape');
        }
        if(kana)await p.locator('#kana').click();
      }
    }
    assert.deepEqual(errors,[]);
    const plain=await browser.newPage({javaScriptEnabled:false});await plain.route('https://**',r=>r.abort());
    await plain.goto(url);
    assert.equal(await plain.locator('.catalog-row:visible').count(),ok);
    console.log('Pass: 6 widths, 4 demos, readings on/off, direct link, no JS, zero JS errors');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
