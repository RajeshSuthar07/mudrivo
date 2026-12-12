import { useMemo, useState } from 'react';
import { ArrowUpDown } from 'lucide-react';
import { CURRENCIES, currencyByCode } from '../../data/currencies.js';
import { useSettings } from '../../context/SettingsContext.jsx';
import { useRate } from '../../hooks/useRate.js';
import { formatMoney, formatRate } from '../../utils/formatCurrency.js';
import CurrencyPicker from './CurrencyPicker.jsx';
import RateInfo from './RateInfo.jsx';
import { Spinner } from '../ui.jsx';

const MAX_AMOUNT = 1e12;

function parseAmount(text) {
  const t = text.replace(/,/g, '').trim();
  if (t === '') return { error: 'Enter an amount.' };
  if (!/^\d*\.?\d+$|^\d+\.$/.test(t)) return { error: 'Enter a positive number, for example 100 or 2500.50.' };
  const n = Number(t);
  if (n > MAX_AMOUNT) return { error: 'This amount is too large.' };
  return { value: n };
}

export default function CurrencyConverter({ onPairChange }) {
  const { settings, toggleFavourite } = useSettings();
  const [amount, setAmount] = useState('100');
  const [from, setFrom] = useState(settings.defaultCurrency === 'USD' ? 'INR' : 'USD');
  const [to, setTo] = useState(settings.defaultCurrency);
  const { data, error, loading, refresh } = useRate(from, to);

  const parsed = useMemo(() => parseAmount(amount), [amount]);
  const converted = data && !parsed.error ? parsed.value * data.rate : null;

  const setPair = (f, t) => {
    setFrom(f);
    setTo(t);
    onPairChange?.(f, t);
  };
  const swap = () => setPair(to, from);

  return (
    <section className="card space-y-4" aria-labelledby="converter-title">
      <h2 id="converter-title">Currency converter</h2>

      <div>
        <label htmlFor="cc-amount" className="label">Amount</label>
        <input id="cc-amount" className={`input ${parsed.error ? 'input-error' : ''}`} inputMode="decimal" autoComplete="off" value={amount} onChange={(e) => setAmount(e.target.value)} aria-invalid={Boolean(parsed.error)} aria-describedby="cc-amount-msg" />
        {parsed.error && <p id="cc-amount-msg" className="error-text">{parsed.error}</p>}
      </div>

      <div className="grid items-end gap-3 sm:grid-cols-[1fr_auto_1fr]">
        <CurrencyPicker id="cc-from" label="From" value={from} onChange={(c) => setPair(c, to)} favourites={settings.favourites} onToggleFavourite={toggleFavourite} />
        <button type="button" className="btn-secondary justify-self-center" onClick={swap} aria-label="Swap currencies">
          <ArrowUpDown className="h-4 w-4 sm:rotate-90" aria-hidden="true" /> <span className="sm:sr-only">Swap</span>
        </button>
        <CurrencyPicker id="cc-to" label="To" value={to} onChange={(c) => setPair(from, c)} favourites={settings.favourites} onToggleFavourite={toggleFavourite} />
      </div>

      {settings.favourites.length > 0 && (
        <div>
          <p className="mb-1 text-sm muted">Favourites: tap to convert from</p>
          <div className="flex flex-wrap gap-2">
            {settings.favourites.map((code) => (
              <button key={code} type="button" className="chip" aria-pressed={from === code} onClick={() => setPair(code, to === code ? from : to)}>
                {code}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-md bg-navy-soft p-4 dark:bg-night" aria-live="polite">
        {converted !== null ? (
          <>
            <p className="text-sm muted">{formatMoney(parsed.value, from)} =</p>
            <p className="text-2xl font-semibold tabular-nums text-navy dark:text-mint">{formatMoney(converted, to)}</p>
            <p className="mt-1 text-sm muted tabular-nums">1 {from} = {formatRate(data.rate)} {to} · 1 {to} = {formatRate(1 / data.rate)} {from}</p>
          </>
        ) : loading ? (
          <Spinner label="Fetching the latest rate" />
        ) : (
          <p className="text-sm muted">{parsed.error ? 'Fix the amount to see the converted value.' : 'No rate available yet.'}</p>
        )}
      </div>

      <RateInfo data={data} error={error} loading={loading} onRefresh={refresh} />
    </section>
  );
}
