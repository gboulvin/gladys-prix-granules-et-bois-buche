// Integration configuration: defaults and normalization. The defaults MUST stay
// consistent with the `default` values of the manifest `config_schema`.

export const DEFAULT_CONFIG = {
  // Seconds between two reads of the Propellet page. The index changes once a
  // quarter: a few reads a day are plenty. Gladys polls at most once a minute,
  // slower intervals are applied by skipping polls (see createPoller).
  poll_frequency: 21600,
};

/**
 * Merge the user config with the defaults.
 * @param {Record<string, unknown>} raw config returned by the SDK
 */
export function normalizeConfig(raw = {}) {
  const frequency = Number(raw.poll_frequency ?? DEFAULT_CONFIG.poll_frequency);
  return {
    ...DEFAULT_CONFIG,
    ...raw,
    poll_frequency: Number.isFinite(frequency) ? frequency : DEFAULT_CONFIG.poll_frequency,
  };
}
