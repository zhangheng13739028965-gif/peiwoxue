const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const path = require('node:path');
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const url=name=>pathToFileURL(path.join(__dirname,'animations',name)).href;
(async()=>{
 const browser=await chromium.launch(process.env.PLAYWRIGHT_CHANNEL?{channel:process.env.PLAYWRIGHT_CHANNEL}:{});
 const rows=[];
 try {
 for(const width of [320,390,768]){
   const c=await browser.newContext({viewport:{width,height:820},offline:true,reducedMotion:'reduce'});
   const page=await c.newPage(),errors=[],external=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('request',r=>{if(/^https?:/.test(r.url()))external.push(r.url())});
   const assertFits=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.goto(url('index.html')); await assertFits();
   assert.equal(await page.locator('section').count(),3);
   await page.locator('a[href="fold-box.html"]').click();
   await assertFits();
   for(let i=0;i<3;i++){
    await page.locator('[data-q="'+i+'"]').click();
    await page.locator('#next').click(); await page.locator('#next').click();
    await page.waitForFunction(()=>document.querySelector('#fold').querySelectorAll('polygon').length===6);
    const step=await page.locator('#step').innerText();
    assert.match(step,[/就是底面/,/共四个侧面/,/共五个面/][i]);
    assert.equal(await page.locator('#next').isDisabled(),true);
    await page.locator('#prev').click(); assert.match(await page.locator('#step').innerText(),/2 \/ 3/);
   }
   await page.goto(url('make-ten.html')); await assertFits();
   for(let i=0;i<2;i++){
    await page.locator('[data-q="'+i+'"]').click();
    await page.locator('#next').click(); await page.locator('#next').click();
    assert.match(await page.locator('#step').innerText(),i===0?/10＋2＝12/:/10＋3＝13/);
    await page.locator('#again').click(); assert.match(await page.locator('#step').innerText(),/1 \/ 3/);
   }
   await page.goto(url('index.html'));
   await page.locator('video').evaluate(v=>{v.muted=true;return v.play()});
   await page.waitForFunction(()=>{const v=document.querySelector('video');return v.readyState>=2&&v.currentTime>.2&&v.videoWidth===960},null,{timeout:6000});
   const v=await page.locator('video').evaluate(v=>({duration:v.duration,width:v.videoWidth,height:v.videoHeight,played:v.currentTime}));
   assert.ok(v.duration>34&&v.duration<36); assert.equal(v.height,540);
   await page.locator('video').evaluate(v=>v.pause());
   await assertFits();
   assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
   rows.push({width,foldQuestions:3,makeTenQuestions:2,video:v,external:0,jsErrors:0});
   await c.close();
 }
 console.log(JSON.stringify(rows,null,2));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
