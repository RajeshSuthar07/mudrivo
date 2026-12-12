// Decides how to label an exchange rate so an old rate never looks fresh.
//   source: 'live'  -> we just fetched it from the server
//   source: 'cache' -> we are showing a saved copy (offline or provider error)
// A rate whose own date is more than OUTDATED_AFTER_DAYS old is "outdated" either way
// (weekends and holidays mean a 3-4 day gap can be normal, so we allow up to 5).
export const OUTDATED_AFTER_DAYS = 5;

const DAY = 24 * 60 * 60 * 1000;

export function rateAgeDays(rateDate, now = new Date()) {
  const t = new Date(`${rateDate}T00:00:00Z`).getTime();
  if (Number.isNaN(t)) return Infinity;
  return Math.floor((now.getTime() - t) / DAY);
}

export function rateStatus({ rateDate, source }, now = new Date()) {
  const age = rateAgeDays(rateDate, now);
  if (age > OUTDATED_AFTER_DAYS) return 'outdated';
  return source === 'cache' ? 'cached' : 'live';
}

export const STATUS_TEXT = {
  live: 'Latest available',
  cached: 'Saved copy (not refreshed)',
  outdated: 'Outdated',
};
