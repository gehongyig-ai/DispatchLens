import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {readFileSync as read,writeFileSync,mkdirSync,mkdtempSync,rmSync} from 'node:fs';
import {checkCartons} from '../dist/cartons.js';
const edi=read('examples/split.edi','ascii'),good=read('fixtures/split-cartons-match.csv','utf8');
const run=(e,p)=>JSON.parse(checkCartons(Buffer.from(e),p,true,'json'));
const cli=(...args)=>spawnSync(process.execPath,['bin/dispatchlens-cartons.mjs',...args],{encoding:'utf8'});
const input='examples/split.edi',list='fixtures/split-cartons.csv';
test('public CLI modes, bytes and exit codes',()=>{
 for(const [args,exit] of [[[input,list],1],[[input,'fixtures/split-cartons-match.csv'],0],[[input],2],[[input,'examples/split.csv'],2],[['examples/root-count.edi',list],2]]){
  const x=cli('--json',...args);assert.equal(x.status,exit,x.stderr);assert.equal(x.stderr,'');
  assert.equal(x.stdout,checkCartons(read(args[0]),args[1]?read(args[1],'utf8'):'',!!args[1],'json')+'\n');
 }
 assert.equal(cli().status,64);
 assert.match(cli('--zh',input,list).stdout,/差额 \+4.*#10/);
 assert.match(cli('--en',input,list).stdout,/delta -4.*#16/);
});
test('non-file, byte limit, bad UTF-8 are I/O failures, no JSON stdout',()=>{
 mkdirSync('_build',{recursive:true});const temp=mkdtempSync('_build/ct-');
 try{
  for(const bytes of [Buffer.alloc(262145),Buffer.from([0xff]),null]){
   if(bytes)writeFileSync(temp+'/p',bytes);
   const x=cli('--json',input,bytes?temp+'/p':temp);
   assert.equal(x.status,3);assert.equal(x.stdout,'');
  }
 }finally{rmSync(temp,{recursive:true,force:true})}
});
test('order-independent plan, CRLF and preserved leading zeros',()=>{
 const [h,a,b,c]=good.split('\n');
 const r=run(edi.replaceAll('\n','\r\n'),[h,c,b,a].join('\r\n'));
 assert.deepEqual(r.rows.map(x=>[x.cps,x.plan_row]),[['002',4],['002',3],['003',2]]);
 assert.equal(r.status,'passed');
});
test('same carton same item, multiple LIN lines contribute once',()=>{
 const e=edi.replace('00052','00041');
 const p=good.replace('PCE,11','PCE,14').replace('SYN-A01,002,SA,00052,PCE,3\n','');
 const r=run(e,p);assert.equal(r.status,'passed');assert.deepEqual(r.rows[0].lines.map(l=>l.qty.segment),[10,12]);
 assert.equal(r.rows[0].actual,'14');
});
test('same item and carton with different units cannot cancel',()=>{
 const r=run(edi,good.replace('PCE,11','KGM,11'));assert.equal(r.status,'failed');
 const x=r.rows.find(x=>x.outcome==='UNLISTED'),y=r.rows.find(x=>x.outcome==='MISSING');
 assert.equal(x.plan_row,undefined);assert.equal(x.expected,undefined);assert.equal(x.delta,undefined);
 assert.equal(y.delta,'-11');assert.equal(y.plan_row,2);assert.deepEqual(y.lines,[]);
});
test('scheme and item are literal and significant',()=>{
 for(const v of [good.replace('SA','BP'),good.replace('00041','41')])
  assert.deepEqual(run(edi,v).rows.map(r=>r.outcome),['UNLISTED','MATCH','MATCH','MISSING']);
});
test('strict decimal grammar, unicode and limit cases',()=>{
 for(const value of ['+1','-1','01.1','1,2','1e2','0','1.0000','1234567890123456','1.','NaN','１',' 11','"11"']){
  const r=run(edi,good.replace('PCE,11','PCE,'+value));assert.equal(r.status,'unsupported');assert.equal(r.issue.plan_row,2);assert.deepEqual(r.rows,[]);
 }
 assert.equal(run(edi,'\ufeff'+good).issue.code,'PLAN_HEADER');
 assert.equal(run(edi,good+'\n').issue.code,'PLAN_FIELDS');
 assert.equal(run(edi,'x'.repeat(262145)).issue.code,'PLAN_SIZE');
});
test('duplicate annotations and late invalid row cancel partial grades',()=>{
 const issue=run(edi,good+good.split('\n')[2]).issue;
 assert.deepEqual([issue.code,issue.first_row,issue.plan_row,issue.source.segment],['PLAN_DUPLICATE',3,5,7]);
 const r=run(edi,good.replace('003,SA','BAD,SA'));assert.equal(r.issue.plan_row,4);assert.deepEqual(r.rows,[]);
});
test('unplanned carton, group parent and pallet leaf',()=>{
 const p=read('fixtures/pallet-cartons.csv','utf8'),e=read('examples/pallet.edi','ascii');
 assert.equal(run(e.replaceAll('++PX','++CT'),p.replace(',011,',',01,')).issue.code,'PLAN_PARENT');
 assert.equal(run(edi.replaceAll('++CT','++PX'),good).issue.code,'LEAF_TYPE');
 assert.equal(run(edi,good.slice(0,good.lastIndexOf('SYN-'))).rows.at(-1).outcome,'UNLISTED');
});
test('comma EDI, plan dot, exact decimal and signed 64-bit bounds',()=>{
 const e=edi.replace('UNA:+.','UNA:+,').replace('11:PCE','0,001:KGM');
 assert.equal(run(e,good.replace('PCE,11','KGM,0.001')).status,'passed');
 const x=run(edi.replace('11:PCE','999999999999999:PCE'),good.replace('PCE,11','PCE,1'));
 assert.equal(x.rows[0].delta,'+999999999999998');
});
test('malformed EDI and wrong QTY qualifier never receive a grade',()=>{
 for(const e of ['ZZ',edi.replace('UNT+16','UNT+17'),edi.replace('QTY+12','QTY+52'),edi.replace('003+001','003+002'),edi.replace('CPS+003','CPS+002')]){
  const x=run(e,good); assert.equal(x.status,'not_checked');assert.ok(x.issue.code);assert.deepEqual(x.rows,[]);
 }
});
