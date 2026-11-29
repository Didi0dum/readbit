import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pickReadingSwap, READING_ALTERNATES, BLINK, DOZING } from '../utils/bunny.js';

test('almost half of the swaps are blinks', () => {
  assert.equal(pickReadingSwap(0, 0.5), BLINK);
  assert.equal(pickReadingSwap(0.44, 0.5), BLINK);
  assert.notEqual(pickReadingSwap(0.46, 0.5), BLINK);
});

test('dozing comes up about once in 15 swaps', () => {
  assert.equal(pickReadingSwap(0.46, 0.5), DOZING);
  assert.equal(pickReadingSwap(0.51, 0.5), DOZING);
  assert.notEqual(pickReadingSwap(0.52, 0.5), DOZING);
});

test('otherwise any alternate can be picked', () => {
  assert.equal(pickReadingSwap(0.9, 0), READING_ALTERNATES[0]);
  assert.equal(pickReadingSwap(0.9, 0.999), READING_ALTERNATES.at(-1));
  assert.ok(!READING_ALTERNATES.includes(BLINK));
  assert.ok(!READING_ALTERNATES.includes(DOZING));
});
