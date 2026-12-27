import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {exercise} from '../dist/generator.js';
import {check} from '../dist/validator.js';
import {review} from '../dist/worksheet.js';

// Replay snapshots pin DL1's payload. Expected business results below are
// computed independently from the delivered EDI and CSV, without a PRNG.
const snapshots = {
  split: 'a7821f05dfde1cbdca59363eef89fb05680e76c481334dadaac4943d7dd3fe88',
  units: '4d84e15b5001e0432157f2eb1f2cf27578c3d26098f918e9287bba0b3df40b47',
  packing: '3f482a5f7e54af32d48734ad2a6dac06eda2759bb871bf1673d38fcf6da3a34e'
};
const seeds = [...Array(32).keys(), 123456, 999999].map(n => String(n).padStart(6, '0'));
const reportFor = (edi, csv) => JSON.parse(check(Buffer.from(edi), csv, true, 'json'));

test('DL1 validates six ASCII digits and the topic, without coercion', () => {
  for (const seed of ['', '1', '00000', '0000000', ' 12345', '-12345', '12.345', '01234\n', '１２３４５６', '١٢٣٤٥٦']) {
    assert.deepEqual(JSON.parse(exercise(seed, 'split')), {error: 'INVALID_SEED'});
  }
  for (const topic of ['', 'Split', 'units ', 'packing\n', 'other']) {
    assert.deepEqual(JSON.parse(exercise('000001', topic)), {error: 'INVALID_TOPIC'});
  }
});

// All generated input quantities are positive, with at most three decimals.
function thousandths(value) {
  assert.match(value, /^\d+(?:\.\d{3})?$/);
  const [integer, fraction = '000'] = value.split('.');
  const result = BigInt(integer + fraction);
  assert.ok(result > 0n);
  return result;
}
function decimal(value) {
  if (value < 0n) return '-' + decimal(-value);
  const digits = String(value).padStart(4, '0');
  return (digits.slice(0, -3) + '.' + digits.slice(-3)).replace(/\.?0+$/, '');
}

function expectReview(report, overall, items, blocker = null) {
  const claims = {schema: 'dispatchlens-claims/1', scope: blocker ? 'practice' : 'reconciliation',
    overall, entities: [], items, blocker};
  const result = JSON.parse(review(JSON.stringify(report), JSON.stringify(claims)));
  assert.equal(result.verdict, blocker ? 'verified_subset' : 'verified', JSON.stringify(result));
}

