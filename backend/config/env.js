// Reads configuration from environment variables with safe defaults.
// No secret is needed for Frankfurter. If you switch to a keyed provider later,
// read the key here and NEVER send it to the frontend.
const num = (value, fallback) => {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : fallback;
};

export const env = {
  port: num(process.env.PORT, 4000),
  rateApiBaseUrl: (process.env.RATE_API_BASE_URL || 'https://api.frankfurter.dev').replace(/\/$/, ''),
  cacheSeconds: num(process.env.RATE_CACHE_SECONDS, 600),
  rateLimitPerMinute: num(process.env.RATE_LIMIT_PER_MINUTE, 60),
};
