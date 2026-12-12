import { formatPaise, formatBp } from '../../utils/formatCurrency.js';

const half = (bp) => `${Number(bp) / 200}%`;

// Builds the list of rows to show. Only tax parts relevant to the supply type appear.
export function breakdownRows(r) {
  const rate = formatBp(r.rateBp);
  const taxRows =
    r.supply === 'intra'
      ? [
          { label: `CGST (${half(r.rateBp)})`, value: formatPaise(r.cgst) },
          { label: `SGST (${half(r.rateBp)})`, value: formatPaise(r.sgst) },
        ]
      : [{ label: `IGST (${rate})`, value: formatPaise(r.igst) }];

  if (r.mode === 'add') {
    return [
      { label: 'Original amount (base price)', value: formatPaise(r.base) },
      { label: 'GST rate', value: rate },
      { label: 'GST amount', value: formatPaise(r.gst) },
      ...taxRows,
      { label: 'Final amount (with GST)', value: formatPaise(r.total), strong: true },
    ];
  }
  return [
    { label: 'Original amount (GST included)', value: formatPaise(r.total) },
    { label: 'GST rate', value: rate },
    { label: 'GST amount', value: formatPaise(r.gst) },
    ...taxRows,
    { label: 'Base price (without GST)', value: formatPaise(r.base), strong: true },
  ];
}

export function resultToText(r) {
  const lines = breakdownRows(r).map((row) => `${row.label}: ${row.value}`);
  return [
    `Mudrivo GST calculation (${r.mode === 'add' ? 'Add GST' : 'Remove GST'}, ${r.supply === 'intra' ? 'intra-state' : 'inter-state'})`,
    ...lines,
  ].join('\n');
}

export default function GstBreakdown({ result }) {
  const rows = breakdownRows(result);
  return (
    <dl aria-label="Calculation breakdown">
      {rows.map((row) => (
        <div key={row.label} className={`row ${row.strong ? 'pt-3 text-lg font-semibold' : ''}`}>
          <dt className={row.strong ? '' : 'muted'}>{row.label}</dt>
          <dd className="text-right tabular-nums">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
