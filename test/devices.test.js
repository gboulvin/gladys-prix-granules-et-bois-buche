import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createFakeGladys } from '@gladysassistant/integration-sdk/testing';
import { DEVICE_POLL_FREQUENCIES } from '@gladysassistant/integration-sdk';
import {
  DEVICE_BLUEPRINTS,
  buildDiscoveredDevices,
  createPoller,
  findBlueprintByDevice,
} from '../src/devices/index.js';
import { NEW_INDEX_TRIGGER, refreshIndex, resetLastIndex } from '../src/devices/pelletPrice.js';
import { normalizeConfig } from '../src/config.js';
import { loadLastIndex } from '../src/state.js';
import { html, fakeFetch, tempStateFile } from './helpers.js';

const config = normalizeConfig();

test('Gladys accepts the discovery payload, features carry every required column', async () => {
  const gladys = createFakeGladys();
  const devices = buildDiscoveredDevices(gladys, config);
  await gladys.publishDiscoveredDevices(devices);
  assert.equal(gladys.fake.discoveredDevices.length, DEVICE_BLUEPRINTS.length);
  for (const feature of devices.flatMap((d) => d.features)) {
    assert.ok(feature.name);
    assert.ok(Number.isFinite(feature.min) && Number.isFinite(feature.max));
    assert.ok(feature.min <= feature.max);
    assert.equal(typeof feature.read_only, 'boolean');
    assert.equal(typeof feature.has_feedback, 'boolean');
  }
});

test('polled devices use a poll frequency Gladys knows', () => {
  const gladys = createFakeGladys();
  const [device] = buildDiscoveredDevices(gladys, config);
  assert.equal(device.should_poll, true);
  assert.ok(Object.values(DEVICE_POLL_FREQUENCIES).includes(device.poll_frequency));
});

test('refreshIndex publishes the prices, and the trigger only on a new period', async () => {
  resetLastIndex();
  const stateFile = await tempStateFile();
  const gladys = createFakeGladys();
  const [device] = buildDiscoveredDevices(gladys, config);
  const id = (key) => `${device.external_id}:${key}`;

  await refreshIndex(gladys, { fetchImpl: fakeFetch(), stateFile });
  assert.equal(gladys.fake.lastState(id('bulk-price-per-tonne')), 397);
  assert.equal(gladys.fake.lastState(id('bag-price-15kg')), 6.09);
  assert.equal(gladys.fake.lastState(id('energy-cost-bag')), 0.0883);
  assert.equal(gladys.fake.sceneEvents.length, 0, 'first read announces nothing');
  assert.equal((await loadLastIndex(stateFile)).period, '2026-T3');

  await refreshIndex(gladys, { fetchImpl: fakeFetch(), stateFile });
  assert.equal(gladys.fake.sceneEvents.length, 0, 'same period: no event');

  const next = html
    .replaceAll('3ᵉ', '4ᵉ')
    .replaceAll('troisième', 'quatrième')
    .replace('397 € la tonne livrée.</li>', '410 € la tonne livrée.</li>');
  await refreshIndex(gladys, { fetchImpl: fakeFetch(next), stateFile });
  assert.equal(gladys.fake.sceneEvents.length, 1);
  assert.equal(
    gladys.fake.sceneEvents[0].key ?? gladys.fake.sceneEvents[0].scene_event_key,
    NEW_INDEX_TRIGGER,
  );
  resetLastIndex();
});

test('the poller applies the user interval', async () => {
  const gladys = createFakeGladys();
  const [device] = buildDiscoveredDevices(gladys, config);
  assert.equal(findBlueprintByDevice(gladys, device).key, 'pellet-price');
  let reads = 0;
  const blueprint = DEVICE_BLUEPRINTS[0];
  const original = blueprint.onPoll;
  blueprint.onPoll = async () => {
    reads += 1;
  };
  try {
    const poll = createPoller();
    assert.equal(await poll(gladys, device, config), true);
    assert.equal(await poll(gladys, device, config), false);
    assert.equal(await poll(gladys, device, { poll_frequency: 0 }), true);
    assert.equal(reads, 2);
    assert.equal(await poll(gladys, { external_id: 'other' }, config), false);
  } finally {
    blueprint.onPoll = original;
  }
});
