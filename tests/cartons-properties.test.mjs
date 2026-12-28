import test from 'node:test';
import assert from 'node:assert/strict';
import {exercise} from '../dist/generator.js';
import {checkCartons} from '../dist/cartons.js';
import {readFileSync} from 'node:fs';
const audit=(edi,plan)=>JSON.parse(checkCartons(Buffer.from(edi),plan,true,'json'));
const header='shipment,cps,scheme,item,unit,quantity';
for(const topic of ['split','units','packing'])test('DL1 independent carton evidence / '+topic,()=>{
 let accepted=0;
 for(const id of [0,1,2,3,4,5,6,7,10,999,7501,999999]){
  const {edi}=JSON.parse(exercise(String(id).padStart(6,'0'),topic));
  let ship,cps,item;const computed=[];
  // Generated DL1 inputs are ASCII, one segment per line with initial UNA.
  for(const [segment,line] of edi.trimEnd().split('\n').entries()){
   const [tag,a,b,c]=line.slice(0,-1).split('+');
   if(tag==='BGM')ship=b;
   if(tag==='CPS')cps=a;
   if(tag==='LIN')item=c.split(':')[0];
   if(tag==='QTY'){
    const [,qty,unit]=a.split(':');
    computed.push({segment,cps,item,qty,unit,line,record:[ship,cps,'SA',item,unit,qty].join(',')});
   }
  }
  const rows=computed.map(x=>x.record).reverse();
  const plan=[header,...rows].join('\n');
  const r=audit(edi,plan);
  if(r.status==='not_checked'){
   assert.equal(topic,'packing');assert.equal(r.issue.code,'ROOT_COUNT');assert.equal(r.rows.length,0);continue;
  }
  assert.equal(r.status,'passed');accepted++;
  assert.equal(r.rows.length,computed.length);
  for(const [i,x] of r.rows.entries()){
   const y=computed[i],ref=x.lines[0].qty;
   assert.equal(x.key,ship+'/SA:'+y.item+'/'+y.unit);
   assert.equal(x.cps,y.cps);assert.equal(x.plan_row,computed.length+1-i);
   assert.equal(x.delta,'0');assert.equal(ref.segment,y.segment);
   assert.equal(edi.slice(ref.start,ref.end),y.line);
  }
  const partial=audit(edi,[header,...rows.slice(1)].join('\n'));
  assert.equal(partial.status,'failed');assert.equal(partial.rows.at(-1).outcome,'UNLISTED');
 }
 assert.ok(accepted>0);
});
test('Int64 aggregate upper boundary and overflow are safe across the plan entry',()=>{
 const initial=readFileSync('examples/split.edi','ascii');
 const amounts=Array(9).fill('999999999999999').concat('223372036854784','0.807');
 const plan=header+'\nSYN-A01,002,SA,00041,KGM,1\n';
 function build(values){
  const lines=initial.slice(0,initial.indexOf('LIN+')).replace('PAC+2','PAC+1');
  const body=values.map((x,i)=>"LIN+"+(i+1)+"++00041:SA'\nQTY+12:"+x+":KGM'\n").join('');
  return lines+body+"UNT+"+(8+values.length*2)+"+MSG-A'\nUNZ+1+DL-A01'\n";
 }
 const top=audit(build(amounts),plan);
 assert.equal(top.rows[0].actual,'9223372036854775.807');
 assert.equal(top.rows[0].delta,'+9223372036854774.807');
 const high=audit(build([...amounts,'0.001']),plan);
 assert.equal(high.status,'not_checked');assert.equal(high.issue.code,'SUM_OVERFLOW');assert.deepEqual(high.rows,[]);
});
