import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { definitionsById } from '../../data/allDefinitions.js';

const TOOL_LINKS = {
  gst: { to: '/gst', label: 'Open GST Calculator' },
  currency: { to: '/currency', label: 'Open Currency Exchange' },
};

// Shows one definition in English or Hindi. `onOpenRelated` switches to a related term.
export default function DefinitionCard({ def, language, onOpenRelated }) {
  const hi = language === 'hi';
  const tool = def.tool && TOOL_LINKS[def.tool];
  const related = def.related.map((id) => definitionsById[id]).filter(Boolean);

  return (
    <article className="card space-y-3" aria-labelledby={`def-${def.id}`}>
      <div className="flex items-start justify-between gap-3">
        <h2 id={`def-${def.id}`} className="text-navy dark:text-white">{def.term}</h2>
        <span className="shrink-0 rounded bg-navy-soft px-2 py-0.5 text-xs font-medium text-navy-dark dark:bg-night dark:text-slate-300">{def.category}</span>
      </div>

      {hi ? (
        <>
          <p lang="hi" className="leading-relaxed">{def.hindi}</p>
          <details className="text-sm">
            <summary className="cursor-pointer font-medium">Show the English explanation and example</summary>
            <p className="mt-2">{def.simple}</p>
            <p className="mt-2"><strong>Example:</strong> {def.example}</p>
          </details>
        </>
      ) : (
        <>
          <p className="font-medium">{def.simple}</p>
          <p className="muted leading-relaxed">{def.detail}</p>
          <p className="rounded-md bg-surface p-3 text-sm dark:bg-night"><strong>Example:</strong> {def.example}</p>
          <details className="text-sm">
            <summary className="cursor-pointer font-medium">हिंदी में पढ़ें</summary>
            <p lang="hi" className="mt-2 leading-relaxed">{def.hindi}</p>
          </details>
        </>
      )}

      {related.length > 0 && (
        <div>
          <p className="mb-1 text-sm muted">Related terms</p>
          <div className="flex flex-wrap gap-2">
            {related.map((r) => (
              <button key={r.id} type="button" className="chip" onClick={() => onOpenRelated(r.term)}>{r.term}</button>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 text-sm dark:border-night-line">
        <div className="muted">
          {def.source ? (
            <a className="inline-flex items-center gap-1 underline" href={def.source.url} target="_blank" rel="noreferrer">
              {def.source.label} <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          ) : (
            <span>General concept</span>
          )}{' '}
          · last reviewed {def.reviewed}
        </div>
        {tool && <Link className="btn-secondary min-h-[40px]" to={tool.to}>{tool.label}</Link>}
      </div>
    </article>
  );
}
