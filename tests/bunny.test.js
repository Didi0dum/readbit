import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pickReadingSwap, isDozing, READING_ALTERNATES, BLINK, DOZING } from '../utils/bunny.js';

test('almost half of the swaps are blinks', () => {
  assert.equal(pickReadingSwap(0, 0.5, null), BLINK);
  assert.equal(pickReadingSwap(0.44, 0.5, null), BLINK);
  assert.notEqual(pickReadingSwap(0.46, 0.5, null), BLINK);
});

test('otherwise any alternate can be picked', () => {
  assert.equal(pickReadingSwap(0.9, 0, null), READING_ALTERNATES[0]);
  assert.equal(pickReadingSwap(0.9, 0.999, null), READING_ALTERNATES.at(-1));
});

test('the same alternate never comes twice in a row', () => {
  assert.equal(pickReadingSwap(0.9, 0, READING_ALTERNATES[0]), READING_ALTERNATES[1]);
  assert.equal(pickReadingSwap(0.9, 0.999, READING_ALTERNATES.at(-1)), READING_ALTERNATES[0]);
});

test('blink and dozing are not random alternates', () => {
  assert.ok(!READING_ALTERNATES.includes(BLINK));
  assert.ok(!READING_ALTERNATES.includes(DOZING));
});

test('dozes off after three minutes without scrolling', () => {
  assert.equal(isDozing(0), false);
  assert.equal(isDozing(179_999), false);
  assert.equal(isDozing(180_000), true);
});
