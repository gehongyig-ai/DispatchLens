// Deterministic binary/CSV boundary regression against the two shipped MoonBit JS entry points.
// Mutations may remain legal EDI: invariants are checked, never assume all mutations must fail.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { check } from '../dist/validator.js';
import { checkCartons } from '../dist/cartons.js';
const samples = ['split','pallet','root-count'].map(x => read('examples/'+x+'.edi'));
const manifest = read('examples/split.csv','utf8');
const plan = read('fixtures/split-cartons-match.csv','utf8');
const statusNames = new Set(['passed','failed','unsupported','unknown','not_checked','not_requested']);

function assertSpan(x, size, segmentRequired = true) {
  assert.ok(Number.isSafeInteger(x.start) && Number.isSafeInteger(x.end));
  assert.ok(x.start >= 0 && x.start <= x.end && x.end <= size, JSON.stringify(x));
  if (segmentRequired || x.segment !== undefined) {
    assert.ok(Number.isSafeInteger(x.segment) && x.segment >= 0, JSON.stringify(x));
  }
}
function assertSource(code, size) {
  if (code.source !== undefined && code.source !== null) assertSpan(code.source, size, false);
}
function inspect(raw) {
  const original = Buffer.from(raw);
  const root = JSON.parse(check(raw,manifest,true,'json'));
  const cartons = JSON.parse(checkCartons(raw,plan,true,'json'));
  assert.deepEqual(raw,original,'both entry points leave source bytes unchanged');
  assert.equal(root.schema,'dispatchlens/1');
  assert.equal(cartons.schema,'dispatchlens-cartons/1');
  assert.ok(statusNames.has(root.status)); assert.ok(statusNames.has(cartons.status));
  for (const s of root.segments) assertSpan(s,raw.length);
  for (const issue of root.issues) assertSource(issue, raw.length);
  if (root.business !== 'passed') {
    assert.notEqual(root.status,'passed');
    assert.equal(root.reconciliation,'not_checked');
    assert.deepEqual(root.packages,[]);
    assert.deepEqual(root.lines,[]);
    assert.deepEqual(root.totals,[]);
    assert.deepEqual(cartons.rows,[]);
    assert.notEqual(cartons.status,'passed');
  } else {
    for (const line of root.lines) {
      for (const src of [line.lin,line.qty]) {
        assertSpan(src,raw.length);
        assert.deepEqual(root.segments[src.segment-1],src);
      }
    }
  }
  if (cartons.issue) {
    assertSource(cartons.issue,raw.length);
    assert.deepEqual(cartons.rows,[]);
    assert.notEqual(cartons.status,'passed');
  }
  for (const row of cartons.rows) {
    for (const src of [row.cps_source,row.pac_source,...row.lines.flatMap(x=>[x.lin,x.qty])]) {
      assertSpan(src,raw.length);
      assert.deepEqual(root.segments[src.segment-1],src);
    }
  }
}

test('fixed-seed binary input robustness: 3000 EDI mutations, both entries do not leak partial results', () => {
  // Deterministic integer generator; high bits avoid the low-bit period of LCG.
  let state = 0x53f7469c;
  const rand = n => {state=(Math.imul(state,1664525)+1013904223)>>>0;return (state>>>8)%n;};
  for (let i=0;i<3000;i++) {
    const out=Array.from(samples[rand(samples.length)]);
    const count=1+rand(5);
    for (let j=0;j<count;j++) {
      const index=rand(out.length+1), op=rand(3);
      if(op===0)out.splice(index,rand(11));
      else if(op===1)out.splice(index,0,rand(256));
      else out[index]=rand(256);
    }
    try { inspect(Buffer.from(out)); }
    catch (e) { throw new Error('seed=0x53f7469c case='+i+': '+e.message,{cause:e}); }
  }
});

test('late invalid CSV rows cannot yield partial grades in either entry', () => {
  // Every case starts with valid rows. The final row has an invalid field; all
  // comparisons must be withheld, rather than returning earlier matching rows.
  const r=Buffer.from(samples[0]);
  for(const tail of [
    'SYN-A01,SA,00041,PCE,18',
    'SYN-A01,SA,00093,PCE,0',
    'SYN-A01,SA,00093,PCE,1e2',
    'SYN-A01,SA,00093,NOTUNIT,1',
    'SYN-A01,SA,"00093",PCE,1',
    'OTHER,SA,00093,PCE,1'
  ]) {
    const csv=manifest.trimEnd()+'\n'+tail+'\n';
    for(const newline of ['\n','\r\n']){
      const x=JSON.parse(check(r,csv.replaceAll('\n',newline),true,'json'));
      assert.notEqual(x.status,'passed');
      assert.deepEqual(x.totals,[]);
      assert.equal(x.business,'passed');
      assert.equal(x.issues[0].row,4);
    }
  }
  for(const tail of [
    'SYN-A01,002,SA,00041,PCE,11',
    'SYN-A01,002,SA,00093,PCE,0',
    'SYN-A01,002,SA,00093,PCE,1e2',
    'SYN-A01,002,SA,00093,NOTUNIT,1',
    'SYN-A01,002,SA,"00093",PCE,1',
    'SYN-A01,999,SA,00093,PCE,1',
    'SYN-A01,001,SA,00093,PCE,1',
    'OTHER,002,SA,00093,PCE,1'
  ]) {
    const csv=plan.trimEnd()+'\n'+tail+'\n';
    for(const newline of ['\n','\r\n']){
      const x=JSON.parse(checkCartons(r,csv.replaceAll('\n',newline),true,'json'));
      assert.notEqual(x.status,'passed');
      assert.deepEqual(x.rows,[]);
      assert.equal(x.issue.plan_row,5);
    }
  }
});
