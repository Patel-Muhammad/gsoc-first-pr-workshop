// These tests fail on purpose. Find the bugs in lib/gsoc.js and fix them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { daysUntil, stipendSplit, isEligible } from '../lib/gsoc.js';

test('days until tomorrow is 1', () => {
  assert.equal(daysUntil(new Date(2027, 2, 16), new Date(2027, 2, 15)), 1);
});

test('days until today is 0', () => {
  assert.equal(daysUntil(new Date(2027, 2, 15), new Date(2027, 2, 15)), 0);
});

test('stipend: 45% at midterm, 55% at the end', () => {
  assert.deepEqual(stipendSplit(3000), { midterm: 1350, final: 1650 });
});

test('18 years old is eligible', () => {
  assert.equal(isEligible(18, 0), true);
});

test('17 years old is not eligible', () => {
  assert.equal(isEligible(17, 0), false);
});

test('3 years in open source is not a beginner', () => {
  assert.equal(isEligible(25, 3), false);
});
