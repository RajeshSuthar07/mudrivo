import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getRate } from '../../services/currencyService.js';
import { rateStatus } from '../../utils/rateFreshness.js';
import { formatRate, formatDay } from '../../utils/formatCurrency.js';
import RateStatusBadge from './RateStatusBadge.jsx';
import { Spinner } from '../ui.jsx';

// Latest available "1 XXX = ? <target>" for the user's favourite currencies.
export default function RateSummary({ favourites, target }) {
  const codes = favourites.filter((c) => c !== target).slice(0, 4);
  const [rows, setRows] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setRows(null);
    Promise.all(codes.map(async (code) => ({ code, ...(await getRate(code, target)) }))).then((r) => !cancelled && setRows(r));
    return () => { cancelled = true; };
  }, [codes.join(','), target]); // eslint-disable-line react-hooks/exhaustive-deps

  if (codes.length === 0) return <p className="text-sm muted">Star a currency on the <Link className="underline" to="/currency">Currency page</Link> to see it here.</p>;
  if (!rows) return <Spinner label="Fetching rates" />;

  return (
    <ul>
      {rows.map((r) => (
        <li key={r.code} className="row">
          {r.data ? (
            <>
              <span className="tabular-nums">1 {r.code} = <strong>{formatRate(r.data.rate)} {target}</strong></span>
              <span className="flex flex-col items-end gap-1 text-xs muted">
                <RateStatusBadge status={rateStatus({ rateDate: r.data.date, source: r.data.source })} />
                <span>{formatDay(r.data.date)}</span>
              </span>
            </>
          ) : (
            <span className="text-sm muted">{r.code}: rate unavailable ({r.error})</span>
          )}
        </li>
      ))}
    </ul>
  );
}
