import { useMemo, useState } from 'react';
import { Copy, Trash2, Search } from 'lucide-react';
import { PageHeader, Notice } from '../components/ui.jsx';
import { useCalcHistory } from '../hooks/useCalcHistory.js';
import { deleteHistory, clearHistory } from '../services/historyService.js';
import { formatPaise, formatBp, formatDateTime } from '../utils/formatCurrency.js';
import { useClipboard } from '../hooks/useClipboard.js';
import { breakdownRows, resultToText } from '../components/gst/GstBreakdown.jsx';

// History entries store paise as numbers; the breakdown helpers expect BigInt.
const toResult = (e) => ({
  mode: e.mode, supply: e.supply, rateBp: BigInt(e.rateBp),
  base: BigInt(e.basePaise), gst: BigInt(e.gstPaise), cgst: BigInt(e.cgstPaise),
  sgst: BigInt(e.sgstPaise), igst: BigInt(e.igstPaise), total: BigInt(e.totalPaise),
});

export default function HistoryPage() {
  const items = useCalcHistory();
  const [q, setQ] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const { copy } = useClipboard();

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return items.filter((e) => {
      const day = e.createdAt.slice(0, 10);
      if (from && day < from) return false;
      if (to && day > to) return false;
      if (!needle) return true;
      const hay = [
        e.mode === 'add' ? 'add gst' : 'remove gst',
        e.supply === 'intra' ? 'intra-state cgst sgst' : 'inter-state igst',
        formatBp(e.rateBp), formatPaise(e.amountPaise), formatPaise(e.totalPaise), String(e.amountPaise / 100),
      ].join(' ').toLowerCase();
      return hay.includes(needle);
    });
  }, [items, q, from, to]);

  const onCopy = async (e) => {
    if (await copy(resultToText(toResult(e)))) {
      setCopiedId(e.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <>
      <PageHeader title="Calculation History">Saved on this device only. Clearing your browser data removes it.</PageHeader>

      <div className="card mb-5 grid gap-3 sm:grid-cols-[2fr_1fr_1fr]">
        <div className="relative">
          <label htmlFor="h-q" className="label">Search</label>
          <Search className="pointer-events-none absolute left-3 top-[2.35rem] h-4 w-4 text-slate-500" aria-hidden="true" />
          <input id="h-q" className="input pl-9" placeholder="Amount, rate, Add GST, IGST…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div>
          <label htmlFor="h-from" className="label">From date</label>
          <input id="h-from" type="date" className="input" value={from} max={to || undefined} onChange={(e) => setFrom(e.target.value)} />
        </div>
        <div>
          <label htmlFor="h-to" className="label">To date</label>
          <input id="h-to" type="date" className="input" value={to} min={from || undefined} onChange={(e) => setTo(e.target.value)} />
        </div>
      </div>

      {items.length === 0 ? (
        <Notice>No saved calculations yet. Use <strong>Save</strong> on the GST Calculator to keep a result here.</Notice>
      ) : (
        <>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm muted" role="status">{filtered.length} of {items.length} calculation{items.length === 1 ? '' : 's'}</p>
            {confirmClear ? (
              <div className="flex items-center gap-2">
                <span className="text-sm">Delete all {items.length}?</span>
                <button type="button" className="btn-danger" onClick={() => { clearHistory(); setConfirmClear(false); }}>Yes, clear all</button>
                <button type="button" className="btn-secondary" onClick={() => setConfirmClear(false)}>Cancel</button>
              </div>
            ) : (
              <button type="button" className="btn-danger" onClick={() => setConfirmClear(true)}><Trash2 className="h-4 w-4" aria-hidden="true" /> Clear all</button>
            )}
          </div>

          {filtered.length === 0 ? (
            <Notice>No saved calculation matches these filters.</Notice>
          ) : (
            <ul className="space-y-3">
              {filtered.map((e) => {
                const rows = breakdownRows(toResult(e));
                return (
                  <li key={e.id} className="card">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold">{e.mode === 'add' ? 'Add GST' : 'Remove GST'} · {formatBp(e.rateBp)} · {e.supply === 'intra' ? 'Same state' : 'Another state'}</p>
                        <p className="text-sm muted">{formatDateTime(e.createdAt)}</p>
                      </div>
                      <div className="flex gap-2">
                        <button type="button" className="btn-secondary min-h-[40px]" onClick={() => onCopy(e)}><Copy className="h-4 w-4" aria-hidden="true" /> {copiedId === e.id ? 'Copied' : 'Copy'}</button>
                        <button type="button" className="btn-secondary min-h-[40px]" aria-label="Delete this calculation" onClick={() => deleteHistory(e.id)}><Trash2 className="h-4 w-4" aria-hidden="true" /></button>
                      </div>
                    </div>
                    <details className="mt-3">
                      <summary className="cursor-pointer text-sm font-medium">
                        {e.mode === 'add' ? `${formatPaise(e.basePaise)} → ${formatPaise(e.totalPaise)}` : `${formatPaise(e.totalPaise)} → ${formatPaise(e.basePaise)}`} (GST {formatPaise(e.gstPaise)})
                      </summary>
                      <dl className="mt-2">
                        {rows.map((r) => (
                          <div key={r.label} className="row text-sm"><dt className="muted">{r.label}</dt><dd className="tabular-nums">{r.value}</dd></div>
                        ))}
                      </dl>
                    </details>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}
    </>
  );
}
