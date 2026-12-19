const assert=require('node:assert/strict'); const {pathToFileURL}=require('node:url'); const path=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const URL=pathToFileURL(path.join(__dirname,'index.html')).href;
const STORE='peiwolearn-make10-v1';
async function yes(p,sel){assert.ok(await p.locator(sel).isVisible(),sel)}
async function answer(p,n){await p.locator('[data-answer="'+n+'"]').click()}
async function next(p){await p.locator('#next').click()}
async function record(p){return p.evaluate(k=>JSON.parse(localStorage.getItem(k)),STORE)}
(async()=>{const browser=await chromium.launch(process.env.PLAYWRIGHT_CHANNEL?{channel:process.env.PLAYWRIGHT_CHANNEL}:{});let report=[];
try {for(const width of [320,390,1024]){
 const c=await browser.newContext({viewport:{width,height:780},offline:true,reducedMotion:'reduce'});const p=await c.newPage(), external=[],errors=[];p.on('request',r=>{if(/^https?:/.test(r.url()))external.push(r.url())});p.on('pageerror',e=>errors.push(e.message));
 await p.goto(URL);assert.equal(await p.locator('h1').innerText(),'8 + 5');assert.equal(await p.locator('.ten').count(),0);
 await answer(p,1);assert.equal(await p.locator('.wrong').count(),1);assert.equal(await p.locator('#next').count(),0);
 await p.locator('#help').click();assert.equal(await p.locator('.ten .dot').count(),8);
 await p.locator('#help').click();assert.match(await p.locator('.hint').innerText(),/9 \+ 4/);
 await answer(p,2);await yes(p,'.correct');await next(p);await answer(p,13);await next(p);
 assert.equal(await p.locator('h1').innerText(),'7 + 5');
 for(const absent of ['#help','.hint','.ten','.tree'])assert.equal(await p.locator(absent).count(),0);
 await answer(p,3);await next(p);await answer(p,12);await next(p);
 let d=await record(p);assert.equal(d.lesson.first,false);assert.equal(d.lesson.hint,true);assert.equal(d.transfer.independent,true);
 await p.locator('#mode').click();assert.match(await p.locator('#screen').innerText(),/用过帮助/);assert.equal(await p.locator('#recall').count(),0);
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await p.reload();await p.locator('#again').click();await p.locator('#help').click();await answer(p,2);await next(p);await answer(p,13);await next(p);await answer(p,2);await answer(p,3);await next(p);await answer(p,12);await next(p);
 d=await record(p);assert.equal(d.lesson.first,null);assert.equal(d.transfer.independent,true);
 await p.evaluate(k=>{const x=JSON.parse(localStorage.getItem(k));x.transfer.day='2000-01-01';localStorage.setItem(k,JSON.stringify(x))},STORE);
 await p.reload();await p.locator('#recall').click();assert.equal(await p.locator('h1').innerText(),'6 + 7');assert.equal(await p.locator('#help').count(),0);
 await answer(p,3);await answer(p,4);await next(p);await answer(p,13);await next(p);
 assert.equal((await record(p)).recall.independent,false);await p.locator('#mode').click();assert.match(await p.locator('#screen').innerText(),/隔天复测/);await p.locator('#clear').click();assert.ok(await record(p));await p.locator('#clear').click();assert.equal(await record(p),null);
 assert.deepEqual(external,[]);assert.deepEqual(errors,[]);report.push({width,ok:true,networkRequests:external.length,jsErrors:errors.length});await c.close();
 }
 console.log(JSON.stringify(report,null,2));
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});