// Scene actions (manifest `scene_actions`), keyed by the manifest key.
// Scene TRIGGERS are fired by the device, see src/devices/pelletPrice.js.

import { createLogger } from '@gladysassistant/integration-sdk';
import { refreshIndex } from './devices/pelletPrice.js';

const logger = createLogger({ name: 'scenes' });

export const SCENE_ACTIONS = {
  // Read the index now and publish it; outputs are readable by later actions.
  async refresh_prices(gladys) {
    logger.info('Scene action refresh_prices');
    const index = await refreshIndex(gladys);
    return {
      period: index.period,
      bulk_price: index.bulkPerTonne ?? 0,
      bag_price: index.bagPrice ?? 0,
    };
  },
};
