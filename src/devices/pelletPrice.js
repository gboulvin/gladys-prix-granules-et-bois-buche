// -----------------------------------------------------------------------------
// Device: PELLET PRICE INDEX. One cloud "device" (the national Propellet
// index) with one sensor per price, refreshed by polling. When a new quarter
// index appears it also fires the `new_price_index` scene trigger.
// -----------------------------------------------------------------------------

import {
  createLogger,
  DEVICE_FEATURE_CATEGORIES,
  DEVICE_FEATURE_TYPES,
  DEVICE_FEATURE_UNITS,
  DEVICE_POLL_FREQUENCIES,
} from '@gladysassistant/integration-sdk';
import { fetchIndex } from '../propellet.js';
import { loadLastIndex, saveLastIndex } from '../state.js';

const DEVICE_TYPE = 'pellet-price';
const logger = createLogger({ name: DEVICE_TYPE });

// Unique id given by the platform: the single national index. Forever.
const PLATFORM_DEVICE_ID = 'propellet-france';

// Scene trigger key, as declared in the manifest. Keys are forever.
export const NEW_INDEX_TRIGGER = 'new_price_index';

// Feature keys, also forever (Gladys keys history on them). `field` is the
// property of the parsed index feeding the feature.
export const FEATURES = [
  { key: 'bulk-price-per-tonne', field: 'bulkPerTonne', name: 'Pellets, bulk (€/t)', max: 5000 },
  { key: 'bag-price-15kg', field: 'bagPrice', name: 'Pellets, 15 kg bag (€)', max: 100 },
  { key: 'pallet-price', field: 'palletPrice', name: 'Pellets, pallet (€)', max: 5000 },
  { key: 'energy-cost-bag', field: 'kwhBag', name: 'Energy cost, bag (€/kWh)', max: 1 },
  { key: 'energy-cost-bulk', field: 'kwhBulk', name: 'Energy cost, bulk (€/kWh)', max: 1 },
];

// Last index seen by this process (loaded from /data at the first read).
let lastIndex;

export function resetLastIndex() {
  lastIndex = undefined;
}

/**
 * Fetch the index, publish its prices, and fire the trigger on a new period.
 * Resolves the parsed index. `fetchImpl` is injectable for the tests.
 */
export async function refreshIndex(gladys, { fetchImpl, stateFile } = {}) {
  const index = await fetchIndex(fetchImpl);
  const ids = gladys.externalIds(DEVICE_TYPE, PLATFORM_DEVICE_ID);
  const states = FEATURES.filter(({ field }) => index[field] !== null).map(({ key, field }) => ({
    device_feature_external_id: ids.feature(key),
    state: index[field],
  }));
  await gladys.publishStates(states);

  if (lastIndex === undefined) {
    lastIndex = await loadLastIndex(stateFile);
  }
  const previous = lastIndex;
  lastIndex = index;
  await saveLastIndex(index, stateFile);
  // First ever read: nothing to compare with, and no "new" announcement.
  if (previous && previous.period !== index.period) {
    logger.info(`New index ${index.period} (was ${previous.period})`);
    await gladys.publishSceneEvent(NEW_INDEX_TRIGGER, {
      device: ids.device,
      period: index.period,
      bulk_price: index.bulkPerTonne,
      bag_price: index.bagPrice,
      previous_bulk_price: previous.bulkPerTonne ?? null,
    });
  }
  return index;
}

export const pelletPrice = {
  key: DEVICE_TYPE,

  sceneTriggers: [NEW_INDEX_TRIGGER],

  deviceExternalId(gladys) {
    return gladys.externalIds(DEVICE_TYPE, PLATFORM_DEVICE_ID).device;
  },

  buildDevice(gladys) {
    const ids = gladys.externalIds(DEVICE_TYPE, PLATFORM_DEVICE_ID);
    return {
      name: 'Propellet pellet price index',
      external_id: ids.device,
      should_poll: true,
      poll_frequency: DEVICE_POLL_FREQUENCIES.EVERY_MINUTES,
      features: FEATURES.map(({ key, name, max }) => ({
        name,
        external_id: ids.feature(key),
        category: DEVICE_FEATURE_CATEGORIES.CURRENCY,
        type: DEVICE_FEATURE_TYPES.CURRENCY.DECIMAL,
        unit: DEVICE_FEATURE_UNITS.EURO,
        min: 0,
        max,
        read_only: true,
        has_feedback: false,
        keep_history: true,
      })),
    };
  },

  // Manifest action: a button in the Configuration screen.
  actions: {
    async test_source() {
      const index = await fetchIndex();
      return {
        en: `Propellet OK: ${index.period}, bulk ${index.bulkPerTonne} €/t, bag ${index.bagPrice} €.`,
        fr: `Propellet OK : ${index.period}, vrac ${index.bulkPerTonne} €/t, sac ${index.bagPrice} €.`,
        de: `Propellet OK: ${index.period}, lose ${index.bulkPerTonne} €/t, Sack ${index.bagPrice} €.`,
        es: `Propellet OK: ${index.period}, a granel ${index.bulkPerTonne} €/t, saco ${index.bagPrice} €.`,
      };
    },
  },

  async onPoll(gladys) {
    logger.info('Polling the Propellet index...');
    await refreshIndex(gladys);
  },
};
