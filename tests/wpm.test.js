import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseWpm } from '../utils/wpm.js';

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
