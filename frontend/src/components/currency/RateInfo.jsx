import { RefreshCw } from 'lucide-react';
import { formatDateTime, formatDay } from '../../utils/formatCurrency.js';
import { rateStatus } from '../../utils/rateFreshness.js';
import { Notice, Spinner } from '../ui.jsx';
import RateStatusBadge from './RateStatusBadge.jsx';

// Shows provider, dates, freshness warnings and the refresh/retry button for a loaded rate.
export default function RateInfo({ data, error, loading, onRefresh }) {
  const status = data ? rateStatus({ rateDate: data.date, source: data.source }) : null;
  const refreshButton = (label) => (
    <button type="button" className="btn-secondary shrink-0" onClick={onRefresh} disabled={loading}>
      <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" /> {label}
    </button>
  );

  return (
    <div className="space-y-3">
      {error && !data && <Notice tone="error" action={refreshButton('Retry')}>{error} No saved rate is available yet.</Notice>}
      {error && data && (
        <Notice tone="warn" action={refreshButton('Retry')}>
          Could not get a fresh rate ({error}). Showing a copy saved on {formatDateTime(data.fetchedAt)}. This is not a fresh rate.
        </Notice>
      )}
      {status === 'outdated' && !error && (
        <Notice tone="warn">This rate is dated {formatDay(data.date)}, which is older than expected. The provider may be delayed. Do not rely on it for current prices.</Notice>
      )}

      {data && (
        <div className="rounded-md border border-slate-200 p-3 text-sm dark:border-night-line">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <RateStatusBadge status={status} />
            {!error && refreshButton('Refresh rate')}
          </div>
          <dl>
            <div className="row"><dt className="muted">Provider</dt><dd><a className="underline" href={data.provider.url} target="_blank" rel="noreferrer">{data.provider.name}</a></dd></div>
            <div className="row"><dt className="muted">Rate date</dt><dd>{formatDay(data.date)}</dd></div>
            <div className="row"><dt className="muted">{data.source === 'cache' ? 'Saved on' : 'Fetched'}</dt><dd>{formatDateTime(data.fetchedAt)}</dd></div>
            <div className="row"><dt className="muted">Rate type</dt><dd className="max-w-[16rem] text-right">{data.provider.rateType}</dd></div>
          </dl>
        </div>
      )}
      {loading && !data && <Spinner label="Fetching the latest rate" />}
      <p className="text-xs muted">
        Rates are indicative. Banks, cards, remittance services and money changers add fees and margins, so the rate you actually get will differ. Rates are published by the provider about once a day, not every second.
      </p>
    </div>
  );
}
