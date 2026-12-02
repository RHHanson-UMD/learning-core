import test from 'node:test';
import assert from 'node:assert/strict';
import {project, bayes, convolve, quadraticDescent} from '../src/foundations.js';

test('projection agrees with an exact 3-4-5 fixture and orthogonality', () => {
  const r = project([5, 0], [3, 4]);
  assert.equal(r.coefficient, 0.6);
  assert.ok(Math.abs(r.projection[0] - 1.8) < 1e-12);
  assert.ok(Math.abs(r.projection[1] - 2.4) < 1e-12);
  assert.ok(Math.abs(r.residual[0] * 3 + r.residual[1] * 4) < 1e-12);
  assert.deepEqual(project([2, 3], [0, 1]).projection, [0, 3]);
  assert.throws(() => project([1], [0]), RangeError);
  assert.throws(() => project([1], [1, 2]), RangeError);
});
test('Bayes matches a population count and handles impossible evidence', () => {
  // Out of 1000: 90 true positives, 180 false positives => 90/270.
  assert.ok(Math.abs(bayes(0.1, 0.9, 0.2).posterior - 1/3) < 1e-12);
  assert.equal(bayes(1, 1, 0).posterior, 1);
  assert.equal(bayes(0, 1, 1).posterior, 0);
  assert.throws(() => bayes(0, 1, 0), RangeError);
  assert.throws(() => bayes(-0.1, 1, 1), RangeError);
});
test('convolution matches polynomial multiplication, identity, and signed cancellation', () => {
  assert.deepEqual(convolve([1, 2, 3], [1, -1]), [1, 1, 1, -3]);
  assert.deepEqual(convolve([2, -3], [0, 1]), [0, 2, -3]);
  assert.deepEqual(convolve([2, -3], [1]), [2, -3]);
  assert.deepEqual(convolve([1, 2], [3, 4]), convolve([3, 4], [1, 2]));
});
test('quadratic descent has known contraction, oscillation, and divergence', () => {
  assert.deepEqual(quadraticDescent(8, 0.5, 3), [8, 4, 2, 1]);
  assert.deepEqual(quadraticDescent(2, 2, 2), [2, -2, 2]);
  assert.deepEqual(quadraticDescent(2, 3, 2), [2, -4, 8]);
  assert.deepEqual(quadraticDescent(2, 0, 0), [2]);
  assert.throws(() => quadraticDescent(2, 1, 101), RangeError);
});
test('models reject nonfinite and malformed inputs', () => {
  for (const x of [NaN, Infinity, '1', null]) {
    assert.throws(() => bayes(x, 1, 1), TypeError);
    assert.throws(() => project([x], [1]), TypeError);
    assert.throws(() => convolve([x], [1]), TypeError);
    assert.throws(() => quadraticDescent(x, 1, 1), TypeError);
  }
  assert.throws(() => convolve([], [1]), TypeError);
});
