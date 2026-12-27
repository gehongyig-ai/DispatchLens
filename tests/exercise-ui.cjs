// Launch the shipped one-file application in a disconnected browser, with no server.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {readFileSync:rd,mkdtempSync,mkdirSync,writeFileSync:wr,rmSync,copyFileSync}=require('node:fs');
const {resolve,join}=require('node:path');
const {pathToFileURL}=require('node:url');
const {spawnSync}=require('node:child_process');
(async()=>{
 mkdirSync('_build',{recursive:true});
 const dir=mkdtempSync(resolve('_build/exercise-browser-'));
 const path=join(dir,'DispatchLens.html');copyFileSync('DispatchLens.html',path);
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const ctx=await browser.newContext({offline:true,viewport:{width:1280,height:800}});
  const p=await ctx.newPage();p.setDefaultTimeout(5000);
  const problems=[];
  ctx.on('request',r=>{if(!/^(file:|blob:)/.test(r.url()))problems.push(r.url())});
  p.on('pageerror',e=>problems.push(e.message));
  p.on('console',m=>{if(m.type()==='error')problems.push(m.text())});
  const q=sel=>p.locator(sel);
  const save=async sel=>{
   const [dl]=await Promise.all([p.waitForEvent('download'),q(sel).click()]);
   return [dl.suggestedFilename(),rd(await dl.path())];
  };
  const snap=async id=>{if(process.env.DL_SCREENSHOTS)await p.screenshot({path:join(process.env.DL_SCREENSHOTS,id+'.png'),animations:'disabled'})};
  const node=(...args)=>spawnSync(process.execPath,args,{timeout:8000});
  await p.goto(pathToFileURL(path).href);
  await q('#newExercise').click();
  await snap('question');
  assert.equal(await q('#seed').evaluate(e=>e===document.activeElement),true);
  for(const invalid of ['1234','1234567','000 12','１２３４５６']){
   await q('#seed').fill(invalid);await q('#seed').press('Enter');
   assert.equal(await q('#exerciseError').isVisible(),true);
   assert.equal(await q('#exerciseDialog').isVisible(),true);
  }
  await p.keyboard.press('Escape');
  assert.equal(await q('#caseid').textContent(),'A');
  for(const [i,[topic,seed]] of [['split','000001'],['split','000002'],['units','000000'],['units','999999'],['packing','000007'],['packing','000000']].entries()){
   if(i===2)await q('#language').click();
   if(i===3)await q('#theme').click();
   if(i===4){await p.setViewportSize({width:390,height:844});await q('#language').click()}
   const src=node('bin/dispatchlens-exercise.mjs','--json',topic,seed);
   assert.equal(src.status,0);
   const task=JSON.parse(src.stdout);
   await q('#newExercise').click();
   await q('#topic').selectOption(topic);await q('#seed').fill(seed);
   if(i===4)await snap('mobile-picker');
   await q('#seed').press('Enter');
   assert.equal(await q('#download').isDisabled(),true);
   assert.equal(await q('#summary tr').count(),0);
   assert.match(await q('#name').textContent(),new RegExp(seed));
   assert.equal(await q('#cases button').count(),4);
   await q('#newExercise').click();
   for(const ext of ['edi','csv']){
    const [name,data]=await save('#exercise'+ext.toUpperCase());
    assert.equal(name,task.id+'.'+ext);assert.deepEqual(data,Buffer.from(task[ext]));
    wr(join(dir,'input.'+ext),data);
   }
   await q('#exerciseClose').click();
   await q('#run').click();
   const cli=node('bin/dispatchlens.mjs','--json',join(dir,'input.edi'),join(dir,'input.csv'));
   assert.ok([0,1].includes(cli.status));
   const [,raw]=await save('#download');
   assert.deepEqual(raw,cli.stdout);
   const r=JSON.parse(raw);
   if(r.business==='passed'){
    const trace=r.totals.find(x=>x.outcome!=='MATCH')??r.totals[0];
    const n=trace.rows[0].segment;
    await q('#summary button[data-segment="'+n+'"]').click();
    assert.ok(await q('#raw button[data-segment="'+n+'"].active').count());
   }else{
    assert.equal(r.issues[0].code,'ROOT_COUNT');
    assert.equal(r.issues[0].source.segment,6);
   }
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   if(i===1)await snap('exercise');
   if(i===5)await snap('mobile-result');
   console.log('PASS',task.id,'EDI/CSV and JSON byte-identical to CLI, status',r.status);
  }
  await p.setViewportSize({width:1280,height:800});
  // Replay the learner walkthrough in docs/START-HERE.md.
  await q('#newExercise').click();
  await q('#topic').selectOption('split');await q('#seed').fill('000002');await q('#generate').click();
  await q('#studyDetails summary').click();
  await q('#studyOverall').selectOption('failed');await q('#studyShipment').fill('SYN-S-000002');
  await q('[data-field=item]').fill('016946');await q('[data-field=advised]').fill('29');
  await q('[data-field=outcome]').selectOption('OVER');await q('[data-field=delta]').fill('+2');
  await q('.study-pick').click();
  for(const n of [12,16,20])await q('#raw button[data-segment="'+n+'"]').click();
  await q('#showcsv').click();await q('#raw button[data-row="3"]').click();
  await q('#studyPickDone').click();await q('#studyRun').click();
  const [,grade]=await save('#studyResults button:has-text("导出底稿")');
  assert.equal(JSON.parse(grade).verdict,'verified_subset');
  assert.deepEqual(JSON.parse(grade).checks[1].expected_segments,[12,16,20]);
  assert.equal(JSON.parse(grade).checks[1].expected_csv_row,3);
  console.log('PASS beginner walkthrough split 000002, adverse claim OVER +2, exact QTY and CSV sources');
  await q('#import').click();
  for(const name of ['plan','swap']){
   await q('#edi').setInputFiles('fixtures/0903-'+name+'.edi');
   await q('#csv').setInputFiles('fixtures/0903.csv');
   await q('#run').click();
   assert.match(await q('#notice').innerText(),/整票清册相符/);
   assert.match(await q('#goods').innerText(),/未核对各箱/);
   const [,raw]=await save('#download');
   const r=JSON.parse(raw);assert.equal(r.totals[0].actual,'18');
   assert.deepEqual(r.lines.map(l=>l.raw_quantity),name==='plan'?['10','8']:['8','10']);
   await q('#summary [data-segment="12"]').click();
   assert.match(await q('#raw .active').innerText(),new RegExp('QTY\\+12:'+r.lines[0].raw_quantity+':PCE'));
   if(name==='swap')await snap('0903-swap');
  }
  assert.deepEqual(problems,[]);
  console.log('PASS SKU 0903 plan and swap, shipment-only scope, responsive, keyboard, offline, no script or CSP errors');
 } finally {await browser.close();rmSync(dir,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exitCode=1});
