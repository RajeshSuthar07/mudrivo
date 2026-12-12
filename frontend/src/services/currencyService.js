// Talks to our own backend (/api/currency/...), never directly to the rate provider.
// The last good answer is saved in localStorage so the app still shows something offline,
// but it is always flagged source: 'cache' so it is never passed off as a fresh rate.
import { readJson, writeJson, removeKeysWithPrefix } from '../utils/storage.js';

const PREFIX = 'mudrivo.rates.';

async function request(path) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(path, { signal: controller.signal });
    let body = null;
    try {
      body = await res.json();
    } catch {
      throw new Error('The rate service is not reachable right now.');
    }
    if (!res.ok) throw new Error(body?.error || 'The rate service returned an error.');
    return body;
  } catch (err) {
    if (err.name === 'AbortError') throw new Error('The rate service took too long to respond.');
    if (err instanceof TypeError) throw new Error('You appear to be offline.');
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

// Returns { data, error }.
//   data  = the latest rate object plus source: 'live' | 'cache' (or null if nothing is available)
//   error = message to show if the live request failed (data may still hold a saved copy)
async function withCache(cacheKey, path) {
  try {
    const live = await request(path);
    const data = { ...live, source: 'live' };
    writeJson(cacheKey, live);
    return { data, error: null };
  } catch (err) {
    const saved = readJson(cacheKey, null);
    if (saved) return { data: { ...saved, source: 'cache' }, error: err.message };
    return { data: null, error: err.message };
  }
}

export const getRate = (from, to) =>
  withCache(`${PREFIX}rate.${from}.${to}`, `/api/currency/rate?from=${from}&to=${to}`);

export const getHistory = (from, to, days) =>
  withCache(`${PREFIX}hist.${from}.${to}.${days}`, `/api/currency/history?from=${from}&to=${to}&days=${days}`);

export const clearRateCache = () => removeKeysWithPrefix(PREFIX);

// One-off lookup for a past date. Not cached offline: it only makes sense with a live answer.
export async function getRateOnDate(from, to, date) {
  try {
    const data = await request(`/api/currency/rate?from=${from}&to=${to}&date=${date}`);
    return { data, error: null };
  } catch (err) {
    return { data: null, error: err.message };
  }
}
