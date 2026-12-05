// v0.1.0 compatibility fixture for the subset-sum teaching construction.
// These values were recorded on 2026-12-05 from ENEE-641's independently hosted
// engine (site/visualizations/subset-sum-engine.js at ef82324) and match this module.
// The 000 rows were checked by hand: clause counts 2,3,2,0 need slack 2,1,2,4; C4 can only reach 3.
// A change to any value here is a breaking change: release a new version (docs/VERSIONING.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import { TARGET, NUMBERS, evaluateSubsetSum } from '../src/subset-sum.js';

const EXPECTED = {
  '000': { digits: '1114443', sat: false, labels: ["v1'", "v2'", "v3'", "s1'", 's2', "s3'", 's4', "s4'"] },
  '001': { digits: '1114444', sat: true },
  '010': { digits: '1114444', sat: true },
  '011': { digits: '1113444', sat: false },
  '100': { digits: '1114444', sat: true },
  '101': { digits: '1114444', sat: true },
  '110': { digits: '1114434', sat: false },
  '111': { digits: '1114344', sat: false },
};

test('pinned construction: target and the 14 row numbers', () => {
  assert.equal(TARGET, '1114444');
  assert.deepEqual(NUMBERS.map(r => `${r.label}=${r.digits}`), [
    'v1=1001001', "v1'=1000110", 'v2=0100001', "v2'=0101110", 'v3=0010011', "v3'=0011100",
    's1=0001000', "s1'=0002000", 's2=0000100', "s2'=0000200",
    's3=0000010', "s3'=0000020", 's4=0000001', "s4'=0000002",
  ]);
});

test('pinned digit sums and satisfiability for all eight assignments', () => {
  for (const [bits, want] of Object.entries(EXPECTED)) {
    const r = evaluateSubsetSum(bits.split('').map(Number));
    assert.equal(r.digits.join(''), want.digits, `digits for ${bits}`);
    assert.equal(r.formulaSatisfied, want.sat, `satisfied for ${bits}`);
    assert.equal(r.matchesTarget, want.sat, `target match for ${bits}`);
    if (want.labels) assert.deepEqual(r.selectedLabels, want.labels, `rows for ${bits}`);
  }
});
