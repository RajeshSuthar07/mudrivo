// Saves GST calculations in localStorage. Amounts are stored as integer paise
// and rates as basis points, so nothing is lost to floating point.
import { z } from 'zod';
import { readJson, writeJson, removeKey } from '../utils/storage.js';

const KEY = 'mudrivo.history.v1';
const MAX_ENTRIES = 200;

const entrySchema = z.object({
  id: z.string(),
  type: z.literal('GST'),
  mode: z.enum(['add', 'remove']),
  supply: z.enum(['intra', 'inter']),
  rateBp: z.number(),
  amountPaise: z.number(), // what the user typed: base (add) or inclusive (remove)
  basePaise: z.number(),
  gstPaise: z.number(),
  cgstPaise: z.number(),
  sgstPaise: z.number(),
  igstPaise: z.number(),
  totalPaise: z.number(),
  createdAt: z.string(),
});

// Keeps only entries that still match the schema, so a bad saved item never breaks the page.
function load() {
  const raw = readJson(KEY, []);
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((item) => {
    const parsed = entrySchema.safeParse(item);
    return parsed.success ? [parsed.data] : [];
  });
}

const listeners = new Set();
const notify = () => listeners.forEach((fn) => fn());

export const subscribe = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

export const listHistory = () => load().sort((a, b) => b.createdAt.localeCompare(a.createdAt));

export function addHistory(result) {
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    type: 'GST',
    mode: result.mode,
    supply: result.supply,
    rateBp: Number(result.rateBp),
    amountPaise: Number(result.mode === 'add' ? result.base : result.total),
    basePaise: Number(result.base),
    gstPaise: Number(result.gst),
    cgstPaise: Number(result.cgst),
    sgstPaise: Number(result.sgst),
    igstPaise: Number(result.igst),
    totalPaise: Number(result.total),
    createdAt: new Date().toISOString(),
  };
  const next = [entry, ...load()].slice(0, MAX_ENTRIES);
  const ok = writeJson(KEY, next);
  notify();
  return ok ? entry : null;
}

export function deleteHistory(id) {
  writeJson(KEY, load().filter((e) => e.id !== id));
  notify();
}

export function clearHistory() {
  removeKey(KEY);
  notify();
}
