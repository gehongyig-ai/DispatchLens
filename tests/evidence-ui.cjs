// Repeatable carton evidence regression. Run from project root using Playwright.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {readFileSync:read,writeFileSync:write,mkdirSync,mkdtempSync,rmSync,copyFileSync}=require('node:fs');
const {resolve,join}=require('node:path');
const {pathToFileURL}=require('node:url');
const {spawnSync}=require('node:child_process');
(async()=>{
 mkdirSync('_build',{recursive:true});
 const dir=mkdtempSync(resolve('_build/evidence-')),file=join(dir,'DispatchLens.html');
 copyFileSync(process.env.DL_HTML||'DispatchLens.html',file);
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
 const ctx=await b.newContext({offline:true,viewport:{width:1280,height:800}});
 const p=await ctx.newPage(),errors=[];p.setDefaultTimeout(5500);
 ctx.on('request',r=>{if(!/^(blob:|file:)/.test(r.url()))errors.push(r.url())});
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await p.goto(pathToFileURL(file).href);
 const q=s=>p.locator(s),click=s=>q(s).click(),txt=s=>q(s).innerText();
 const press=key=>p.keyboard.press(key),enter=async s=>{await q(s).focus();await press('Enter')};
 const plan=read('fixtures/split-cartons-match.csv','utf8').trimEnd()+'\n'+Array.from({length:84},(_,i)=>'SYN-A01,002,SA,M'+String(i).padStart(3,'0')+',PCE,1').join('\n');
 const input=join(dir,'batch.csv');write(input,plan);
 const cli=spawnSync(process.execPath,['bin/dispatchlens-cartons.mjs','--json','examples/split.edi',input]);
 assert.equal(cli.status,1);
 const rows=JSON.parse(cli.stdout).rows;assert.equal(rows.length,87);
 await enter('#run');await enter('#cartonOpen');await q('#planFile').setInputFiles(input);
 await q('#ctRows [data-plan-row="5"]').waitFor();
 const evidence=async n=>{
   const r=rows.find(x=>x.plan_row===n),s='#ctRows [data-plan-row="'+n+'"]';
   assert.equal(r.outcome,'MISSING');
   await enter(s);
   assert.ok((await txt('#ctProof')).includes(plan.split('\n')[n-1]));
   assert.equal(await q('#raw .active').getAttribute('data-segment'),String(r.cps_source.segment));
   const marked=await q('#ctRows .ct-selected [data-plan-row]').evaluateAll(a=>a.map(b=>+b.dataset.planRow));
   console.log('P'+n,r.key,'CPS #'+r.cps_source.segment,'highlighted plan',marked);
   assert.deepEqual(marked,[n],'carton evidence must highlight exactly the selected plan key');
 };
 await evidence(5);await evidence(6);
 await click('#language');
 assert.equal(await q('#ctRows .ct-selected [data-plan-row]').getAttribute('data-plan-row'),'6');
 await evidence(41);
 await enter('#ctNext');await evidence(42);await evidence(81);
 await enter('#ctNext');await evidence(82);await evidence(88);
 await enter('#ctPrev');await enter('#ctPrev');
 await evidence(5);
 await click('#ctRows [data-segment="10"]');
 assert.ok(await q('#ctProof').isHidden());
 assert.equal(await q('#ctRows .ct-selected [data-plan-row]').getAttribute('data-plan-row'),'2');
 await click('#ctRows tr[data-outcome="MISSING"] td:first-child button >> nth=0');
 assert.equal(await q('#ctRows .ct-selected').count(),0,'CPS alone does not identify one item');
 await click('#briefButton');assert.equal(await q('#paper [data-part="cartons"] tr[data-outcome]').count(),84);
 await press('Escape');
 const [download]=await Promise.all([p.waitForEvent('download'),click('#ctExport')]);
 assert.deepEqual(read(await download.path()),cli.stdout);assert.deepEqual(errors,[]);
 console.log('PASS 87 rows across three pages, keyboard, exact plan proof, shared CPS, QTY reset, brief, CLI bytes and offline mode');
 }finally{await b.close();rmSync(dir,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exitCode=1});
