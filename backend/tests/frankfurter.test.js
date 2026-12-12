import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeHistory } from '../services/frankfurterService.js';

test('normalizes the row-per-date array shape', () => {
  const out = normalizeHistory(
    [
      { date: '2026-12-02', base: 'USD', quote: 'INR', rate: 85.2 },
      { date: '2026-12-01', base: 'USD', quote: 'INR', rate: 85.1 },
    ],
    'INR'
  );
  assert.deepEqual(out, [
    { date: '2026-12-01', rate: 85.1 },
    { date: '2026-12-02', rate: 85.2 },
  ]);
});

test('normalizes the older date-keyed object shape', () => {
  const out = normalizeHistory({ rates: { '2026-12-01': { INR: 85.1 } } }, 'INR');
  assert.deepEqual(out, [{ date: '2026-12-01', rate: 85.1 }]);
});

test('ignores junk and returns an empty list', () => {
  assert.deepEqual(normalizeHistory({ nope: true }, 'INR'), []);
  assert.deepEqual(normalizeHistory([{ date: 'x', rate: 'abc' }], 'INR'), []);
});
