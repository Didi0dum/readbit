import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatTimer, formatReadingTime, formatWordsLine, formatProgress } from '../utils/format.js';

test('timer shows minutes, seconds and tenths', () => {
  assert.equal(formatTimer(0), '0:00.0');
  assert.equal(formatTimer(18349), '0:18.3');
  assert.equal(formatTimer(65000), '1:05.0');
  assert.equal(formatTimer(600000), '10:00.0');
});

test('reading time', () => {
  assert.equal(formatReadingTime(0.2), '< 1 min');
  assert.equal(formatReadingTime(0.5), '≈ 1 min');
  assert.equal(formatReadingTime(8), '≈ 8 min');
  assert.equal(formatReadingTime(7.6), '≈ 8 min');
  assert.equal(formatReadingTime(125), '≈ 125 min');
});

test('words line uses thousands separators', () => {
  assert.equal(formatWordsLine(1840, 230), '1,840 words · at 230 wpm');
  assert.equal(formatWordsLine(12, 230), '12 words · at 230 wpm');
});

test('progress line drops the minutes left near the end', () => {
  assert.equal(formatProgress(40, 4.8), '40% read · ~5 min left');
  assert.equal(formatProgress(99.6, 0.1), '100% read');
  assert.equal(formatProgress(0, 8), '0% read · ~8 min left');
});
