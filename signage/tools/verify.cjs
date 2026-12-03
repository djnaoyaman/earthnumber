/* Dev only. Serve repository under /earthnumber then run with Playwright.
 * Optional: EXHIBIT_QR_DECODER=/absolute/path/to/jsQR.js
 */
const assert=require('node:assert/strict');
const {chromium,webkit}=require('playwright');
const fs=require('node:fs');
const home=process.env.EARTH_PREVIEW_URL || 'http://127.0.0.1:19346/earthnumber/signage/';
const browserOptions=process.env.WEBKIT
  ? {engine:webkit, executablePath:process.env.WEBKIT}
  : {engine:chromium, executablePath:process.env.CHROME};
const file = process.env.EXHIBIT_QR_DECODER;
const approved = process.env.EARTH_APPROVED === '1';
const preview = approved ? '' : 'preview=1&';
const docs = new Map([
 ['rain', ['100','L','discoveries.html#rain-volume']],
 ['water',['272.8','km','index.html#water']],
 ['moon',['3.80','m','discoveries.html#moon-recession']],
]);

async function verified(page) {
 await page.waitForFunction(()=>document.querySelector('#status').dataset.state==='ready',{},{timeout:20000});
}
async function ensureWork(page, id) {
 const [amount,unit,anchor]=docs.get(id);
 assert.equal(await page.locator('#select').inputValue(),id);
 assert.equal(await page.locator('#measure .amount').innerText(),amount);
 assert.equal(await page.locator('#measure .unit').innerText(),unit);
 assert.equal(await page.locator('#work-link').getAttribute('href'),'../'+anchor);
 assert(await page.locator('#art > svg').isVisible());
 assert.equal(await page.locator('#edition').innerText().then(t=>t.includes('試作')), !approved);
}
(async()=>{
 const browser=await browserOptions.engine.launch({executablePath:browserOptions.executablePath});
 try {
  for(const [width,height] of [[320,720],[390,844],[768,1024],[1440,900],[1920,1080],[1080,1920]]){
   const p=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
   const errors=[];p.on('pageerror', e=>errors.push(e.message));
   for(const id of docs.keys()){
    await p.goto(home+'?'+preview+'work='+id+'&mode=fixed');
    await ensureWork(p,id);
    assert(await p.locator('#cycle').isDisabled());
    const rect=await p.evaluate(()=>{
     const keys=['art','measure','title','work-link'];
     return {
      width:document.documentElement.scrollWidth, height:document.documentElement.scrollHeight,
      boxes:keys.map(id=>{const {left,right,top,bottom}=document.getElementById(id).getBoundingClientRect();return {id,left,right,top,bottom}})
     };
    });
    assert(rect.width<=width,'horizontal overflow '+width+' '+JSON.stringify(rect));
    if(width>=768){
     assert(rect.height<=height+1,'vertical overflow '+width+' '+JSON.stringify(rect));
     for(const {left,right,top,bottom} of rect.boxes) assert(left>=0&&right<=width+.5&&top>=0&&bottom<=height+.5,'cropped art/number '+width+' '+JSON.stringify(rect));
    }
    if (file && width===1920) {
     await p.addScriptTag({path:file});
     const decoded=await p.evaluate(async()=>{
      const image=document.getElementById('qr');
      await image.decode();
      const surface=Object.assign(document.createElement('canvas'),{width:400,height:400});
      const ctx=surface.getContext('2d');
      ctx.drawImage(image,0,0,400,400);
      const pixels=ctx.getImageData(0,0,400,400);
      return jsQR(pixels.data,pixels.width,pixels.height)?.data;
     });
     assert.equal(decoded,'https://djnaoyaman.github.io/earthnumber/'+docs.get(id)[2]);
    }
    if (process.env.SIGNAGE_SCREENSHOTS && width>=1080) {
     fs.mkdirSync(process.env.SIGNAGE_SCREENSHOTS,{recursive:true});
     await p.screenshot({path:`${process.env.SIGNAGE_SCREENSHOTS}/${id}-${width}x${height}.png`});
    }
   }
   assert.deepEqual(errors,[]);
   console.log('PASS screen, static art/number, QR link and reduced motion', width,height);
   await p.close();
  }
  const context=await browser.newContext({viewport:{width:1920,height:1080}});
  const p=await context.newPage();
  await p.goto(home);
  await verified(p);
  if (!approved){
   assert(await p.locator('#art').isHidden(),'unapproved works must stay out of real mode');
   assert(await p.locator('#cycle').isDisabled());
  } else await ensureWork(p,'rain');
  await p.goto(home+'?'+preview+'work=rain&mode=fixed');
  await verified(p);
  if (!(await p.locator('#full').isDisabled()) && browserOptions.engine === chromium) {
   await p.locator('#full').click();
   await p.waitForFunction(()=>document.fullscreenElement!==null);
   await p.locator('#full').click();
   await p.waitForFunction(()=>document.fullscreenElement===null);
   console.log('PASS enter and exit fullscreen');
  }
  const swInfo=await p.evaluate(async()=>({keys:await caches.keys(), controlled:!!navigator.serviceWorker.controller}));
  assert(swInfo.controlled);assert.equal(swInfo.keys.filter(k=>k.startsWith('earthnumber-signage-')).length,1);
  await p.clock.install(); // accelerate the real 18 s cadence, no testing knob in production
  await p.locator('#cycle').focus();await p.keyboard.press('Enter');
  await p.clock.runFor(18000);await ensureWork(p,'water');
  await p.locator('#pause').focus();await p.keyboard.press('Enter');
  await p.clock.runFor(36000);await ensureWork(p,'water');
  await p.locator('#pause').click();
  await p.clock.runFor(18000);await ensureWork(p,'moon');
  await p.clock.runFor(18000);await ensureWork(p,'rain');
  await p.locator('#select').selectOption('moon');await p.clock.runFor(36000);await ensureWork(p,'moon');
  assert.match(p.url(),/mode=fixed.*work=moon|work=moon.*mode=fixed/);
  console.log('PASS keyboard, fixed, full loop, pause/resume and URL');
  await context.setOffline(true);await p.reload();await verified(p);
  for(const id of docs.keys()){
   await p.locator('#select').selectOption(id);
   await ensureWork(p,id);await p.locator('#qr').evaluate(image=>image.decode());
  }
  console.log('PASS offline reload, all three verified artworks, numbers, logo and QR cache');
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