function audit(topic, seed) {
  const raw = exercise(seed, topic);
  const e = JSON.parse(raw);
  const code = topic[0].toUpperCase();
  const batch = 'SYN-' + code + '-' + seed;
  assert.deepEqual(e, {schema: 'dispatchlens-exercise/1', id: 'DL1-' + topic + '-' + seed,
    topic, seed, edi: e.edi, csv: e.csv});
  assert.match(e.edi, /^(?:[ -~]+'\n)+$/);
  assert.match(e.csv, /^(?:[ -~]+\n)+$/);
  const s = e.edi.trimEnd().split('\n'); // UNA at 0, then one-based source ordinals.
  assert.equal(s[0], "UNA:+.? '");
  assert.equal(s[2], 'UNH+' + code + seed + "+DESADV:D:96A:UN'");
  assert.equal(s[3], 'BGM+351+' + batch + "+9'");
  assert.equal(s[5], "CPS+001'");
  assert.equal(s.at(-2), 'UNT+' + (s.length - 3) + '+' + code + seed + "'");
  assert.equal(s.at(-1), 'UNZ+1+' + batch + "'");
  const r = reportFor(e.edi, e.csv);
  assert.equal(r.shipment, batch);
  assert.equal(r.syntax, 'passed');
  assert.equal(r.envelope, 'passed');
  assert.equal(r.truncated, false);
  const spans = [];
  let offset = 0;
  s.forEach((line, segment) => {
    spans.push({segment, start: offset, end: offset + line.length});
    offset += line.length + 1;
  });
  assert.deepEqual(r.segments, spans.slice(1));

  const packing = topic === 'packing';
  const direct = s.filter(line => /^CPS\+\d+\+001'$/.test(line)).length;
  const cartons = s.slice(7).filter(line => line === "PAC+1++CT'").length;
  assert.ok(direct >= 2 && direct <= (packing ? 3 : 4));
  assert.equal(s.slice(7).filter(line => line === "PAC+1++PX'").length, packing ? direct : 0);
  assert.ok(packing ? cartons > direct : cartons === direct);
  const properRoot = 'PAC+' + direct + (packing ? "++PX'" : "++CT'");
  const blocked = s[6] !== properRoot;
  if (blocked) {
    assert.ok(packing);
    assert.match(s[6], /^PAC\+\d+\+\+PX'$/);
    assert.equal(r.status, 'failed');
    assert.equal(r.business, 'failed');
    assert.equal(r.reconciliation, 'not_checked');
    assert.deepEqual(r.issues.map(x => x.code), ['ROOT_COUNT']);
    assert.deepEqual(r.issues[0].source, spans[6]);
    assert.deepEqual(r.totals, []);
    expectReview(r, 'failed', [], {code: 'ROOT_COUNT', segment: 6});
  }
  // Repair the one disputed declaration in memory. No unrelated issue
  // should be hidden behind a root discrepancy.
  const v = blocked ? reportFor(e.edi.replace(s[6], properRoot), e.csv) : r;
  assert.equal(v.business, 'passed');
  assert.deepEqual(v.entities, packing ? {PX: direct, CT: cartons} : {CT: cartons});

  const keys = new Map();
  let cps, lineNo = 0;
  for (let i = 7; i < s.length; ++i) {
    if (s[i].startsWith('CPS+')) cps = s[i].split('+')[1];
    if (!s[i].startsWith('LIN+')) continue;
    const [, line, item] = /^LIN\+(\d+)\+\+(0\d+):SA'$/.exec(s[i]);
    const [, amount, unit] = /^QTY\+12:([^:]+):(PCE|KGM)'$/.exec(s[i + 1]);
    assert.match(amount, unit === 'PCE' ? /^\d+$/ : /^\d+\.\d{3}$/);
    if (unit === 'KGM') assert.ok(topic === 'units' && !amount.endsWith('.000'));
    const key = batch + '/SA:' + item + '/' + unit;
    assert.equal(line, String(++lineNo));
    assert.deepEqual(v.lines[lineNo - 1], {cps, line, key, raw_quantity: amount, lin: spans[i], qty: spans[i + 1]});
    if (!keys.has(key)) keys.set(key, {total: 0n, rows: [], boxes: new Set()});
    const part = keys.get(key);
    part.total += thousandths(amount);
    part.rows.push(spans[i + 1]);
    part.boxes.add(cps);
  }
  assert.equal(v.lines.length, cartons + (packing ? 0 : 1));
  assert.equal(keys.size, packing ? 1 : 2);
  assert.equal(new Set([...keys.keys()].map(k => k.split('/')[1])).size, topic === 'split' ? 2 : 1);
  assert.equal([...keys.keys()].some(k => k.endsWith('/KGM')), topic === 'units');
  const csv = e.csv.trimEnd().split('\n');
  assert.equal(csv[0], 'shipment,scheme,item,unit,quantity');
  assert.equal(csv.length, keys.size + 1);
  assert.equal(v.totals.length, keys.size);
  const claims = [];
  let outcome, primaryRow, mixed;
  for (let i = 1; i < csv.length; ++i) {
    const [shipment, scheme, sku, unit, qty] = csv[i].split(',');
    const key = shipment + '/' + scheme + ':' + sku + '/' + unit;
    const {total, rows, boxes} = keys.get(key);
    keys.delete(key);
    const expected = thousandths(qty);
    const diff = total - expected;
    const direction = diff < 0n ? 'SHORT' : diff > 0n ? 'OVER' : 'MATCH';
    const delta = (diff > 0n ? '+' : '') + decimal(diff);
    if (rows.length === cartons) {
      assert.equal(boxes.size, cartons);
      if (topic === 'units') assert.equal(unit, 'KGM');
      if (packing) assert.equal(direction, 'MATCH');
      outcome = direction;
      primaryRow = i + 1;
    } else {
      assert.equal(rows.length, 1);
      assert.equal(direction, 'MATCH');
      mixed = [...boxes][0];
    }
    assert.deepEqual(v.totals.find(t => t.key === key),
      {key, actual: decimal(total), expected: decimal(expected), delta, csv_row: i + 1, outcome: direction, rows});
    claims.push({key, advised: decimal(total), delta, csv_row: i + 1, outcome: direction, segments: rows.map(x => x.segment)});
  }
  assert.equal(keys.size, 0);
  const status = outcome === 'MATCH' ? 'passed' : 'failed';
  assert.equal(v.reconciliation, status);
  assert.equal(v.status, status);
  assert.deepEqual(v.issues.map(x => x.code), status === 'passed' ? [] : [outcome]);
  if (status === 'failed') {
    assert.equal(v.issues[0].row, primaryRow);
    assert.deepEqual(v.issues[0].source, spans[claims.find(c => c.outcome === outcome).segments[0]]);
  }
  expectReview(v, status, claims);
  return {outcome: blocked ? 'ROOT_COUNT' : outcome, direct, primaryRow, mixed};
}

for (const [topic, hash] of Object.entries(snapshots)) {
  test('DL1 replay and stable payload / ' + topic, () => {
    const first = exercise('000001', topic);
    exercise('999999', 'units');
    assert.equal(exercise('000001', topic), first);
    assert.equal(createHash('sha256').update(first).digest('hex'), hash);
  });
  test('DL1 evidence, manifest and worksheet / ' + topic + ' / ' + seeds.length + ' seeds', () => {
    const results = seeds.map(seed => {
      try { return audit(topic, seed); }
      catch (err) { err.message = topic + ' ' + seed + ' ' + err.message; throw err; }
    });
    const values = name => [...new Set(results.map(result => result[name]))].sort();
    assert.deepEqual(values('outcome'), topic === 'packing' ? ['MATCH', 'ROOT_COUNT'] : ['MATCH', 'OVER', 'SHORT']);
    assert.deepEqual(values('direct'), topic === 'packing' ? [2, 3] : [2, 3, 4]);
    if (topic !== 'packing') {
      assert.deepEqual(values('primaryRow'), [2, 3]);
      assert.ok(values('mixed').length > 1);
    }
  });
}
