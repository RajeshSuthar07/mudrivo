import test from 'node:test';
import assert from 'node:assert/strict';
import { searchDefinitions } from './assistantSearch.js';
import { gstDefinitions } from '../data/gstDefinitions.js';
import { financeDefinitions } from '../data/financeDefinitions.js';

const top = (q) => searchDefinitions(q)[0]?.id;

test('dataset sizes match the brief (22 GST + 18 finance)', () => {
  assert.equal(gstDefinitions.length, 22);
  assert.equal(financeDefinitions.length, 18);
});

test('every entry is complete and related ids exist', () => {
  const all = [...gstDefinitions, ...financeDefinitions];
  const ids = new Set(all.map((d) => d.id));
  assert.equal(ids.size, all.length, 'ids are unique');
  for (const d of all) {
    for (const key of ['term', 'simple', 'detail', 'example', 'hindi']) {
      assert.ok(d[key] && d[key].length > (key === 'term' ? 1 : 10), `${d.id} has ${key}`);
    }
    for (const r of d.related) assert.ok(ids.has(r), `${d.id} -> ${r} exists`);
  }
});

test('basic searches', () => {
  assert.equal(top('What is GST?'), 'gst');
  assert.equal(top('What is IGST?'), 'igst');
  assert.equal(top('What is CGST?'), 'cgst');
  assert.equal(top('What is HSN?'), 'hsn');
  assert.equal(top('what is compound interest'), 'compound-interest');
  assert.equal(top('What is an exchange rate?'), 'exchange-rate');
  assert.equal(top('itc'), 'itc');
  assert.equal(top('RCM'), 'reverse-charge');
});

test('difference between CGST and SGST returns both first', () => {
  const ids = searchDefinitions('What is the difference between CGST and SGST?').slice(0, 2).map((d) => d.id).sort();
  assert.deepEqual(ids, ['cgst', 'sgst']);
});

test('multi-word GST terms beat plain GST', () => {
  assert.equal(top('GST registration'), 'gst-registration');
  assert.equal(top('gst invoice'), 'gst-invoice');
});

test('unknown queries return nothing', () => {
  assert.deepEqual(searchDefinitions('banana smoothie recipe'), []);
  assert.deepEqual(searchDefinitions('???'), []);
});
