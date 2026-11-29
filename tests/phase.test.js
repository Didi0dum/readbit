import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getBunnyPhase } from '../utils/phase.js';

test('no answer from the page is error', () => {
  assert.equal(getBunnyPhase(null), 'error');
});

test('page without an article is idle, whatever the progress', () => {
  assert.equal(getBunnyPhase({ readable: false, progress: 0 }), 'idle');
  assert.equal(getBunnyPhase({ readable: false, progress: 50 }), 'idle');
});

test('progress picks the reading phase', () => {
  const cases = [
    [0, 'start'],
    [2.9, 'start'],
    [3, 'read'],
    [84.9, 'read'],
    [85, 'end'],
    [97.9, 'end'],
    [98, 'done'],
    [100, 'done'],
  ];
  for (const [progress, phase] of cases) {
    assert.equal(getBunnyPhase({ readable: true, progress }), phase, `progress ${progress}`);
  }
});
