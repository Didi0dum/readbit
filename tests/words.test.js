import { test } from 'node:test';
import assert from 'node:assert/strict';
import { countWords } from '../utils/words.js';

test('counts words, not spaces or punctuation', () => {
  assert.equal(countWords('Hello, world!', 'en'), 2);
  assert.equal(countWords('  one   two\n\nthree  ', 'en'), 3);
  assert.equal(countWords('— “Quoted” words… — here.', 'en'), 3);
  assert.equal(countWords('', 'en'), 0);
});

test('numbers count as words', () => {
  assert.equal(countWords('1,840 words at 230 wpm', 'en'), 5);
});

test('works for languages without spaces', () => {
  assert.ok(countWords('我喜欢读书', 'zh') > 1);
});

test('an invalid lang falls back instead of throwing', () => {
  assert.equal(countWords('Hello there', 'en_US'), 2);
  assert.equal(countWords('Hello there', 'not a language'), 2);
});
