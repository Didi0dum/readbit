import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeProgress } from '../utils/progress.js';

test('whole page: 0 at the top, 100 at the bottom', () => {
  const page = { viewportHeight: 1000, top: 0, height: 5000 };
  assert.equal(computeProgress({ ...page, scrollY: 0 }), 0);
  assert.equal(computeProgress({ ...page, scrollY: 2000 }), 50);
  assert.equal(computeProgress({ ...page, scrollY: 4000 }), 100);
});

test('article: counts only while scrolling through it', () => {
  const article = { viewportHeight: 1000, top: 500, height: 3000 };
  assert.equal(computeProgress({ ...article, scrollY: 0 }), 0);
  assert.equal(computeProgress({ ...article, scrollY: 500 }), 0);
  assert.equal(computeProgress({ ...article, scrollY: 1500 }), 50);
  assert.equal(computeProgress({ ...article, scrollY: 2500 }), 100);
  assert.equal(computeProgress({ ...article, scrollY: 6000 }), 100);
});

test('text that fits on the screen has no scroll progress', () => {
  assert.equal(computeProgress({ viewportHeight: 1000, top: 100, height: 600, scrollY: 0 }), 0);
});
