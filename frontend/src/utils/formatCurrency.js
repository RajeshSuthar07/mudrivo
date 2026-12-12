// Indian number grouping (12,34,567.89) for rupees, plain grouping for other currencies.
const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const formatPaise = (paise) => inr.format(Number(paise) / 100);

export const formatRupees = (rupees) => inr.format(rupees);

export function formatMoney(amount, currency, maxDigits = 2) {
  try {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency,
      minimumFractionDigits: currency === 'JPY' ? 0 : 2,
      maximumFractionDigits: Math.max(maxDigits, currency === 'JPY' ? 0 : 2),
    }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currency}`;
  }
}

// 250n -> "2.5%", 1800n -> "18%"
export function formatBp(bp) {
  const n = Number(bp) / 100;
  return `${Number.isInteger(n) ? n : n.toString()}%`;
}

// Rates like 0.0117 need more digits than 85.23.
export function formatRate(rate) {
  if (rate >= 100) return rate.toFixed(2);
  if (rate >= 1) return rate.toFixed(4);
  return rate.toPrecision(4);
}

export function formatDateTime(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export function formatDay(isoDay) {
  const d = new Date(`${isoDay}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return isoDay;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}
