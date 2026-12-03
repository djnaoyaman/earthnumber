/* Dev only: use a separate localhost HTTP server and corrupt one cached asset. */
const assert=require('node:assert/strict');
const { chromium } = require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME});
 try {
  const url=process.env.BAD_PREVIEW_URL;
  if (!url) throw Error('Set BAD_PREVIEW_URL to a server with one mismatched runtime file');
  const page=await browser.newPage();
  await page.goto(url+'?preview=1');
  await page.waitForFunction(()=>/準備を確認できません/.test(document.querySelector('#status').textContent),{},{timeout:25000});
  assert.deepEqual(await page.evaluate(async()=>({controller:!!navigator.serviceWorker.controller,caches:(await caches.keys()).filter(key=>key.startsWith('earthnumber-signage-'))})), {controller:false,caches:[]});
  console.log('PASS altered artist bundle cannot register; no partial offline cache accepted');
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
