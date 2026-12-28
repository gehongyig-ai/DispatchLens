const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {readFileSync:read,copyFileSync,mkdirSync,mkdtempSync,rmSync}=require('node:fs');
const {resolve,join}=require('node:path');
const {pathToFileURL}=require('node:url');
const {spawnSync}=require('node:child_process');
(async()=>{
 mkdirSync('_build',{recursive:true});
 const dir=mkdtempSync(resolve('_build/cartons-ui-')),file=join(dir,'DispatchLens.html');
 copyFileSync('DispatchLens.html',file);
 const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
 const ctx=await b.newContext({offline:true,viewport:{width:1280,height:800}}),p=await ctx.newPage(),errors=[];
 ctx.on('request',x=>{if(!/^(file:|blob:)/.test(x.url()))errors.push(x.url())});
 p.on('pageerror',x=>{errors.push(x.message);console.error(x.message)});
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 const q=s=>p.locator(s),click=s=>q(s).click(),txt=s=>q(s).innerText();
 const cli=(...args)=>spawnSync(process.execPath,['bin/dispatchlens-cartons.mjs','--json',...args]).stdout;
 const shot=async name=>{if(process.env.CT_SHOTS)await p.screenshot({path:join(process.env.CT_SHOTS,name+'.png'),animations:'disabled'})};
 async function save(s){
  const [dl]=await Promise.all([p.waitForEvent('download'),click(s)]);
  return read(await dl.path());
 }
 const load=async file=>{await q('#planFile').setInputFiles(file);await p.waitForFunction(()=>!/正在读计划|Reading plan/.test(document.querySelector('#cartonState').textContent))};
 const show=async()=>{await click('#run');await click('#cartonOpen')};
 p.setDefaultTimeout(5500);
 await p.goto(pathToFileURL(file).href);
 await show();assert.match(await txt('#notice'),/整票清册相符/);
 assert.match(await txt('#cartonState'),/未核对各箱/);assert.ok(await q('#ctExport').isDisabled());
 const old=await save('#download');
 await q('#ctSwap').focus();await q('#ctSwap').press('Enter');
 assert.equal(await q('#ctRows tr[data-outcome]').count(),3);
 assert.deepEqual(await q('#ctRows tr[data-outcome] td:nth-child(5)').allTextContents(),['+4','0','-4']);
 assert.match(await txt('#cartonState'),/差异/);
 for(const [n,row,cps,amount] of [[10,2,'002',11],[12,3,'002',3],[16,4,'003',7]]){
  await click('#ctRows [data-segment="'+n+'"]');
  assert.match(await txt('#raw .active'),new RegExp('QTY\\+12:'+amount+':PCE'));
  assert.match(await txt('#ctRows tr.ct-selected'),new RegExp(cps));
  await click('#ctRows [data-plan-row="'+row+'"]');
  assert.ok((await txt('#ctProof')).includes(read('fixtures/split-cartons.csv','utf8').split('\n')[row-1]));
 }
 assert.match(await txt('#ctLayer'),/未通过/);
 await click('#ctRows [data-plan-row="2"]');assert.match(await txt('#raw .active'),/QTY\+12:11:PCE/);
 await click('#ctRows [data-segment="12"]');assert.ok(await q('#ctProof').isHidden());
 await click('#ctRows [data-plan-row="4"]');
 await shot('split');
 assert.deepEqual(await save('#ctExport'),cli('examples/split.edi','fixtures/split-cartons.csv'));
 assert.deepEqual(await save('#download'),old);
 await click('#language');assert.match(await txt('#cartonState'),/mismatch/);
 await click('#theme');await click('#language');
 await click('#ctMatch');assert.match(await txt('#cartonState'),/逐箱相符/);
 assert.deepEqual(await save('#ctExport'),cli('examples/split.edi','fixtures/split-cartons-match.csv'));
 await click('#ctClear');assert.ok(await q('#ctExport').isDisabled());assert.equal(await q('#ctRows tr').count(),0);
 console.log('PASS offline file:// · keyboard, A split +4/0/-4, plan rows 2–4, EDI #10/12/16, control, EN, theme, both JSON downloads');
 await load('fixtures/split-cartons.csv');
 const bad=read('fixtures/split-cartons.csv','utf8')+'SYN-A01,002,SA,00041,PCE,3\n';
 await load({name:'bad.csv',mimeType:'text/csv',buffer:Buffer.from(bad)});
 assert.match(await txt('#ctError'),/PLAN_DUPLICATE/);assert.equal(await q('#ctRows tr').count(),0);
 await click('#ctError [data-plan-row="5"]');assert.match(await txt('#ctProof'),/00041,PCE,3/);
 await click('#ctError [data-segment="7"]');assert.match(await txt('#raw .active'),/CPS\+002/);
 await load({name:'html.csv',mimeType:'text/csv',buffer:Buffer.from('<img src=x onerror=alert(1)>')});
 await click('#ctError [data-plan-row="1"]');assert.equal(await q('#ctProof img').count(),0);
 for(const buffer of [Buffer.from([0xff]),Buffer.alloc(262145)]){
  await load({name:'input.csv',mimeType:'text/csv',buffer});
  assert.match(await txt('#ctError'),/256 KiB/);assert.ok(await q('#ctExport').isDisabled());
 }
 await load('fixtures/split-cartons-match.csv');
 await q('#cases button').nth(1).click();await show();
 assert.ok(await q('#ctExport').isDisabled());assert.equal(await q('#ctRows tr').count(),0);
 await load('fixtures/pallet-cartons.csv');assert.match(await txt('#cartonState'),/逐箱相符/);
 assert.deepEqual(await save('#ctExport'),cli('examples/pallet.edi','fixtures/pallet-cartons.csv'));
 console.log('PASS duplicate row and CPS traces, text-only rendering, size and UTF-8, input invalidation, pallet and distinct units');
 await click('#import');
 await q('#edi').setInputFiles('fixtures/0903-swap.edi');
 await q('#csv').setInputFiles('fixtures/0903.csv');await show();
 await load('fixtures/0903-cartons.csv');assert.match(await txt('#notice'),/整票清册相符/);
 assert.deepEqual(await q('#ctRows tr[data-outcome] td:nth-child(5)').allTextContents(),['-2','+2']);
 assert.deepEqual(await save('#ctExport'),cli('fixtures/0903-swap.edi','fixtures/0903-cartons.csv'));
 await p.setViewportSize({width:390,height:844});
 await q('#cartonPanel').scrollIntoViewIfNeeded();
 await shot('mobile');
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await click('#ctRows [data-segment="12"]');assert.match(await txt('#raw .active'),/QTY\+12:8:PCE/);
 await q('#edi').setInputFiles('fixtures/0903-plan.edi');assert.equal(await q('#cartonPanel').isVisible(),false);
 await show();assert.match(await txt('#notice'),/未核对清册/);
 assert.equal(await q('#ctRows tr').count(),0);
 await load('fixtures/0903-cartons.csv');assert.match(await txt('#cartonState'),/逐箱相符/);
 await q('#edi').setInputFiles('examples/root-count.edi');await click('#run');
 assert.ok(await q('#cartonOpen').isHidden());assert.ok(await q('#ctExport').isDisabled());
 assert.deepEqual(errors,[]);
 console.log('PASS SKU 0903 -2/+2 vs control, mobile picking and source change, absent manifest, invalid EDI, no network or JS/CSP errors');
 }finally{await b.close();rmSync(dir,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exitCode=1});
