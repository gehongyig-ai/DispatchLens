// Single HTML entry point, real downloads and a byte-for-byte MoonBit CLI oracle.
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const {readFileSync:read,copyFileSync,mkdirSync,mkdtempSync,rmSync}=require('node:fs');
const {join,resolve}=require('node:path'),{pathToFileURL}=require('node:url'),{spawnSync}=require('node:child_process');
(async()=>{
 mkdirSync('_build',{recursive:true});
 const dir=mkdtempSync(resolve('_build/edit-')),html=join(dir,'DispatchLens.html');
 copyFileSync(process.env.DL_HTML||'DispatchLens.html',html);
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
 const ctx=await b.newContext({offline:true,viewport:{width:1280,height:800}}),p=await ctx.newPage(),errors=[];
 p.setDefaultTimeout(5500);
 ctx.on('request',r=>{if(!/^(file:|blob:)/.test(r.url()))errors.push(r.url())});
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 await p.goto(pathToFileURL(html).href);
 const q=s=>p.locator(s),click=s=>q(s).click(),txt=s=>q(s).innerText(),press=k=>p.keyboard.press(k);
 const enter=async s=>{await q(s).focus();await press('Enter')};
 const field=(i,f)=>q('#editRows .plan-entry').nth(i).locator('[data-col="'+f+'"]');
 const row=async(i,cps,item,qty,scheme='SA',unit='PCE')=>{
   if(i===await q('#editRows .plan-entry').count())await click('#editAdd');
   await field(i,'cps').fill(cps);await field(i,'scheme').selectOption(scheme);
   await field(i,'item').fill(item);await field(i,'unit').selectOption(unit);await field(i,'quantity').fill(qty);
 };
 const save=async s=>{const [dl]=await Promise.all([p.waitForEvent('download'),click(s)]);return read(await dl.path())};
 const cli=(edi,csv)=>spawnSync(process.execPath,['bin/dispatchlens-cartons.mjs','--json',edi,csv]).stdout;
 const empty=async()=>{for(const k of ['item','quantity','cps','scheme','unit'])assert.equal(await field(0,k).inputValue(),'')};
 const reject=async re=>{await enter('#editApply');assert.ok(await q('#planEditor').isVisible());assert.match(await txt('#editError'),re)};
 const cancel=async stay=>{
   const answer=p.waitForEvent('dialog').then(async d=>{assert.equal(d.type(),'confirm');if(stay)await d.dismiss();else await d.accept()});
   await Promise.all([press('Escape'),answer]);assert.equal(await q('#planEditor').isVisible(),stay);
 };
 await enter('#run');await enter('#cartonOpen');
 assert.equal(await q('#ctEdit').isVisible(),true,'missing independent expected-plan editor');
 assert.ok(await q('#ctCSV').isHidden());await enter('#ctEdit');await empty();
 assert.match(await txt('#editBatch'),/SYN-A01/);assert.ok(await field(0,'cps').evaluate(e=>document.activeElement===e));
 await reject(/PLAN_FIELDS/);await row(0,'002','00041','');await reject(/PLAN_QUANTITY/);
 for(const n of ['0','-1','1.5','1e3','0.000','1.0000','9007199254740993']){await field(0,'quantity').fill(n);await reject(/PLAN_QUANTITY|CSV/)}
 await row(0,'002','00041','7','','PCE');await reject(/PLAN_FIELDS/);
 await row(0,'002','00041','7','SA','');await reject(/PLAN_UNIT/);
 await row(0,'001','00041','7');await reject(/PLAN_ROOT/);
 await row(0,'2','00041','7');await reject(/PLAN_CPS/);
 for(const item of ['=1+2','-BAD','A,B','X"','A\nB','<svg onload=alert(1)>','@Q','+1']){
   await row(0,'002',item,'7');await reject(/CSV|PLAN_FIELDS/);
 }
 assert.equal(await q('#editError svg').count(),0);
 await row(0,'002','00041','7');await row(1,'002','00041','9');await reject(/PLAN_DUPLICATE/);
 assert.match(await txt('#editError'),/2.*3|3.*2/);
 await row(1,'002','00052','3');await row(2,'003','00041','11');
 await click('#editAdd');await reject(/PLAN_FIELDS/);await q('#editRows .plan-remove').last().click();
 if(process.env.EDIT_SHOTS)await p.screenshot({path:join(process.env.EDIT_SHOTS,'desktop.png')});
 await cancel(true);assert.equal(await field(0,'item').inputValue(),'00041');
 await enter('#editApply');assert.ok(await q('#planEditor').isHidden());
 assert.deepEqual(await q('#ctRows tr[data-outcome] td:nth-child(5)').allTextContents(),['+4','0','-4']);
 const csv=await save('#ctCSV');assert.deepEqual(csv,read('fixtures/split-cartons.csv'));
 const json=await save('#ctExport');assert.deepEqual(json,cli('examples/split.edi','fixtures/split-cartons.csv'));
 await click('#ctRows [data-plan-row="4"]');assert.match(await txt('#ctProof'),/003,SA,00041,PCE,11/);
 assert.match(await txt('#raw .active'),/QTY\+12:7:PCE/);
 await click('#briefButton');assert.equal(await q('#paper [data-part="cartons"] tr[data-outcome]').count(),2);await press('Escape');
 console.log('PASS blank independent fields, rejected empty/invalid/duplicate/unsafe values, mismatch CSV, CLI JSON and proof');
 await click('#ctEdit');await field(0,'quantity').fill('11');await field(2,'quantity').fill('7');await enter('#editApply');
 assert.match(await txt('#cartonState'),/逐箱相符/);assert.deepEqual(await save('#ctCSV'),read('fixtures/split-cartons-match.csv'));
 await enter('#ctEdit');await field(0,'quantity').fill('');await reject(/PLAN_QUANTITY/);
 await p.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));
 assert.doesNotMatch(await q('#paper').textContent(),/Passed|SYN-A01/);
 await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
 await cancel(false);assert.deepEqual(await save('#ctCSV'),read('fixtures/split-cartons-match.csv'));
 await enter('#ctClear');assert.ok(await q('#ctCSV').isHidden());assert.match(await txt('#cartonState'),/未核对/);
 await q('#planFile').setInputFiles({name:'roundtrip.csv',mimeType:'text/csv',buffer:csv});
 await q('#ctRows [data-plan-row="2"]').waitFor();assert.deepEqual(await save('#ctExport'),json);
 await enter('#ctEdit');await empty();await press('Escape');assert.ok(await q('#planEditor').isHidden());
 console.log('PASS edit/confirm/discard, no stale draft printing, clear and CSV reimport byte equality');
 await enter('#ctEdit');await row(0,'002','00041','7');await enter('#editApply');
 await q('#cases button').nth(1).click();await enter('#run');await enter('#cartonOpen');
 assert.ok(await q('#ctCSV').isHidden());assert.ok(await q('#ctExport').isDisabled());
 await enter('#language');await p.setViewportSize({width:320,height:620});
 await enter('#ctEdit');await empty();assert.match(await txt('#editBatch'),/SYN-B02/);
 await row(0,'011','00081','1.125','SA','KGM');await row(1,'012','00081','2.875','SA','KGM');
 await row(2,'021','00081','0.5','SA','KGM');await row(3,'021','00081','6');
 assert.ok(await q('#planEditor').evaluate(e=>e.scrollWidth<=e.clientWidth));
 if(process.env.EDIT_SHOTS)await p.screenshot({path:join(process.env.EDIT_SHOTS,'mobile.png')});
 await enter('#editApply');assert.match(await txt('#cartonState'),/Cartons match/);
 assert.deepEqual(await save('#ctCSV'),read('fixtures/pallet-cartons.csv'));
 await enter('#ctEdit');await field(0,'scheme').selectOption('BP');await enter('#editApply');
 assert.match(await txt('#cartonState'),/mismatch/);
 assert.match((await save('#ctCSV')).toString(),/011,BP,00081,KGM,1.125/);
 await enter('#ctEdit');await click('#editCancel');
 assert.equal(await q('#planEditor').isVisible(),false);
 await p.setViewportSize({width:1280,height:800});await enter('#ctEdit');
 await p.evaluate(()=>{for(let i=0;i<100;i++)document.getElementById('editAdd').click()});
 assert.equal(await q('#editRows .plan-entry').count(),100);assert.ok(await q('#editAdd').isDisabled());
 await reject(/PLAN_FIELDS/);await cancel(false);
 await q('#cases button').nth(3).click();await enter('#run');assert.ok(await q('#ctEdit').isHidden());
 assert.deepEqual(errors,[]);console.log('PASS 100-row editor bound, batch isolation, 320px English keyboard, exact KGM/PCE split and scheme, blocked source, zero errors/network');
 }finally{await b.close();rmSync(dir,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exitCode=1});
