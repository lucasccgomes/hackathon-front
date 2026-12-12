import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateValue, calculateQuantity } from '../src/components/calculation.js';

test('converts quantity to illustrative value', () => assert.equal(calculateValue(2, 100, 5), 1000));
test('converts value to quantity', () => assert.equal(calculateQuantity(1000, 100, 5), 2));
test('preserves blank input and rejects invalid rates and negative quantities', () => {
  assert.equal(calculateValue('', 100, 5), '');
  assert.equal(calculateValue(-1, 100, 5), '');
  assert.equal(calculateQuantity(10, 100, 0), '');
  assert.equal(calculateValue('invalid', 100, 5), '');
});
