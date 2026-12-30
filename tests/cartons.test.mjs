import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {check} from '../dist/validator.js';
import {checkCartons} from '../dist/cartons.js';
const edi=read('examples/split.edi'), plan=read('fixtures/split-cartons.csv','utf8');
const good=read('fixtures/split-cartons-match.csv','utf8');
const trial=(bytes,csv)=>JSON.parse(checkCartons(bytes,csv??'',csv!=null,'json'));
test('split discrepancies survive a perfect whole-shipment match',()=>{
 const old=check(edi,read('examples/split.csv','utf8'),true,'json');
 assert.equal(JSON.parse(old).status,'passed');
 const copy=Buffer.from(edi), r=trial(edi,plan);
 assert.equal(r.schema,'dispatchlens-cartons/1');
 assert.equal(r.status,'failed');
 assert.deepEqual(r.rows.map(x=>[x.cps,x.key,x.actual,x.expected,x.delta,x.outcome,x.plan_row,x.lines[0].qty.segment]),[
  ['002','SYN-A01/SA:00041/PCE','11','7','+4','OVER',2,10],
  ['002','SYN-A01/SA:00052/PCE','3','3','0','MATCH',3,12],
  ['003','SYN-A01/SA:00041/PCE','7','11','-4','SHORT',4,16]]);
 for(const x of r.rows){
  const str=s=>edi.subarray(s.start,s.end).toString();
  assert.equal(str(x.cps_source),"CPS+"+x.cps+"+001'");
  assert.equal(str(x.pac_source),"PAC+1++CT'");
  assert.equal(str(x.lines[0].qty),"QTY+12:"+x.actual+":PCE'");
  assert.match(str(x.lines[0].lin),/^LIN\+/);
 }
 assert.deepEqual(copy,edi);
 assert.equal(check(edi,read('examples/split.csv','utf8'),true,'json'),old);
});
test('plan quantity 07 and 7 yield identical full JSON',()=>{
 const padded=plan.replace('PCE,7','PCE,07');
 assert.notEqual(padded,plan);
 assert.equal(checkCartons(edi,padded,true,'json'),checkCartons(edi,plan,true,'json'));
});
test('control, no plan, supplied empty plan are distinct',()=>{
 assert.equal(trial(edi,good).status,'passed');
 assert.equal(trial(edi,null).status,'not_requested');
 assert.equal(trial(edi,'').status,'unsupported');
});
test('0903 same 18, swapped and control',()=>{
 const p=read('fixtures/0903-cartons.csv','utf8');
 assert.deepEqual(trial(read('fixtures/0903-swap.edi'),p).rows.map(x=>x.delta),['-2','+2']);
 assert.equal(trial(read('fixtures/0903-plan.edi'),p).status,'passed');
});
for(const [label,input,code] of [
 ['duplicate',good+good.split('\n')[1]+'\n','PLAN_DUPLICATE'],
 ['unknown',good.replace('002','2'),'PLAN_CPS'],
 ['root',good.replace('002','001'),'PLAN_ROOT'],
 ['wrong shipment',good.replace('SYN-A01','SYN-A1'),'PLAN_SHIPMENT'],
 ['unit',good.replace('PCE','PCS'),'PLAN_UNIT'],
 ['fractional piece',good.replace('PCE,11','PCE,1.2'),'PLAN_QUANTITY'],
 ['zero',good.replace('PCE,11','PCE,0'),'PLAN_QUANTITY'],
 ['header',good.replace('cps,',''),'PLAN_HEADER']
])test('reject '+label+' without partial match',()=>{
 const r=trial(edi,input);
 assert.ok(['unknown','unsupported'].includes(r.status));
 assert.equal(r.issue.code,code);assert.deepEqual(r.rows,[]);
});
test('nested pallet: independent units, decimal precision, no pallet claims',()=>{
 const p=read('fixtures/pallet-cartons.csv','utf8'), b=read('examples/pallet.edi');
 assert.equal(trial(b,p).status,'passed');
 assert.equal(trial(b,p.replace('1.125','1.126')).rows[0].delta,'-0.001');
 assert.equal(trial(b,p.replace(',011,',',01,')).issue.code,'PLAN_PALLET');
});
test('invalid source blocks comparison',()=>{
 const r=trial(read('examples/root-count.edi'),good);
 assert.equal(r.status,'not_checked');assert.equal(r.issue.code,'ROOT_COUNT');assert.deepEqual(r.rows,[]);
});
