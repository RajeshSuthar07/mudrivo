// Remembers which definitions people open, so the dashboard can show frequently viewed topics.
import { readJson, writeJson, removeKey } from '../utils/storage.js';

const KEY = 'mudrivo.assistantViews.v1';

export function trackView(id) {
  const counts = readJson(KEY, {});
  counts[id] = (counts[id] || 0) + 1;
  writeJson(KEY, counts);
}

export function topViewed(limit = 4) {
  const counts = readJson(KEY, {});
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([id]) => id);
}

export const clearAssistantStats = () => removeKey(KEY);
