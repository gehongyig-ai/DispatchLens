import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {tmpdir} from 'node:os';
import {spawnSync} from 'node:child_process';
const repo=resolve(process.argv[2] || '.');
const root=join(repo,'bin/dispatchlens.mjs');
const box=join(repo,'bin/dispatchlens-cartons.mjs');
const temp=mkdtempSync(join(tmpdir(),'dispatchlens-acceptance-'));
const source=readFileSync(join(repo,'examples/split.edi'),'utf8');
const split=source.replace('LIN+2++00052:SA','LIN+2++00041:SA');
assert.notEqual(split,source);
const merged=split.replace("QTY+12:11:PCE'\nLIN+2++00041:SA'\nQTY+12:3:PCE'","QTY+12:14:PCE'").replace("UNT+16+MSG-A'","UNT+14+MSG-A'");
assert.notEqual(merged,split);
const manifest='shipment,scheme,item,unit,quantity\nSYN-A01,SA,00041,PCE,21\n';
const plan='shipment,cps,scheme,item,unit,quantity\nSYN-A01,003,SA,00041,PCE,11\nSYN-A01,002,SA,00041,PCE,10\n';
function run(script,...args){
 const r=spawnSync(process.execPath,[script,'--json',...args],{cwd:repo,encoding:'utf8'});
 assert.equal(r.signal,null);assert.equal(r.error,undefined);
 return {exit:r.status,report:JSON.parse(r.stdout)};
}
try{
 writeFileSync(join(temp,'manifest.csv'),manifest);writeFileSync(join(temp,'plan.csv'),plan);
 for(const [label,edi,expected] of [
  ['split',split,{'002':[[10,191,205],[12,223,236]],'003':[[16,278,291]]}],
  ['merged',merged,{'002':[[10,191,205]],'003':[[14,247,260]]}]
 ]){
  const file=join(temp,label+'.edi');writeFileSync(file,edi);
  const whole=run(root,file,join(temp,'manifest.csv'));assert.equal(whole.exit,0);assert.equal(whole.report.status,'passed');
  const cartons=run(box,file,join(temp,'plan.csv'));assert.equal(cartons.exit,1);assert.equal(cartons.report.status,'failed');
  assert.equal(cartons.report.rows.length,2);
  for(const [id,actual,target,delta,planrow] of [['002','14','10','+4',3],['003','7','11','-4',2]]){
   const r=cartons.report.rows.find(x=>x.cps===id);assert.ok(r);
   assert.deepEqual([r.actual,r.expected,r.delta,r.plan_row],[actual,target,delta,planrow]);
   const refs=r.lines.map(x=>[x.qty.segment,x.qty.start,x.qty.end]);
   assert.deepEqual(refs,expected[id]);
   assert.equal(new Set(refs.map(JSON.stringify)).size,refs.length);
   assert.equal(r.lines.reduce((sum,l)=>sum+Number(l.raw_quantity),0),Number(actual));
   for(const x of r.lines) assert.equal(edi.slice(x.qty.start,x.qty.end),`QTY+12:${x.raw_quantity}:PCE'`);
   console.log(label,id,actual,target,delta,'plan row',planrow,'QTY refs',JSON.stringify(refs));
  }
 }
 console.log('PASS split/merge identity preserves whole/carton conclusions, reverse plan mapping, and exact byte evidence; tested actual CLI implementations.');
}finally{rmSync(temp,{recursive:true,force:true});}
