import { env } from '../config/env.js';
import { TtlCache } from './cache.js';

const PROVIDER = {
  name: 'Frankfurter',
  url: 'https://frankfurter.dev',
  rateType:
    'Reference rate (mid-market), published by central banks and other official sources. Indicative only.',
};

const cache = new TtlCache(env.cacheSeconds);

export class UpstreamError extends Error {
  constructor(message, status = 502) {
    super(message);
    this.status = status;
  }
}

async function getJson(path) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(`${env.rateApiBaseUrl}${path}`, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (res.status === 404 || res.status === 422) {
      throw new UpstreamError('This currency pair is not available from the rate provider.', 404);
    }
    if (res.status === 429) {
      throw new UpstreamError('The rate provider is busy. Please try again in a minute.', 503);
    }
    if (!res.ok) {
      throw new UpstreamError('The rate provider returned an error.', 502);
    }
    return await res.json();
  } catch (err) {
    if (err instanceof UpstreamError) throw err;
    if (err.name === 'AbortError') throw new UpstreamError('The rate provider took too long to respond.', 504);
    throw new UpstreamError('Could not reach the rate provider.', 502);
  } finally {
    clearTimeout(timer);
  }
}

// Turns whatever shape the provider returns into [{ date, rate }] sorted by date.
// Frankfurter v2 returns one row per pair and date: { date, base, quote, rate }.
// We also accept the older { rates: { '2026-01-02': { USD: 1.1 } } } shape.
export function normalizeHistory(json, quote) {
  const byDate = new Map();
  if (Array.isArray(json)) {
    for (const row of json) {
      if (row && row.date && Number.isFinite(Number(row.rate))) {
        byDate.set(row.date, Number(row.rate));
      }
    }
  } else if (json && typeof json.rates === 'object' && json.rates) {
    for (const [date, values] of Object.entries(json.rates)) {
      const value = values && values[quote];
      if (Number.isFinite(Number(value))) byDate.set(date, Number(value));
    }
  }
  return [...byDate.entries()]
    .map(([date, rate]) => ({ date, rate }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export async function getRate(from, to, date) {
  if (from === to && !date) {
    return {
      from, to, rate: 1,
      date: new Date().toISOString().slice(0, 10),
      provider: PROVIDER,
      fetchedAt: new Date().toISOString(),
    };
  }
  const key = `rate:${from}:${to}:${date || 'latest'}`;
  const cached = cache.get(key);
  if (cached) return cached;

  const json = await getJson(`/v2/rate/${from}/${to}${date ? `?date=${date}` : ''}`);
  const rate = Number(json.rate);
  if (!Number.isFinite(rate) || rate <= 0 || !json.date) {
    throw new UpstreamError('The rate provider sent an unexpected response.', 502);
  }
  const result = {
    from, to, rate,
    date: json.date, // the date the provider says this rate belongs to
    provider: PROVIDER,
    fetchedAt: new Date().toISOString(),
  };
  cache.set(key, result);
  return result;
}

const isoDay = (d) => d.toISOString().slice(0, 10);

export async function getHistory(from, to, days) {
  const key = `hist:${from}:${to}:${days}:${isoDay(new Date())}`;
  const cached = cache.get(key);
  if (cached) return cached;

  const end = new Date();
  const start = new Date(end.getTime() - days * 24 * 60 * 60 * 1000);
  const query = `?base=${from}&quotes=${to}&from=${isoDay(start)}&to=${isoDay(end)}`;
  const json = await getJson(`/v2/rates${query}`);
  const points = normalizeHistory(json, to);
  if (points.length === 0) {
    throw new UpstreamError('No historical data is available for this pair.', 404);
  }
  const result = {
    from, to, days,
    startDate: points[0].date,
    endDate: points[points.length - 1].date,
    points,
    provider: PROVIDER,
    fetchedAt: new Date().toISOString(),
  };
  cache.set(key, result);
  return result;
}
