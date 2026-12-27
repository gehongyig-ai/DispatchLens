// Independently constructed shipment. Each child carton carries SKU 0903.
// Line numbering and box locations are independent of quantity arithmetic.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { check } from '../dist/validator.js';

const heading = 'shipment,scheme,item,unit,quantity';
const manifest = heading + '\r\nEDU-0903,SA,0903,PCE,18\r\n';
function edi(amounts, { unit = 'PCE', mark = '.', qualifier = '12', parent = 'P1' } = {}) {
  const message = [
    'UNH+AB3+DESADV:D:96A:UN', 'BGM+351+EDU-0903+9', 'DTM+137:20280229:102',
    'CPS+ROOT', 'PAC+1++PX', 'CPS+P1+ROOT', 'PAC+1++PX',
  ];
  for (const [i, qty] of amounts.entries()) {
    const id = String(i + 1);
    message.push('CPS+C' + id + '+' + parent, 'PAC+1++CT', 'LIN+' + id + '++0903:SA',
      'QTY+' + qualifier + ':' + qty + ':' + unit);
  }
  message.push('UNT+' + (message.length + 1) + '+AB3');
  return [ 'UNA:+' + mark + '? ', 'UNB+UNOA:3+TRAIN+CLASS+280229:1330+EDU03',
    ...message, 'UNZ+1+EDU03' ].join("'\r\n") + "'\r\n";
}
function verify(raw, csv) {
  const bytes = new TextEncoder().encode(raw);
  const snapshot = bytes.slice();
  const report = JSON.parse(check(bytes, csv ?? '', csv !== undefined, 'json'));
  assert.deepEqual(bytes, snapshot);
  assert.equal(report.syntax, 'passed');
  assert.equal(report.envelope, 'passed');
  assert.equal(report.upstream_rules, 'not_checked');
  return report;
}

test('legacy manifest compares shipment totals only: swapping 10/8 and 8/10 stays a match', () => {
  for (const pair of [['10', '8'], ['8', '10']]) {
    const r = verify(edi(pair), manifest);
    assert.equal(r.status, 'passed');
    assert.equal(r.reconciliation, 'passed');
    assert.deepEqual(r.entities, { PX: 1, CT: 2 });
    assert.deepEqual(r.packages.map(p => [p.id, p.parent]), [
      ['ROOT', ''], ['P1', 'ROOT'], ['C1', 'P1'], ['C2', 'P1'],
    ]);
    assert.deepEqual(r.lines.map(l => [l.cps, l.raw_quantity]), [['C1', pair[0]], ['C2', pair[1]]]);
    assert.equal(r.totals.length, 1);
    const t = r.totals[0];
    assert.deepEqual([t.key, t.actual, t.expected, t.delta, t.outcome, t.csv_row],
      ['EDU-0903/SA:0903/PCE', '18', '18', '0', 'MATCH', 2]);
    assert.deepEqual(t.rows.map(s => s.segment), [12, 16]);
  }
});

test('strict legacy CSV rejects an extra carton field instead of claiming carton-level agreement', () => {
  const csv = heading + ',cps\nEDU-0903,SA,0903,PCE,10,C1\nEDU-0903,SA,0903,PCE,8,C2\n';
  const r = verify(edi(['8','10']), csv);
  assert.equal(r.reconciliation, 'unsupported');
  assert.equal(r.issues[0].code, 'CSV_HEADER');
  assert.deepEqual(r.totals, []);
});

test('single missing piece localizes both quantity spans and the original manifest row', () => {
  const raw = edi(['10', '7']);
  const r = verify(raw, manifest);
  assert.equal(r.status, 'failed');
  assert.equal(r.totals[0].delta, '-1');
  assert.equal(r.issues[0].code, 'SHORT');
  assert.equal(r.issues[0].row, 2);
  assert.deepEqual(r.issues[0].source, r.lines[0].qty);
  const bytes = Buffer.from(raw);
  for (const [i, amount] of ['10','7'].entries()) {
    const src = r.totals[0].rows[i];
    assert.deepEqual(src, r.segments[src.segment - 1]);
    assert.deepEqual(src, r.lines[i].qty);
    assert.equal(bytes.subarray(src.start, src.end).toString(), "QTY+12:" + amount + ":PCE'");
    assert.equal(bytes.subarray(src.end, src.end + 2).toString(), '\r\n');
  }
});

test('orphan carton blocks all reconciliation and points at the undeclared parent reference', () => {
  const raw = edi(['10','8'], { parent: 'P2' });
  const r = verify(raw, manifest);
  assert.equal(r.business, 'failed');
  assert.equal(r.reconciliation, 'not_checked');
  assert.equal(r.issues[0].code, 'CPS_ORPHAN');
  const s = r.issues[0].source;
  assert.equal(raw.slice(s.start, s.end), "CPS+C1+P2'");
  assert.deepEqual(r.totals, []);
});

test('per-pack qualifier never becomes shipment quantity', () => {
  const r = verify(edi(['10', '8'], { qualifier: '52' }), manifest);
  assert.equal(r.issues[0].code, 'QTY_QUALIFIER');
  assert.equal(r.reconciliation, 'not_checked');
  assert.deepEqual(r.totals, []);
});

test('decimal comma, thousandths and raw leading zeros survive reconciliation', () => {
  const raw = edi(['000,001','0,999'], { unit: 'KGM', mark: ',' });
  const r = verify(raw, heading + '\nEDU-0903,SA,0903,KGM,1.001\n');
  assert.equal(r.totals[0].actual, '1');
  assert.equal(r.totals[0].delta, '-0.001');
  assert.equal(r.lines[0].raw_quantity, '000,001');
  assert.equal(r.totals[0].key, 'EDU-0903/SA:0903/KGM');
});

for (const invalid of ['0.0001','0000000000000001','?+1','1.','0.000']) {
  test('reject unrepresentable or out-of-profile quantity ' + invalid, () => {
    const r = verify(edi(['1', invalid], { unit: 'KGM' }));
    assert.equal(r.status, 'unsupported');
    assert.equal(r.issues[0].code, 'QTY_NUMBER');
    assert.equal(r.issues[0].source.segment, 16);
    assert.deepEqual(r.lines, []);
    assert.deepEqual(r.totals, []);
  });
}

// Verify the exact signed 64-bit boundary without passing through JS Number.
const whole = Array(9).fill('999999999999999').concat('223372036854784');
test('maximal signed 64-bit thousandths aggregate is accepted exactly', () => {
  const r = verify(edi([...whole, '0.807'], { unit: 'KGM' }));
  assert.equal(r.status, 'passed');
  assert.equal(r.totals[0].actual, '9223372036854775.807');
  assert.equal(r.totals[0].outcome, 'OBSERVED');
});
test('one thousandth above the maximal aggregate is stopped at the first overflowing line', () => {
  const raw = edi([...whole, '0.807','0.001'], { unit: 'KGM' });
  const r = verify(raw);
  assert.equal(r.status, 'unsupported');
  assert.equal(r.issues[0].code, 'SUM_OVERFLOW');
  const s = r.issues[0].source;
  assert.equal(raw.slice(s.start, s.end), "QTY+12:0.001:KGM'");
  assert.deepEqual(r.totals, []);
});
