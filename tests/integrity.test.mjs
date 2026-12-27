// Direct module checks use damaged report copies. User-facing CLI checks always
// generate the report anew from synthetic EDI and CSV via the original validator.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { review } from '../dist/worksheet.js';

const load = name => JSON.parse(readFileSync(name, 'utf8'));
const grade = (r, c) => JSON.parse(review(JSON.stringify(r), JSON.stringify(c)));

for (const [description, change] of [
  ['business passed despite syntax failure', r => r.syntax = 'failed'],
  ['business passed despite envelope failure', r => r.envelope = 'failed'],
  ['missing message', r => r.messages = 0],
  ['different shipment from all item keys', r => r.shipment = 'OTHER'],
  ['passed overall despite failed reconciliation', (r, c) => r.status = c.overall = 'passed'],
  ['missing discrepancy diagnostics', r => r.issues = []],
  ['diagnostic outside source', r => r.issues[0].source.segment = 999],
  ['lines present without packaging', r => { r.packages = []; r.entities = {}; }],
  ['root declaration differs from actual child count', r => r.packages[0].count = '3'],
  ['undeclared parent', r => r.packages[1].parent = '999'],
  ['undeclared item container', r => r.lines[0].cps = '999'],
  ['line number alias', r => r.lines[1].line = '01'],
  ['missing LIN source', r => delete r.lines[0].lin],
  ['forged CPS byte offset', r => r.packages[0].cps.start = -5],
  ['matching yet negative QTY spans', r => {
    r.segments[9].start = r.lines[0].qty.start = r.totals[0].rows[0].start = -9;
  }],
  ['CSV outside contiguous data rows', (r, c) => r.totals[2].csv_row = c.items[2].csv_row = 777],
  ['zero quantity marked MISSING', (r, c) => {
    r.totals[2].expected = '0';
    r.totals[2].delta = c.items[2].delta = '0';
  }],
]) {
  test('inconsistent report rejected: ' + description, () => {
    const r = load('fixtures/report-c.json'), c = load('fixtures/claims-c-exact.json');
    change(r, c);
    assert.equal(grade(r, c).error, 'REPORT_INTEGRITY');
  });
}

test('blocker and claim cannot agree on a segment outside the message', () => {
  const r = load('fixtures/report-d.json'), c = load('fixtures/claims-d-blocker.json');
  r.issues[0].source.segment = c.blocker.segment = 999;
  assert.equal(grade(r, c).error, 'REPORT_INTEGRITY');
});

for (const name of ['docs/discrepancy.json', 'docs/pallet.json', 'fixtures/report-c.json', 'fixtures/report-b.json']) {
  test('legacy complete report accepted: ' + name, () => {
    const r = load(name);
    const items = r.totals.map(t => ({
      key: t.key, advised: t.actual, outcome: t.outcome, delta: t.delta ?? null,
      segments: t.rows.map(x => x.segment), csv_row: t.csv_row ?? null,
    }));
    const c = { schema: 'dispatchlens-claims/1', scope: 'reconciliation', overall: r.status, entities: [], items };
    assert.equal(grade(r, c).verdict, 'verified');
  });
}

function runReview(claim, { edi = 'examples/split.edi', csv = readFileSync('examples/split.csv', 'utf8'), exit = 3 } = {}) {
  mkdirSync('_build', { recursive: true });
  const dir = mkdtempSync('_build/review-input-');
  try {
    const claimsPath = dir + '/claims.json', csvPath = dir + '/input.csv';
    writeFileSync(claimsPath, JSON.stringify({
      schema: 'dispatchlens-claims/1', scope: 'practice', overall: 'failed',
      entities: [], items: [], blocker: null, ...claim,
    }));
    writeFileSync(csvPath, csv);
    const p = spawnSync(process.execPath, ['bin/dispatchlens-review.mjs', '--json', claimsPath, edi, csvPath],
      { encoding: 'utf8', timeout: 10000 });
    assert.ifError(p.error);
    assert.equal(p.status, exit, p.stderr + p.stdout);
    assert.equal(p.stderr, '');
    return JSON.parse(p.stdout);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test('CLI shows the true blocker source, not the submitted segment', () => {
  const r = runReview({ blocker: { code: 'ROOT_COUNT', segment: 8 } },
    { edi: 'examples/root-count.edi', csv: readFileSync('examples/pallet.csv', 'utf8'), exit: 4 });
  const blocker = r.checks.find(c => c.target === 'blocker');
  assert.equal(r.verdict, 'needs_correction');
  assert.equal(blocker.grade, 'wrong_evidence');
  assert.deepEqual(blocker.expected_segments, [6]);
});

test('CLI cannot verify a guess of zero for an unspecified package type', () => {
  const r = runReview({ overall: 'passed', entities: [{ type: 'PX', count: '0', segments: [] }] });
  assert.equal(r.verdict, 'not_assessable');
});

test('CLI does not grade an item when malformed manifest prevents comparison', () => {
  const r = runReview({ overall: 'unsupported', items: [{
    key: 'SYN-A01/SA:00041/PCE', advised: '18', delta: null, outcome: 'OBSERVED',
    segments: [10, 16], csv_row: null,
  }] }, { csv: 'bad header\n' });
  assert.equal(r.verdict, 'not_assessable');
});

test('CLI never accepts a manifest discrepancy as a blocker after diagnostic truncation', () => {
  const csv = readFileSync('examples/split.csv', 'utf8').replace('00041', '0041').trimEnd()
    + '\n' + Array.from({ length: 41 }, (_, i) => 'SYN-A01,SA,NEW' + i + ',PCE,1\n').join('');
  const r = runReview({ blocker: { code: 'UNLISTED', segment: 10 } }, { csv });
  assert.equal(r.verdict, 'not_assessable');
});


test('blockers require recognized business codes with matching scope and location',()=>{
  for(const code of ['FAKE','CSV_HEADER','DTM_DATE','MESSAGE_SCOPE','QTY_MISSING']){
    const r=load('fixtures/report-d.json'), c=load('fixtures/claims-d-blocker.json');
    r.issues[0].code=c.blocker.code=code;
    assert.equal(grade(r,c).error,'REPORT_INTEGRITY');
  }
});
test('synchronized but impossible source lengths do not support a positive verdict',()=>{
  for(const segment of [5,6,9,10]){
    const r=load('fixtures/report-c.json');
    const altered=JSON.parse(JSON.stringify(r),(_,v)=>{
      if(v?.segment===segment)v.end=v.start+4;
      return v;
    });
    assert.equal(grade(altered,load('fixtures/claims-c-exact.json')).error,'REPORT_INTEGRITY');
  }
});
