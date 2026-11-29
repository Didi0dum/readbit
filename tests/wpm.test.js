import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseWpm, measureWpm } from '../utils/wpm.js';

test('accepts whole numbers from 50 to 1000', () => {
  assert.equal(parseWpm('50'), 50);
  assert.equal(parseWpm('230'), 230);
  assert.equal(parseWpm('1000'), 1000);
  assert.equal(parseWpm(' 230 '), 230);
});

test('rejects everything else', () => {
  for (const text of ['', '   ', '0', '12', '49', '1001', '5000', 'abc', '230.5', '-230', '1e3', '0x64', '2 30']) {
    assert.equal(parseWpm(text), null, `"${text}"`);
  }
});

test('measured speed is rounded to the nearest 5', () => {
  assert.equal(measureWpm(70, 18300), 230);
  assert.equal(measureWpm(200, 60000), 200);
  assert.equal(measureWpm(200, 59000), 205);
});
