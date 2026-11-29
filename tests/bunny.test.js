import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pickReadingAlternate, READING_ALTERNATES, DOZING } from '../utils/bunny.js';

test('dozing comes up about once in 15 swaps', () => {
  assert.equal(pickReadingAlternate(0, 0.5), DOZING);
  assert.equal(pickReadingAlternate(0.06, 0.5), DOZING);
  assert.notEqual(pickReadingAlternate(0.07, 0.5), DOZING);
});

test('otherwise any alternate can be picked', () => {
  assert.equal(pickReadingAlternate(0.5, 0), READING_ALTERNATES[0]);
  assert.equal(pickReadingAlternate(0.5, 0.999), READING_ALTERNATES.at(-1));
  assert.ok(!READING_ALTERNATES.includes(DOZING));
});
