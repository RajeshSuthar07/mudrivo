import { useEffect, useState } from 'react';
import { listHistory, subscribe } from '../services/historyService.js';

// Re-renders whenever history changes (also from another tab).
export function useCalcHistory() {
  const [items, setItems] = useState(() => listHistory());
  useEffect(() => {
    const refresh = () => setItems(listHistory());
    const unsubscribe = subscribe(refresh);
    window.addEventListener('storage', refresh);
    return () => {
      unsubscribe();
      window.removeEventListener('storage', refresh);
    };
  }, []);
  return items;
}
