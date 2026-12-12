import { useCallback, useEffect, useRef, useState } from 'react';
import { getRate, getHistory } from '../services/currencyService.js';

// Generic loader: runs `loader` on mount/when deps change, ignores out-of-date responses.
function useLoader(loader, deps, enabled = true) {
  const [state, setState] = useState({ data: null, error: null, loading: enabled });
  const requestId = useRef(0);

  const load = useCallback(async () => {
    const id = ++requestId.current;
    setState((s) => ({ ...s, loading: true }));
    const result = await loader();
    if (id === requestId.current) setState({ ...result, loading: false });
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (enabled) load();
  }, [load, enabled]);

  return { ...state, refresh: load };
}

export const useRate = (from, to) => useLoader(() => getRate(from, to), [from, to], Boolean(from && to));
export const useRateHistory = (from, to, days) =>
  useLoader(() => getHistory(from, to, days), [from, to, days], Boolean(from && to && from !== to));
