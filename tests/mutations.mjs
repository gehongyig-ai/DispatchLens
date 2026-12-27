// Source-to-report compatibility test. Change one character at a time and
// check that the worksheet accepts the original validator's own output shape.
import {check} from '../dist/validator.js';
import {review} from '../dist/worksheet.js';
import {readFileSync as read} from 'node:fs';
import assert from 'node:assert/strict';
const sample=read('examples/split.edi','ascii'),csv=read('examples/split.csv','ascii');
let n=0;
const seen=new Set();
for(let i=0;i<sample.length;i++)for(const c of ['', '+','1','?',"'","X",':']){
  const raw=sample.slice(0,i)+c+sample.slice(i+1);
  const json=check(Buffer.from(raw),csv,true,'json'),r=JSON.parse(json);
  const issue=r.issues[0];
  seen.add(issue?.code??r.status);
  const blocker=issue?.layer==='business'?{code:issue.code,segment:issue.source.segment}:null;
  const claims={schema:'dispatchlens-claims/1',scope:'practice',overall:r.status,
    items:[],entities:blocker?[]:[{type:'CT',count:'2',segments:[8,14]}],blocker};
  const graded=JSON.parse(review(json,JSON.stringify(claims)));
  assert.ok(!graded.error,JSON.stringify([i,c,issue,graded]));
  if(blocker)assert.equal(graded.verdict,'verified_subset');
  if(r.business==='not_checked')assert.equal(graded.verdict,'not_assessable');
  n++;
}
console.log('PASS',n,'single-position deletion/replacement trials,',seen.size,'distinct first diagnostics or statuses, no validator/worksheet incompatibilities');
