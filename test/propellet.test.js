import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fetchIndex, parseIndex } from '../src/propellet.js';
import { html, fakeFetch } from './helpers.js';

test('parseIndex reads the period and every price', () => {
  assert.deepEqual(parseIndex(html), {
    period: '2026-T3',
    bulkPerTonne: 397,
    bagPrice: 6.09,
    bagPerTonne: 406,
    palletPrice: 396,
    kwhBag: 0.0883,
    kwhBulk: 0.0863,
  });
});

test('parseIndex keeps null for a missing secondary figure', () => {
  const index = parseIndex('<p>troisième trimestre 2026</p><p>Sac de 15 kg : environ 6,09 €.</p>');
  assert.equal(index.bagPrice, 6.09);
  assert.equal(index.bulkPerTonne, null);
  assert.equal(index.kwhBag, null);
});

test('parseIndex refuses an unrecognised page', () => {
  assert.throws(() => parseIndex('<p>Hello</p>'), /layout not recognised/);
});

test('fetchIndex parses the page and fails on an HTTP error', async () => {
  assert.equal((await fetchIndex(fakeFetch())).period, '2026-T3');
  await assert.rejects(() => fetchIndex(fakeFetch('', false, 503)), /HTTP 503/);
});
