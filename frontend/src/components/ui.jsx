import { AlertTriangle, Info, XCircle, CheckCircle2 } from 'lucide-react';

export function PageHeader({ title, children }) {
  return (
    <header className="mb-5">
      <h1 className="text-navy dark:text-white">{title}</h1>
      {children && <p className="muted mt-1 max-w-prose">{children}</p>}
    </header>
  );
}

const NOTICE_STYLES = {
  info: { box: 'border-navy/20 bg-navy-soft text-navy-dark dark:border-night-line dark:bg-night dark:text-slate-200', Icon: Info },
  warn: { box: 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-400/40 dark:bg-amber-950/40 dark:text-amber-200', Icon: AlertTriangle },
  error: { box: 'border-red-300 bg-red-50 text-red-900 dark:border-red-400/40 dark:bg-red-950/40 dark:text-red-200', Icon: XCircle },
  success: { box: 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-400/40 dark:bg-emerald-950/40 dark:text-emerald-200', Icon: CheckCircle2 },
};

export function Notice({ tone = 'info', children, action }) {
  const { box, Icon } = NOTICE_STYLES[tone];
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={`flex items-start gap-3 rounded-md border p-3 text-sm ${box}`}>
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <div className="min-w-0 flex-1">{children}</div>
      {action}
    </div>
  );
}

// Two-or-more option toggle, e.g. Add GST / Remove GST
export function Segmented({ label, value, onChange, options }) {
  return (
    <div role="group" aria-label={label} className="grid gap-2" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
      {options.map((o) => (
        <button key={o.value} type="button" className="chip" aria-pressed={value === o.value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Spinner({ label = 'Loading' }) {
  return (
    <span role="status" className="inline-flex items-center gap-2 text-sm muted">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" />
      {label}
    </span>
  );
}
