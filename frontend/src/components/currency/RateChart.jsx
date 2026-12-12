import { useState } from 'react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useRateHistory } from '../../hooks/useRate.js';
import { getRateOnDate } from '../../services/currencyService.js';
import { formatDay, formatDateTime, formatRate } from '../../utils/formatCurrency.js';
import { Notice, Spinner } from '../ui.jsx';

const shortDay = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'UTC' });

export default function RateChart({ from, to }) {
  const [days, setDays] = useState(7);
  const { data, error, loading, refresh } = useRateHistory(from, to, days);

  const [date, setDate] = useState('');
  const [lookup, setLookup] = useState(null); // { data, error }
  const [lookingUp, setLookingUp] = useState(false);
  const today = new Date().toISOString().slice(0, 10);

  const onLookup = async (e) => {
    e.preventDefault();
    if (!date) return;
    setLookingUp(true);
    setLookup(await getRateOnDate(from, to, date));
    setLookingUp(false);
  };

  const first = data?.points[0]?.rate;
  const last = data?.points[data.points.length - 1]?.rate;
  const change = first && last ? ((last - first) / first) * 100 : null;
  const dark = document.documentElement.classList.contains('dark');

  return (
    <section className="card space-y-4" aria-labelledby="history-title">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="history-title">Past rates: {from} to {to}</h2>
        <div className="flex gap-2" role="group" aria-label="Chart range">
          {[7, 30].map((d) => (
            <button key={d} type="button" className="chip" aria-pressed={days === d} onClick={() => setDays(d)}>{d} days</button>
          ))}
        </div>
      </div>

      {from === to ? (
        <Notice>Choose two different currencies to see a trend.</Notice>
      ) : (
        <>
          {error && !data && <Notice tone="error" action={<button type="button" className="btn-secondary" onClick={refresh}>Retry</button>}>{error}</Notice>}
          {error && data && <Notice tone="warn">Could not refresh history ({error}). Showing a copy saved on {formatDateTime(data.fetchedAt)}.</Notice>}
          {loading && !data && <Spinner label="Loading history" />}

          {data && (
            <>
              <p className="text-sm muted">
                Historical data from {formatDay(data.startDate)} to {formatDay(data.endDate)}
                {change !== null && <> · change <strong className={change >= 0 ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}>{change >= 0 ? '+' : ''}{change.toFixed(2)}%</strong></>}
              </p>
              <div className="h-60 w-full" role="img" aria-label={`Line chart of ${from} to ${to} over the last ${days} days`}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.points} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={dark ? '#25364F' : '#E2E8F0'} />
                    <XAxis dataKey="date" tickFormatter={shortDay} tick={{ fontSize: 12, fill: dark ? '#94A3B8' : '#475569' }} minTickGap={24} />
                    <YAxis domain={['auto', 'auto']} width={56} tick={{ fontSize: 12, fill: dark ? '#94A3B8' : '#475569' }} tickFormatter={(v) => formatRate(v)} />
                    <Tooltip formatter={(v) => [formatRate(v), `${from}/${to}`]} labelFormatter={formatDay} contentStyle={{ background: dark ? '#152238' : '#fff', border: '1px solid #94A3B8', borderRadius: 6 }} />
                    <Line type="monotone" dataKey="rate" stroke={dark ? '#80F0C0' : '#173D72'} strokeWidth={2} dot={data.points.length < 15} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </>
          )}

          <form onSubmit={onLookup} className="flex flex-wrap items-end gap-3 border-t border-slate-200 pt-4 dark:border-night-line">
            <div className="min-w-[12rem] flex-1">
              <label htmlFor="rate-date" className="label">Look up the rate on a past date</label>
              <input id="rate-date" type="date" className="input" min="1999-01-04" max={today} value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <button type="submit" className="btn-secondary" disabled={!date || lookingUp}>{lookingUp ? 'Looking up…' : 'Look up'}</button>
          </form>
          {lookup?.error && <Notice tone="error">{lookup.error}</Notice>}
          {lookup?.data && (
            <Notice tone="success">
              Historical rate dated {formatDay(lookup.data.date)}: 1 {from} = {formatRate(lookup.data.rate)} {to}. If you picked a weekend or holiday, the provider may return the nearest earlier date.
            </Notice>
          )}
        </>
      )}
    </section>
  );
}
