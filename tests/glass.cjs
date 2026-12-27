// Offline interaction regression for the 0.3.3 presentation-only layer.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const {resolve}=require('node:path');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
 const context=await browser.newContext({offline:true,viewport:{width:1440,height:900},reducedMotion:'no-preference'});
 const p=await context.newPage(); const errors=[],requests=[];
 context.on('request',r=>{if(!/^(file:|blob:)/.test(r.url()))requests.push(r.url())}); p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await p.goto(pathToFileURL(resolve('DispatchLens.html')).href); await p.locator('#cases button').nth(2).click(); await p.locator('#run').click();
 const theme=p.locator('#theme'), header=p.locator('header');
 await theme.hover(); const bb=await theme.boundingBox();
 await p.mouse.move(bb.x+5,bb.y+bb.height/2);await p.waitForFunction(()=>document.querySelector('#theme').dataset.glint==='w');
 const west=await theme.evaluate(e=>getComputedStyle(e).backgroundImage); assert.match(west,/13%/);
 await p.mouse.move(bb.x+bb.width-5,bb.y+bb.height/2);await p.waitForFunction(()=>document.querySelector('#theme').dataset.glint==='e');
 const east=await theme.evaluate(e=>getComputedStyle(e).backgroundImage);assert.match(east,/87%/);assert.notEqual(east,west);
 assert.equal(await theme.getAttribute('style'),null);
 for(const [w,h] of [[1440,900],[1280,800],[1100,800],[390,844]]){
  await p.setViewportSize({width:w,height:h});
  const dimensions=await p.evaluate(()=>['#theme','#language','#download','#run','#import','#rules','#cases button','#evidence .switch button'].map(sel=>{const r=document.querySelector(sel).getBoundingClientRect();return [sel,r.width,r.height]}));
  assert.ok(dimensions.every(([,w,h])=>w>=39.99&&h>=39.99),JSON.stringify(dimensions));
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
 await p.setViewportSize({width:1440,height:900});
 await p.mouse.move(bb.x+bb.width/2,bb.y+bb.height/2); await p.mouse.down();
 await p.waitForFunction(()=>{const t=getComputedStyle(document.querySelector('#theme')).transform;return t.startsWith('matrix(')&&Number(t.split('(')[1].split(',')[0])<.99});
 await p.mouse.move(10,180);await p.mouse.up();
 assert.equal(await p.locator('html').getAttribute('data-theme'),'dark');
 const solid=await p.evaluate(()=>['main','#evidence','#summary th'].map(s=>{const c=getComputedStyle(document.querySelector(s));return [c.backgroundColor,c.backdropFilter]}));
 assert.ok(solid.every(([c,f])=>c.startsWith('rgb(')&&f==='none'),JSON.stringify(solid));
 await p.emulateMedia({reducedMotion:'reduce'});
 await theme.hover(); assert.equal(await theme.getAttribute('data-glint'),null); await p.mouse.down(); assert.equal(await theme.evaluate(e=>getComputedStyle(e).transform),'none'); assert.equal(await theme.evaluate(e=>getComputedStyle(e).transitionDuration),'0s'); await p.mouse.move(10,180);await p.mouse.up();
 const cdp=await context.newCDPSession(p);await cdp.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-transparency',value:'reduce'}]});
 assert.equal(await header.evaluate(e=>getComputedStyle(e).backdropFilter),'none');
 assert.equal(await header.evaluate(e=>getComputedStyle(e).backgroundImage),'none');
 await cdp.send('Emulation.setEmulatedMedia',{features:[]}); await p.emulateMedia({forcedColors:'active'});
 assert.equal(await header.evaluate(e=>getComputedStyle(e).backdropFilter),'none');
 await p.emulateMedia({forcedColors:'none'}); assert.equal(await p.locator('#summary tr[data-outcome]').count(),3);
 assert.deepEqual(errors,[]); assert.deepEqual(requests,[]);
 console.log('PASS glass controls: directional glint without inline style, 40px targets at four widths, pressed transform, no-motion fallback, reduced-transparency and forced-color degradation, opaque evidence, preserved result and zero external requests/errors');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
