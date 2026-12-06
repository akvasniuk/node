const test = require('node:test');
const assert = require('node:assert');

test('project sanity check', () => {
  assert.strictEqual(2 * 2, 4);
});