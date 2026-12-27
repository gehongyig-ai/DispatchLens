import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {readFileSync as read} from 'node:fs';
import {exercise} from '../dist/generator.js';
import {preview} from '../dist/preview.js';
import {check} from '../dist/validator.js';
import {review} from '../dist/worksheet.js';
const run=(...args)=>spawnSync(process.execPath,['bin/dispatchlens-exercise.mjs',...args],{encoding:'utf8'});
for(const topic of ['split','units','packing'])test('exercise CLI replay '+topic,()=>{
  const actual=run('--json',topic,'000000');
  assert.equal(actual.status,0);
  assert.equal(actual.stderr,'');
  assert.equal(actual.stdout,exercise('000000',topic)+'\n');
  const data=JSON.parse(actual.stdout);
  assert.deepEqual(Object.keys(data).sort(),['csv','edi','id','schema','seed','topic']);
  assert.equal(run(topic,'000000').stdout,actual.stdout);
});
test('CLI rejects malformed IDs and unknown topics without generating files',()=>{
  assert.equal(run('split').status,64);
  for(const pair of [['split','360'],['split','0000000'],['units','00-123'],['other','000001']]){
    const r=run(...pair);
    assert.equal(r.status,3);
    assert.ok(JSON.parse(r.stdout).error);
  }
});
test('preview returns only source coordinates on packed, CRLF, released and invalid input',()=>{
  const input=read('examples/split.edi','ascii');
  for(const text of [input,input.replaceAll('\n',''),input.replaceAll('\n','\r\n'),input.replace('00041',"0?'041"),'ZZ','']){
    const bytes=Buffer.from(text),copy=Buffer.from(bytes);
    const spans=JSON.parse(preview(bytes));
    assert.deepEqual(spans,JSON.parse(check(bytes,'',false,'json')).segments);
    assert.deepEqual(bytes,copy);
    for(const s of spans)assert.deepEqual(Object.keys(s).sort(),['end','segment','start']);
  }
});
for(const [id,pair] of [['plan',['10','8']],['swap',['8','10']]])test('learner fixture SKU 0903 '+id,()=>{
  const data=read('fixtures/0903-'+id+'.edi'),csv=read('fixtures/0903.csv','ascii');
  const r=JSON.parse(check(data,csv,true,'json'));
  assert.equal(r.status,'passed');
  assert.equal(r.totals[0].actual,'18');
  assert.deepEqual(r.lines.map(x=>[x.cps,x.raw_quantity]),[['C1',pair[0]],['C2',pair[1]]]);
  assert.deepEqual(r.totals[0].rows.map(x=>x.segment),[12,16]);
  const claims={schema:'dispatchlens-claims/1',scope:'reconciliation',overall:'passed',entities:[],items:[
    {key:'EDU-0903/SA:0903/PCE',advised:'18',outcome:'MATCH',delta:'0',csv_row:2,segments:[12,16]}
  ]};
  assert.equal(JSON.parse(review(JSON.stringify(r),JSON.stringify(claims))).verdict,'verified');
});
