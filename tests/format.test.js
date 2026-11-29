import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatTimer } from '../utils/format.js';

test('timer shows minutes, seconds and tenths', () => {
  assert.equal(formatTimer(0), '0:00.0');
  assert.equal(formatTimer(18349), '0:18.3');
  assert.equal(formatTimer(65000), '1:05.0');
  assert.equal(formatTimer(600000), '10:00.0');
});
