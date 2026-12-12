import test from 'node:test';
import assert from 'node:assert/strict';
import { rateStatus, rateAgeDays } from './rateFreshness.js';

const now = new Date('2026-12-12T10:00:00Z');

test('fresh live rate', () => {
  assert.equal(rateStatus({ rateDate: '2026-12-11', source: 'live' }, now), 'live');
});

test('cached rate is never labelled live', () => {
  assert.equal(rateStatus({ rateDate: '2026-12-11', source: 'cache' }, now), 'cached');
});

test('old rate is outdated, live or cached', () => {
  assert.equal(rateStatus({ rateDate: '2026-12-01', source: 'live' }, now), 'outdated');
  assert.equal(rateStatus({ rateDate: '2026-12-01', source: 'cache' }, now), 'outdated');
});

test('weekend gap is not outdated', () => {
  assert.equal(rateAgeDays('2026-12-09', now), 3);
  assert.equal(rateStatus({ rateDate: '2026-12-09', source: 'live' }, now), 'live');
});

test('bad date is treated as outdated', () => {
  assert.equal(rateStatus({ rateDate: 'nonsense', source: 'live' }, now), 'outdated');
});
