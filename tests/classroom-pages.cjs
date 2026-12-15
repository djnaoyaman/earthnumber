// Run in the repository root with Playwright and a Chromium browser installed.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path'), http=require('node:http'), fs=require('node:fs');
const root=path.resolve(__dirname,'..');
const catalog=JSON.parse(fs.readFileSync(path.join(root,'catalog-data.js'),'utf8')
  .replace(/^const EARTH_CATALOG\s*=\s*/,'').replace(/;\s*$/,''));
const files=[...new Set(catalog.exhibits.map(x=>x.href.split('#')[0]))];
const types={'.html':'text/html;charset=utf-8','.js':'text/javascript','.mjs':'text/javascript',
  '.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.webp':'image/webp',
  '.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
const errors=[];
const server=http.createServer((req,res)=>{
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const file=path.resolve(root,pathname.slice(1)||'index.html');
  if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){
    res.writeHead(404).end();errors.push('Missing '+pathname);return;
  }
  res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');
  fs.createReadStream(file).pipe(res);
});
(async()=>{
  const browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});
  try {
    await new Promise(r=>server.listen(0,'127.0.0.1',r));
    const base='http://127.0.0.1:'+server.address().port+'/';
    const ctx=await browser.newContext({locale:'ja-JP',reducedMotion:'reduce'});
    await ctx.route('**/*',route=>route.request().url().startsWith(base)?route.continue():route.abort());
    let current=0,checked=0;
    async function check(){
      const p=await ctx.newPage();
      p.on('pageerror',e=>errors.push(p.url()+' '+e.message));
      p.setDefaultTimeout(10000);
      while(current<files.length){
        const file=files[current++];
        const group=catalog.exhibits.filter(x=>x.href.split('#')[0]===file);
        await p.setViewportSize({width:1366,height:768});
        await p.goto(base+group[0].href);
        assert.equal(await p.locator('en-plate').count(),group.length,file);
        for(const item of group){
          const plate=p.locator('en-plate[data-number="'+item.number+'"]');
          await plate.evaluate((el,item)=>{
            const root=el.shadowRoot, $=q=>root.querySelector(q);
            const verify=(ok,m)=>{if(!ok)throw Error('Exhibit '+item.number+' '+m)};
            const state=()=>[$('.picture svg').innerHTML,$('.note').textContent];
            const original=state();
            verify($('#q').textContent===item.question,'prompt');
            verify($('.picture svg').getBoundingClientRect().width>0,'drawing');
            verify(new URL($('.show').href).searchParams.get('show')===String(item.number),'projection');
            $('.act').click();
            verify(state().every((v,i)=>v&&original[i]!==v),'switch');
            $('.act').click();
            verify(state().every((v,i)=>v===original[i]),'reset');
            const parent=el.parentElement;
            $('.details').click();
            verify(parent.classList.contains('en-unfold')&&[...parent.children].slice(1)
              .some(c=>c.getBoundingClientRect().height>0),'full content');
            $('.details').click();
            verify(!parent.classList.contains('en-unfold'),'close');
          },item);
          checked++;
        }
        await p.setViewportSize({width:360,height:800});
        assert(await p.locator('en-plate').evaluateAll(els=>els.every(el=>
          el.scrollWidth<=el.clientWidth+1&&el.shadowRoot.querySelector('article').scrollWidth<=innerWidth+1)),file);
      }
    }
    await Promise.all(Array.from({length:4},check));
    const p=await ctx.newPage();
    await p.goto(base+'exhibits.html?show=87');
    await p.locator('#reveal').click();
    await p.locator('#visit').click();
    await p.locator('.en-unfold > en-plate[data-number="87"]').waitFor();
    assert.equal(checked,catalog.exhibits.length);
    assert.deepEqual(errors,[]);
    console.log('Passed '+checked+' exhibits in '+files.length+' documents and a direct source link.');
  }finally{
    await browser.close();
    server.close();
  }
})().catch(e=>{console.error(e);process.exitCode=1});
