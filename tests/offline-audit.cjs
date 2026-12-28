// Offline race, hostile input, size and keyboard tests. DL_HTML can target a clean build.
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const {readFileSync:read}=require('node:fs'),{resolve}=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
 const ctx=await b.newContext({offline:true,viewport:{width:640,height:400},deviceScaleFactor:2});
 const p=await ctx.newPage(),errors=[];p.setDefaultTimeout(6500);
 ctx.on('request',r=>{if(!/^(file:|blob:)/.test(r.url()))errors.push(r.url())});
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 // Only a named test file is delayed. Use the browser's real File read for its bytes.
 await p.addInitScript(()=>{
  const original=File.prototype.arrayBuffer;
  File.prototype.arrayBuffer=async function(){
   if(this.name.startsWith('hold-'))await new Promise(res=>window.resumeFile=res);
   return original.call(this)
  };
 });
 await p.goto(pathToFileURL(resolve(process.env.DL_HTML||'DispatchLens.html')).href);
 const q=s=>p.locator(s),click=s=>q(s).click(),txt=s=>q(s).innerText();
 const press=k=>p.keyboard.press(k),enter=async s=>{await q(s).focus();await press('Enter')};
 const load=(id,b,name='data.csv')=>q('#'+id).setInputFiles({name,mimeType:'text/plain',buffer:Buffer.from(b)});
 const release=async()=>p.evaluate(async()=>{
   const r=window.resumeFile;window.resumeFile=null;r();
   await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
 });
 const pending=()=>p.waitForFunction(()=>!!window.resumeFile);
 const ready=()=>p.waitForFunction(()=>!/正在读取|Reading/.test(document.querySelector('#notice').textContent));
 const file=f=>read(f),edi=file('examples/split.edi'),csv=file('examples/split.csv'),ok=file('fixtures/split-cartons-match.csv');
 const active=async()=>p.evaluate(()=>document.activeElement.id);
 await click('#import');await load('edi',edi,'hold-old.edi');await pending();
 await q('#cases button').nth(3).click();await enter('#run');await release();
 assert.match(await txt('#issues'),/ROOT_COUNT/);assert.ok(await q('#cartonOpen').isHidden());
 await enter('#briefButton');assert.match(await txt('#paper'),/Source blocked/);assert.doesNotMatch(await txt('#paper'),/SYN-A01/);await press('Escape');
 await click('#import');await load('edi',edi,'a.edi');await ready();
 await load('csv',csv,'hold-match.csv');await pending();await load('csv',read('examples/discrepancy.csv'));await ready();await enter('#run');await release();
 assert.match(await txt('#notice'),/差异/);assert.equal(await q('#summary tr[data-outcome]').count(),3);
 await enter('#cartonOpen');await load('planFile',ok,'hold-ok.csv');await pending();
 assert.ok(await q('#briefButton').isDisabled());assert.ok(await q('#ctExport').isDisabled());
 await load('planFile',read('fixtures/split-cartons.csv'));await q('#ctRows [data-plan-row="2"]').waitFor();await release();
 assert.match(await txt('#cartonState'),/差异/);
 await load('planFile',ok,'hold-clear.csv');await pending();await click('#ctClear');await release();
 assert.ok(await q('#ctExport').isDisabled());assert.match(await txt('#cartonState'),/未核对/);
 await load('planFile',ok,'hold-batch.csv');await pending();await load('edi',file('fixtures/0903-swap.edi'),'b.edi');await ready();await click('#run');await release();
 assert.match(await txt('#batch'),/EDU-0903/);assert.ok(await q('#ctExport').isDisabled());
 await enter('#briefButton');assert.equal(await q('#paper tr').count(),0);
 for(const part of ['shipment','cartons'])assert.match(await txt('#paper [data-part="'+part+'"]'),/Not supplied/);
 await press('Escape');console.log('PASS 5 deterministic stale-read races: case, manifest, plan, clear and replacement EDI');
 const x='<img src="offline-test" onerror="window.bad=1">';
 await load('edi',edi,'<button>.edi');await load('csv',x,'<a>.csv');await ready();await click('#run');
 assert.match(await txt('#issues'),/CSV_HEADER/);await click('#showcsv');assert.ok((await txt('#raw')).includes(x));
 await click('#cartonOpen');await load('planFile',x,'<i>.csv');await click('#ctError [data-plan-row="1"]');
 assert.ok((await txt('#ctProof')).includes(x));assert.equal(await q('#raw img,#ctProof img,#ctHint i,#filename a').count(),0);
 await click('#briefButton');assert.equal(await q('#paper img').count(),0);assert.doesNotMatch(await txt('#paper'),/onerror|offline-test/);
 await press('Escape');assert.ok(!await p.evaluate(()=>window.bad));
 await load('edi',Buffer.from([0,255,10]),'binary.edi');await ready();await enter('#run');
 assert.ok(await q('#cartonOpen').isHidden());assert.equal(await q('#summary tr').count(),0);
 console.log('PASS text-only rendering, unsafe markup, binary input, no partial results');
 const pad=(buf,len,ch=10)=>Buffer.concat([buf,Buffer.alloc(len-buf.length,ch)]);
 await load('edi',pad(edi,1048576),'limit.edi');await ready();assert.ok(await q('#run').isEnabled());
 await click('#run');assert.equal(await q('#batch').innerText(),'SYN-A01');
 await load('edi',pad(edi,1048577),'over.edi');await ready();assert.ok(await q('#run').isDisabled());assert.ok(await q('#briefButton').isHidden());
 await load('edi',edi,'small.edi');await load('csv',pad(csv,262144,65));await ready();await click('#run');
 assert.ok(await q('#download').isEnabled());assert.doesNotMatch(await txt('#notice'),/整票清册相符/);
 await click('#cartonOpen');await load('planFile',pad(ok,262144,65));await q('#ctError strong').waitFor();
 assert.ok(await q('#ctExport').isEnabled());assert.doesNotMatch(await txt('#cartonState'),/逐箱相符/);
 await load('planFile',pad(ok,262145));await q('#ctError').getByText(/256 KiB/).waitFor();assert.ok(await q('#ctExport').isDisabled());
 await load('csv',pad(csv,262145));await ready();assert.ok(await q('#run').isDisabled());assert.ok(await q('#briefButton').isHidden());
 console.log('PASS 1 MiB EDI, 256 KiB manifest and plan accepted for processing, plus one byte rejected');
 await q('#cases button').nth(2).click();await enter('#run');await enter('#briefButton');
 assert.equal(await active(),'briefPrint');await press('Escape');assert.equal(await active(),'briefButton');
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 const cdp=await ctx.newCDPSession(p);
 await cdp.send('Emulation.setPageScaleFactor',{pageScaleFactor:2});
 assert.equal(await p.evaluate(()=>visualViewport.scale),2);
 await enter('#briefButton');await press('Shift+Tab');await press('Space');
 assert.equal(await q('#briefAll').isChecked(),true);
 await press('Escape');assert.equal(await active(),'briefButton');
 await cdp.send('Emulation.setPageScaleFactor',{pageScaleFactor:1});
 console.log('PASS Chromium 2x visual zoom: keyboard open, show-all and return focus');
 await p.setViewportSize({width:320,height:600});await enter('#language');await enter('#briefButton');
 assert.ok(await q('#brief').evaluate(e=>e.scrollWidth<=e.clientWidth));
 const section='#paper [data-part="shipment"]';
 assert.ok(await q(section).evaluate(e=>e.scrollWidth>e.clientWidth));
 await press('Tab');assert.equal(await active(),'briefClose');
 await press('Tab');
 assert.ok(await q(section).evaluate(e=>e===document.activeElement),'Tab must reach the horizontally scrollable evidence table');
 await press('End');for(let i=0;i<5;i++)await press('ArrowRight');
 await p.waitForFunction(()=>document.querySelector('#paper [data-part="shipment"]').scrollLeft>0);
 await press('Tab');assert.equal(await active(),'briefAll');
 await press('Shift+Tab');assert.ok(await q(section).evaluate(e=>e===document.activeElement));
 await press('Escape');assert.equal(await active(),'briefButton');assert.deepEqual(errors,[]);
 console.log('PASS 640 CSS px at 2x density, 320px English brief, keyboard evidence scroll, reverse Tab, Escape, no external requests or errors');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
