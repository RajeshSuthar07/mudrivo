import test from 'node:test';
import assert from 'node:assert/strict';
import { rateQuery, historyQuery } from '../middleware/validate.js';

test('accepts supported pair and upper-cases it', () => {
  const r = rateQuery.safeParse({ from: 'usd', to: 'inr' });
  assert.equal(r.success, true);
  assert.deepEqual(r.data, { from: 'USD', to: 'INR' });
});

test('rejects unsupported or malformed currency', () => {
  assert.equal(rateQuery.safeParse({ from: 'XYZ', to: 'INR' }).success, false);
  assert.equal(rateQuery.safeParse({ from: 'US', to: 'INR' }).success, false);
  assert.equal(rateQuery.safeParse({ from: 'USD' }).success, false);
});

test('history only allows 7 or 30 days', () => {
  assert.equal(historyQuery.safeParse({ from: 'USD', to: 'INR', days: '7' }).data.days, 7);
  assert.equal(historyQuery.safeParse({ from: 'USD', to: 'INR', days: '30' }).data.days, 30);
  assert.equal(historyQuery.safeParse({ from: 'USD', to: 'INR', days: '365' }).success, false);
});

test('optional date must be a real, past date', () => {
  assert.equal(rateQuery.safeParse({ from: 'USD', to: 'INR', date: '2026-01-15' }).success, true);
  assert.equal(rateQuery.safeParse({ from: 'USD', to: 'INR', date: '2999-01-01' }).success, false);
  assert.equal(rateQuery.safeParse({ from: 'USD', to: 'INR', date: '2026-13-45' }).success, false);
  assert.equal(rateQuery.safeParse({ from: 'USD', to: 'INR', date: 'yesterday' }).success, false);
});
