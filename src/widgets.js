// Dashboard widget: live pellet prices (device-bound tiles), the index period
// and a refresh button.

import { createLogger, WIDGET_COLORS } from '@gladysassistant/integration-sdk';
import { FEATURES, refreshIndex } from './devices/pelletPrice.js';

const logger = createLogger({ name: 'widgets' });

export const PELLET_PRICES_WIDGET = 'pellet_prices';
const ACTIONS = { REFRESH: 'refresh' };

const TILES = [
  { key: 'bulk-price-per-tonne', label: { en: 'Bulk', fr: 'Vrac', de: 'Lose', es: 'A granel' } },
  {
    key: 'bag-price-15kg',
    label: { en: '15 kg bag', fr: 'Sac de 15 kg', de: 'Sack 15 kg', es: 'Saco de 15 kg' },
  },
  {
    key: 'energy-cost-bag',
    label: {
      en: 'Cost per kWh (bag)',
      fr: 'Coût du kWh (sac)',
      de: 'Kosten pro kWh (Sack)',
      es: 'Coste por kWh (saco)',
    },
  },
];

export const WIDGETS = {
  [PELLET_PRICES_WIDGET]: {
    async get(gladys) {
      logger.debug(`onWidgetGet <- ${PELLET_PRICES_WIDGET}`);
      const ids = gladys.externalIds('pellet-price', 'propellet-france');
      const known = new Set(FEATURES.map((f) => f.key));
      return {
        ttl_seconds: 3600,
        components: [
          // Live tiles follow the published states: no TTL involved.
          ...TILES.filter((tile) => known.has(tile.key)).map((tile) => ({
            type: 'value',
            label: tile.label,
            icon: 'flame',
            device_feature: ids.feature(tile.key),
          })),
          {
            type: 'status',
            items: [
              {
                label: { en: 'Source', fr: 'Source', de: 'Quelle', es: 'Fuente' },
                icon: 'globe',
                value: 'Propellet / CEEB',
                color: WIDGET_COLORS.NEUTRAL,
              },
            ],
          },
          {
            type: 'button',
            label: { en: 'Refresh', fr: 'Actualiser', de: 'Aktualisieren', es: 'Actualizar' },
            icon: 'refresh-cw',
            style: 'secondary',
            action: { key: ACTIONS.REFRESH },
          },
        ],
      };
    },

    async action(gladys, { actionKey }) {
      logger.info(`onWidgetAction <- ${PELLET_PRICES_WIDGET}.${actionKey}`);
      if (actionKey === ACTIONS.REFRESH) {
        const index = await refreshIndex(gladys);
        return {
          en: `Index ${index.period} loaded.`,
          fr: `Indice ${index.period} chargé.`,
          de: `Index ${index.period} geladen.`,
          es: `Índice ${index.period} cargado.`,
        };
      }
      throw new Error(`Unknown widget action: ${actionKey}`);
    },
  },
};

// Freshness nudge: re-pull every widget now rather than waiting for the TTL.
export function refreshWidgets(gladys) {
  for (const key of Object.keys(WIDGETS)) {
    gladys.requestWidgetRefresh(key);
  }
}
