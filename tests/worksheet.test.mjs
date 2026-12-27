import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync as rd} from 'node:fs';import {createHash} from 'node:crypto';import {spawnSync} from 'node:child_process';import {review} from '../dist/worksheet.js';import {check} from '../dist/validator.js';
const j=p=>JSON.parse(rd('fixtures/'+p,'utf8'));
const pairs={'a-novice':'a','b-mixed':'b','b-direction':'b-diff','c-missed':'c','c-exact':'c','c-wrong-evidence':'c','d-blocker':'d'};
const expected=j('expected-codes.json'); const assess=(caseId,reportId)=>JSON.parse(review(rd('fixtures/report-'+reportId+'.json','utf8'),rd('fixtures/claims-'+caseId+'.json','utf8')));
for(const [c,r] of Object.entries(pairs))test('fixture '+c,()=>{const out=assess(c,r);assert.equal(out.schema,'dispatchlens-review/1');assert.equal(out.verdict,c==='c-exact'?'verified':c==='d-blocker'?'verified_subset':'needs_correction');assert.deepEqual(out.checks.flatMap(x=>x.misconception?[x.misconception]:[]),expected['claims-'+c+'.json'])});
const run=(r,c)=>JSON.parse(review(JSON.stringify(r),JSON.stringify(c)));
const correct=()=>j('claims-c-exact.json'), rep=()=>j('report-c.json');
test('old validator immutable',()=>assert.equal(createHash('sha256').update(rd('dist/validator.js')).digest('hex'),'7158a9181533cfd745d42cf7d27f0120fce81e056d0e3d6a86263b136be97605'));
test('evidence sorted and deduplicated',()=>{const c=correct();c.items[0].segments=[16,10,16];assert.equal(run(rep(),c).verdict,'verified')});
test('empty and partial evidence cannot pass',()=>{const c=correct();c.items[0].segments=[];assert.equal(run(rep(),c).checks[1].grade,'partial_evidence');assert.equal(run(rep(),c).verdict,'needs_correction')});
test('missing row is named without fake EDI source',()=>{const out=assess('c-missed','c');assert.deepEqual(out.checks.at(-1).expected_segments,[]);assert.equal(out.checks.at(-1).expected_csv_row,4)});
test('wrong CSV row is not correct proof',()=>{const c=correct();c.items[0].csv_row=3;assert.equal(run(rep(),c).checks[1].grade,'wrong_evidence')});
test('duplicate targets rejected',()=>{const c=correct();c.items.push(c.items[0]);assert.ok(run(rep(),c).error)});
test('duplicate JSON properties rejected',()=>assert.equal(JSON.parse(review(JSON.stringify(rep()),'{"schema":"dispatchlens-claims/1","schema":"evil"}')).error,'INVALID_JSON'));
test('scientific and fourth decimal rejected',()=>{for(const n of ['1e2','18.0001','Infinity','-2']){const c=correct();c.items[0].advised=n;assert.ok(run(rep(),c).error)}});
test('explicit null required and extra fields rejected',()=>{const c=correct();delete c.items[0].csv_row;c.items[0].extra=2;assert.ok(run(rep(),c).error)});
test('unsupported manifest no full verdict',()=>{const r=rep();r.reconciliation='unsupported';r.totals=[];assert.equal(run(r,correct()).verdict,'not_assessable')});
test('structural error no fake quantities',()=>assert.equal(run(j('report-d.json'),correct()).verdict,'not_assessable'));
test('truncated report no full verdict',()=>{const r=rep();r.truncated=true;assert.equal(run(r,correct()).verdict,'not_assessable')});
test('subset not full audit',()=>{const c=correct();c.scope='practice';c.items=c.items.slice(0,1);assert.equal(run(rep(),c).verdict,'verified_subset')});
test('integer evidence out of range or fractional rejected',()=>{for(const n of [0,-1,2.5,20002]){const c=correct();c.items[0].segments=[n];assert.ok(run(rep(),c).error)}});
test('input limit and unknown scope',()=>{const c=correct();c.scope='global';assert.ok(run(rep(),c).error);assert.equal(JSON.parse(review(JSON.stringify(rep()),' '.repeat(65537))).error,'SIZE_LIMIT')});
test('possible cause not guessed without mathematical proof',()=>{const c=correct();c.items[0].advised='123';c.items[0].segments=[10];assert.equal(run(rep(),c).checks[1].misconception,undefined)});

test('matched items require explicit claims for full audit',()=>{const r=j('report-b.json');const c=j('claims-b-mixed.json');c.scope='reconciliation';c.items=[{key:'SYN-B02/SA:00081/PCE',advised:'6',outcome:'MATCH',delta:'0',segments:[24],csv_row:3}];const out=run(r,c);assert.equal(out.verdict,'needs_correction');assert.equal(out.checks.at(-1).grade,'unassessed_item')});

// Corrupt/mismatched reports cannot receive a verified verdict, even when claims match.
for(const [name,mutate] of [
 ['foreign profile',r=>r.profile='unknown'],
 ['unknown status',r=>r.status='mystery'],
 ['duplicate total',r=>r.totals.push(r.totals[0])],
 ['duplicate source index',r=>r.segments.push(r.segments[0])],
 ['invalid evidence index',r=>r.totals[0].rows.push({segment:-1})],
 ['forged source offset',r=>r.totals[0].rows[0].start++],
 ['wrong row uniqueness',r=>r.totals[1].csv_row=r.totals[0].csv_row],
 ['missing evidence',r=>r.totals[0].rows=[]],
 ['incorrect total and delta',r=>{r.totals[0].actual='19';r.totals[0].delta='-1'}],
 ['incorrect delta',r=>r.totals[0].delta='+2'],
 ['incorrect outcome',r=>r.totals[0].outcome='OVER'],
 ['wrong package count',r=>r.entities.CT=999],
 ['mismatched evidence',r=>r.totals[0].rows=[r.totals[1].rows[0]]],
 ['missing truncation flag',r=>delete r.truncated],
 ['incomplete observed totals',r=>r.totals.shift()],
])test('reject incoherent: '+name,()=>{const r=rep();mutate(r);assert.equal(run(r,correct()).error,'REPORT_INTEGRITY')});

// Real validator outputs, rather than fabricated report objects, stay accepted.
test('actual no-manifest report supports observed practice',()=>{const r=JSON.parse(check(new Uint8Array(rd('examples/split.edi')),'',false,'json'));const c={schema:'dispatchlens-claims/1',scope:'practice',overall:r.status,entities:[],items:[{key:'SYN-A01/SA:00041/PCE',advised:'18',outcome:'OBSERVED',delta:null,segments:[10,16],csv_row:null}],blocker:null};assert.equal(run(r,c).verdict,'verified_subset')});
test('actual bad manifest cannot yield full comparison',()=>{const r=JSON.parse(check(new Uint8Array(rd('examples/split.edi')),'bad header',true,'json'));assert.equal(run(r,correct()).verdict,'not_assessable')});
test('actual malformed message cannot award item verification',()=>{const r=JSON.parse(check(new Uint8Array(Buffer.from('ZZ')),'',false,'json'));assert.equal(run(r,correct()).verdict,'not_assessable')});
