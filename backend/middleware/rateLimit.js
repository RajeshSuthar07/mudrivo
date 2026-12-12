import { env } from '../config/env.js';

// Very small fixed-window limiter: N requests per IP per minute.
const hits = new Map();

export function rateLimit(req, res, next) {
  const ip = req.ip || 'unknown';
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now > entry.resetAt) {
    if (hits.size > 5000) hits.clear();
    hits.set(ip, { count: 1, resetAt: now + 60_000 });
    return next();
  }
  entry.count += 1;
  if (entry.count > env.rateLimitPerMinute) {
    res.set('Retry-After', String(Math.ceil((entry.resetAt - now) / 1000)));
    return res.status(429).json({ error: 'Too many requests. Please wait a minute and try again.' });
  }
  next();
}
