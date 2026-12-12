import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateGst, parseAmountToPaise, parseRateToBp } from './gstCalculator.js';

const calc = (mode, amount, rate, supply = 'intra') =>
  calculateGst({ mode, amountPaise: parseAmountToPaise(amount).value, rateBp: parseRateToBp(rate).value, supply });

test('add 18% GST to 1000', () => {
  const r = calc('add', '1000', '18');
  assert.equal(r.gst, 18000n);
  assert.equal(r.total, 118000n);
});

test('add 5%, 12% and 28% GST', () => {
  assert.equal(calc('add', '1000', '5').gst, 5000n);
  assert.equal(calc('add', '1000', '12').gst, 12000n);
  assert.equal(calc('add', '1000', '28').total, 128000n);
});

test('remove 18% GST from 1180 gives base 1000 and GST 180', () => {
  const r = calc('remove', '1180', '18');
  assert.equal(r.base, 100000n);
  assert.equal(r.gst, 18000n);
});

test('remove GST is NOT a simple subtraction of 18%', () => {
  const r = calc('remove', '1180', '18');
  const wrong = 118000n - (118000n * 18n) / 100n; // 967.60
  assert.notEqual(r.base, wrong);
});

test('intra-state splits into CGST and SGST', () => {
  const r = calc('add', '1000', '18', 'intra');
  assert.equal(r.cgst, 9000n);
  assert.equal(r.sgst, 9000n);
  assert.equal(r.igst, 0n);
});

test('inter-state uses IGST only', () => {
  const r = calc('add', '1000', '18', 'inter');
  assert.equal(r.igst, 18000n);
  assert.equal(r.cgst, 0n);
  assert.equal(r.sgst, 0n);
});

test('odd paise: CGST + SGST always equals total GST', () => {
  const r = calc('add', '0.05', '5', 'intra'); // 0.0025 rupees -> rounds to 0 paise
  assert.equal(r.cgst + r.sgst, r.gst);
  const r2 = calc('add', '10.30', '18', 'intra'); // 185.4 paise -> 185
  assert.equal(r2.gst, 185n);
  assert.equal(r2.cgst + r2.sgst, 185n);
});

test('custom rate with decimals (2.5%)', () => {
  const r = calc('add', '1000', '2.5');
  assert.equal(r.gst, 2500n);
});

test('decimal amounts', () => {
  const r = calc('add', '1234.56', '18');
  assert.equal(r.gst, 22222n); // 1234.56 x 0.18 = 222.2208
  assert.equal(r.total, 145678n);
});

test('zero amount and zero rate', () => {
  assert.equal(calc('add', '0', '18').total, 0n);
  assert.equal(calc('add', '1000', '0').total, 100000n);
  assert.equal(calc('remove', '1000', '0').base, 100000n);
});

test('remove then add round-trips for exact cases', () => {
  const removed = calc('remove', '1180', '18');
  const added = calculateGst({ mode: 'add', amountPaise: removed.base, rateBp: 1800n, supply: 'inter' });
  assert.equal(added.total, 118000n);
});

test('input validation', () => {
  assert.ok(parseAmountToPaise('').error);
  assert.ok(parseAmountToPaise('-5').error);
  assert.ok(parseAmountToPaise('abc').error);
  assert.ok(parseAmountToPaise('1.234').error);
  assert.ok(parseAmountToPaise('1e5').error);
  assert.ok(parseAmountToPaise('99999999999999').error);
  assert.equal(parseAmountToPaise('1,250.5').value, 125050n);
  assert.ok(parseRateToBp('101').error);
  assert.ok(parseRateToBp('-1').error);
  assert.ok(parseRateToBp('1.234').error);
  assert.equal(parseRateToBp('100').value, 10000n);
});
