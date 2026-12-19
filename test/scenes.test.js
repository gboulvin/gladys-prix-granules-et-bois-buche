import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createFakeGladys } from '@gladysassistant/integration-sdk/testing';
import { SCENE_ACTIONS } from '../src/scenes.js';
import { resetLastIndex } from '../src/devices/pelletPrice.js';

test('refresh_prices reads the index and returns the declared outputs', async () => {
  resetLastIndex();
  const realFetch = globalThis.fetch;
  const { html, fakeFetch } = await import('./helpers.js');
  globalThis.fetch = fakeFetch(html);
  process.env.PELLET_STATE_FILE = '';
  try {
    const gladys = createFakeGladys();
    const out = await SCENE_ACTIONS.refresh_prices(gladys, { fields: {} });
    assert.deepEqual(out, { period: '2026-T3', bulk_price: 397, bag_price: 6.09 });
  } finally {
    globalThis.fetch = realFetch;
    resetLastIndex();
  }
});
