import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_CONFIG, normalizeConfig } from '../src/config.js';

test('normalizeConfig applies the defaults and coerces types', () => {
  assert.deepEqual(normalizeConfig(), DEFAULT_CONFIG);
  assert.equal(normalizeConfig({ poll_frequency: '7200' }).poll_frequency, 7200);
  assert.equal(
    normalizeConfig({ poll_frequency: 'x' }).poll_frequency,
    DEFAULT_CONFIG.poll_frequency,
  );
});
