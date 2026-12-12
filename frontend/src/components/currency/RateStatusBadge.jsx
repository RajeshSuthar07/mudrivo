import { STATUS_TEXT } from '../../utils/rateFreshness.js';

const STYLES = {
  live: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-200',
  cached: 'bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200',
  outdated: 'bg-red-100 text-red-900 dark:bg-red-900/40 dark:text-red-200',
};

export default function RateStatusBadge({ status }) {
  return <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${STYLES[status]}`}>{STATUS_TEXT[status]}</span>;
}
