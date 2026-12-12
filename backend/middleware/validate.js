import { z } from 'zod';
import { SUPPORTED_CURRENCIES } from '../config/currencies.js';

const code = z
  .string()
  .trim()
  .regex(/^[A-Za-z]{3}$/, 'Currency must be a 3-letter code')
  .transform((v) => v.toUpperCase())
  .refine((v) => SUPPORTED_CURRENCIES.includes(v), 'Unsupported currency');

// Optional YYYY-MM-DD date for historical lookups (not in the future, not before 1999).
const day = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must look like 2026-01-31')
  .refine((v) => !Number.isNaN(Date.parse(`${v}T00:00:00Z`)), 'Invalid date')
  .refine((v) => v >= '1999-01-04', 'Historical data starts in 1999')
  .refine((v) => v <= new Date().toISOString().slice(0, 10), 'Date cannot be in the future');

export const rateQuery = z.object({ from: code, to: code, date: day.optional() });
export const historyQuery = z.object({
  from: code,
  to: code,
  days: z.enum(['7', '30']).transform(Number),
});

// Express middleware factory: validates req.query and stores the clean result in req.valid
export const validateQuery = (schema) => (req, res, next) => {
  const parsed = schema.safeParse(req.query);
  if (!parsed.success) {
    const message = parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
    return res.status(400).json({ error: message });
  }
  req.valid = parsed.data;
  next();
};
