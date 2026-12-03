const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict');
const url=process.env.PREVIEW||'http://127.0.0.1:8833/altitude-pressure.html';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});
 for(const [width,height] of [[320,720],[390,844],[768,1024],[1440,900],[1920,1080],[1080,1920]]){
  const p=await browser.newPage({viewport:{width,height},hasTouch:width<500,reducedMotion:'reduce'}), errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  assert.equal((await p.goto(url)).status(),200);
  const r=p.locator('#altitude-input'),l=p.locator('#selected-pressure-line'), d=p.locator('#selected-pressure-dot');
  await p.waitForFunction(()=>document.body.dataset.ready==='true');
  const vals=async()=>[await p.locator('#read-altitude').textContent(),await p.locator('#read-kpa').textContent(),await p.locator('#read-sea-pct').textContent()];
  assert.deepEqual(await vals(),['5.0','54.0','53']);
  assert.ok(await p.locator('.gallery').evaluate(e=>e.getBoundingClientRect().bottom < innerHeight),width+' gallery extends past first screen');
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),width+' horizontal overflow');
  assert.equal(await l.getAttribute('x2'),'296.428');
  assert.equal(await d.getAttribute('cy'),'204.500');
  await r.focus();await p.keyboard.press('Home');
  assert.deepEqual(await vals(),['0.0','101.3','100']);assert.equal(await l.getAttribute('x2'),'456.000');assert.equal(await d.getAttribute('cy'),'348.000');
  await p.keyboard.press('End');
  assert.deepEqual(await vals(),['10.0','26.5','26']);assert.equal(await l.getAttribute('x2'),'203.445');assert.equal(await d.getAttribute('cy'),'61.000');
  await p.keyboard.press('ArrowLeft');assert.match(await r.getAttribute('aria-valuetext'),/9\.9 キロメートル/);
  assert.match(await p.locator('#pressure-summary').textContent(),/9.9 km/);
  assert.deepEqual(errors,[]);
  if(process.env.ART_DIR&&[390,1440].includes(width)){await r.fill('5000');await r.evaluate(e=>e.blur());await p.screenshot({path:`${process.env.ART_DIR}/altitude-${width}.png`});}
  await p.close();console.log('PASS Chromium '+width+'×'+height);
 }
 const n=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});await n.goto(url);
 assert.ok(await n.locator('#altitude-input').isDisabled());assert.equal(await n.locator('#read-kpa').textContent(),'54.0');assert.equal(await n.locator('#selected-pressure-line').getAttribute('x2'),'296.428');
 assert.match(await n.locator('noscript p').textContent(),/5 km/);console.log('PASS static no-JS 5 km');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
