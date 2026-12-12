import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search, Star } from 'lucide-react';
import { CURRENCIES, currencyByCode } from '../../data/currencies.js';

// A searchable currency dropdown with favourite stars. Works with touch and keyboard.
export default function CurrencyPicker({ id, label, value, onChange, favourites, onToggleFavourite }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const wrapRef = useRef(null);
  const searchRef = useRef(null);
  const current = currencyByCode[value];

  useEffect(() => {
    if (!open) return undefined;
    searchRef.current?.focus();
    const onDown = (e) => wrapRef.current && !wrapRef.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const options = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = CURRENCIES.filter((c) => !q || c.code.toLowerCase().includes(q) || c.name.toLowerCase().includes(q));
    // favourites first, then A-Z by code
    return filtered.sort((a, b) => Number(favourites.includes(b.code)) - Number(favourites.includes(a.code)) || a.code.localeCompare(b.code));
  }, [query, favourites]);

  const choose = (code) => {
    onChange(code);
    setOpen(false);
    setQuery('');
  };

  return (
    <div ref={wrapRef} className="relative">
      <span id={`${id}-label`} className="label">{label}</span>
      <button type="button" id={id} className="input flex items-center justify-between text-left" aria-haspopup="listbox" aria-expanded={open} aria-labelledby={`${id}-label ${id}`} onClick={() => setOpen((o) => !o)}>
        <span className="truncate">
          <span className="font-semibold">{current.code}</span> <span className="muted text-sm">{current.name}</span>
        </span>
        <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
      </button>

      {open && (
        <div className="absolute z-20 mt-1 w-full rounded-md border border-slate-300 bg-white shadow-lg dark:border-night-line dark:bg-night-card">
          <div className="relative border-b border-slate-200 p-2 dark:border-night-line">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
            <input ref={searchRef} className="input pl-9" placeholder="Search by code or name" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search currencies" />
          </div>
          <ul role="listbox" aria-label={label} className="max-h-64 overflow-y-auto p-1">
            {options.length === 0 && <li className="p-3 text-sm muted">No currency matches "{query}".</li>}
            {options.map((c) => {
              const fav = favourites.includes(c.code);
              return (
                <li key={c.code} role="option" aria-selected={c.code === value} className="flex items-center">
                  <button type="button" className="flex min-h-[44px] flex-1 items-center gap-3 rounded px-3 text-left text-sm hover:bg-slate-100 dark:hover:bg-night" onClick={() => choose(c.code)}>
                    <span className="w-10 font-semibold">{c.code}</span>
                    <span className="flex-1 truncate">{c.name}</span>
                    <span className="muted">{c.symbol}</span>
                  </button>
                  <button type="button" className="flex h-11 w-11 items-center justify-center rounded hover:bg-slate-100 dark:hover:bg-night" aria-label={fav ? `Remove ${c.code} from favourites` : `Add ${c.code} to favourites`} aria-pressed={fav} onClick={() => onToggleFavourite(c.code)}>
                    <Star className={`h-5 w-5 ${fav ? 'fill-amber-400 text-amber-500' : 'text-slate-400'}`} aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
