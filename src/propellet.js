// -----------------------------------------------------------------------------
// Propellet price index (cloud).
//
// Propellet publishes its quarterly wood pellet price index (built with the
// CEEB, fed into the INSEE energy price indices) on a public web page: there
// is no API, so the page text is parsed. Every figure is searched with a
// tolerant pattern; a figure that cannot be found is `null`, and a page with
// no usable price at all is an error, so a layout change is visible instead of
// publishing wrong numbers.
// -----------------------------------------------------------------------------

export const SOURCE_URL = 'https://www.propellet.fr/le-granule-de-bois/le-prix-du-granule/';

const ORDINALS = {
  premier: 1,
  deuxième: 2,
  deuxieme: 2,
  troisième: 3,
  troisieme: 3,
  quatrième: 4,
  quatrieme: 4,
};

// "6,09" or "1 234,5" -> number
function toNumber(text) {
  const value = Number(text.replace(/\s/g, '').replace(',', '.'));
  return Number.isFinite(value) ? value : null;
}

const NUM = '(\\d[\\d\\s\\u00a0\\u202f]*(?:[.,]\\d+)?)';

function find(text, pattern) {
  const match = text.match(pattern);
  return match ? toNumber(match[1]) : null;
}

/** Strip the markup of the page into plain text. */
export function htmlToText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;|&#160;|&#8239;/g, ' ')
    .replace(/&euro;/g, '€')
    .replace(/&amp;/g, '&')
    .replace(/&#8217;|&rsquo;/g, '’')
    .replace(/\s+/g, ' ');
}

/** Quarter label such as "2026-T3", from "troisième trimestre 2026" or "T3 2026". */
function findQuarter(text) {
  const long = text.match(/(premier|deuxi[èe]me|troisi[èe]me|quatri[èe]me)\s+trimestre\s+(\d{4})/i);
  if (long) {
    return { quarter: ORDINALS[long[1].toLowerCase()], year: Number(long[2]) };
  }
  const short = text.match(/\bT([1-4])\s*(\d{4})\b/);
  if (short) {
    return { quarter: Number(short[1]), year: Number(short[2]) };
  }
  return null;
}

/**
 * Parse the price index page.
 * @param {string} html page HTML
 * @returns {{ period: string, bulkPerTonne: number|null, bagPrice: number|null,
 *   bagPerTonne: number|null, palletPrice: number|null, kwhBag: number|null,
 *   kwhBulk: number|null }} prices in euros TTC; `kwh*` in euros per kWh
 */
export function parseIndex(html) {
  const text = htmlToText(html);
  const when = findQuarter(text);
  const bulkPerTonne = find(text, new RegExp(`Vrac[^.€\\d]{0,40}?${NUM}\\s*€`, 'i'));
  const bagPrice = find(text, new RegExp(`Sac de 15\\s*kg\\s*:?[^.€\\d]{0,30}?${NUM}\\s*€`, 'i'));
  const bagPerTonne = find(text, new RegExp(`${NUM}\\s*€\\s*la tonne\\)`, 'i'));
  const palletPrice = find(
    text,
    new RegExp(`Palette de \\d+ sacs\\s*:?[^.€\\d]{0,30}?${NUM}\\s*€`, 'i'),
  );
  const kwhMatch = text.match(
    new RegExp(`${NUM}\\s*centimes d[’']euro par kWh en sac,\\s*${NUM}\\s*en vrac`, 'i'),
  );
  const kwhBag = kwhMatch ? toNumber(kwhMatch[1]) : null;
  const kwhBulk = kwhMatch ? toNumber(kwhMatch[2]) : null;

  if (!when || (bulkPerTonne === null && bagPrice === null)) {
    throw new Error('Propellet page layout not recognised (no quarter or no price found)');
  }
  return {
    period: `${when.year}-T${when.quarter}`,
    bulkPerTonne,
    bagPrice,
    bagPerTonne,
    palletPrice,
    // Centimes per kWh -> euros per kWh (8.83 -> 0.0883).
    kwhBag: kwhBag === null ? null : Math.round(kwhBag * 100) / 10000,
    kwhBulk: kwhBulk === null ? null : Math.round(kwhBulk * 100) / 10000,
  };
}

/** Download and parse the current index. */
export async function fetchIndex(fetchImpl = globalThis.fetch) {
  const response = await fetchImpl(SOURCE_URL, {
    headers: { 'User-Agent': 'gladys-integration-pellet-price', Accept: 'text/html' },
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) {
    throw new Error(`Propellet HTTP ${response.status}`);
  }
  return parseIndex(await response.text());
}
