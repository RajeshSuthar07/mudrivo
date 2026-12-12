// GST math. Pure functions, no React, so they are easy to test.
//
// Money is stored as integer PAISE (1 rupee = 100 paise) using BigInt, and the
// GST rate is stored as integer BASIS POINTS (1% = 100 bp, so 2.5% = 250 bp).
// That means there are no floating-point errors, and we only round once, at the
// very end of each calculation (half-up to the nearest paisa).

const MAX_RUPEES = 999_999_999_99n; // about 1,000 crore rupees
export const MAX_PAISE = MAX_RUPEES * 100n;

// Divide a/b, rounding half up. Only for non-negative a and positive b.
const divRound = (a, b) => (a * 2n + b) / (b * 2n);

// "1180", "1,180.50", "₹ 99.9" -> paise (BigInt). Returns { value } or { error }.
export function parseAmountToPaise(input) {
  const text = String(input ?? '').replace(/[₹,\s]/g, '');
  if (text === '') return { error: 'Enter an amount.' };
  if (text.startsWith('-')) return { error: 'Amount cannot be negative.' };
  if (!/^\d*\.?\d*$/.test(text) || text === '.') return { error: 'Enter numbers only, for example 1250.50.' };
  const [whole = '0', frac = ''] = text.split('.');
  if (frac.length > 2) return { error: 'Use at most 2 decimal places (paise).' };
  const paise = BigInt(whole || '0') * 100n + BigInt(frac.padEnd(2, '0') || '0');
  if (paise > MAX_PAISE) return { error: 'This amount is too large. Enter a smaller value.' };
  return { value: paise };
}

// "18", "2.5" -> basis points (BigInt). Allows 0 to 100 with up to 2 decimals.
export function parseRateToBp(input) {
  const text = String(input ?? '').replace(/[%\s]/g, '');
  if (text === '') return { error: 'Enter a GST rate.' };
  if (text.startsWith('-')) return { error: 'GST rate cannot be negative.' };
  if (!/^\d*\.?\d*$/.test(text) || text === '.') return { error: 'Enter a number like 18 or 2.5.' };
  const [whole = '0', frac = ''] = text.split('.');
  if (frac.length > 2) return { error: 'Use at most 2 decimal places.' };
  const bp = BigInt(whole || '0') * 100n + BigInt(frac.padEnd(2, '0') || '0');
  if (bp > 10000n) return { error: 'GST rate cannot be more than 100%.' };
  return { value: bp };
}

// mode: 'add' | 'remove'   supply: 'intra' | 'inter'
// amountPaise: base price (add) or GST-inclusive amount (remove)
export function calculateGst({ mode, amountPaise, rateBp, supply }) {
  let base;
  let gst;
  let total;

  if (mode === 'add') {
    base = amountPaise;
    gst = divRound(base * rateBp, 10000n); // base x rate / 100
    total = base + gst;
  } else {
    total = amountPaise;
    // base = inclusive / (1 + rate/100) = inclusive x 10000 / (10000 + rateBp)
    base = divRound(total * 10000n, 10000n + rateBp);
    gst = total - base; // so base + gst always equals the inclusive amount exactly
  }

  let cgst = 0n;
  let sgst = 0n;
  let igst = 0n;
  if (supply === 'intra') {
    cgst = gst / 2n; // if GST is an odd number of paise, SGST gets the extra paisa
    sgst = gst - cgst;
  } else {
    igst = gst;
  }

  return { mode, supply, rateBp, base, gst, cgst, sgst, igst, total };
}

// Paise (BigInt) -> number of rupees for display only. Safe because values are capped.
export const paiseToRupees = (paise) => Number(paise) / 100;
