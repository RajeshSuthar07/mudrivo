import { Link } from 'react-router-dom';
import { Calculator, ArrowLeftRight, MessageCircleQuestion } from 'lucide-react';
import { useSettings } from '../context/SettingsContext.jsx';
import { useCalcHistory } from '../hooks/useCalcHistory.js';
import { topViewed } from '../services/assistantStats.js';
import { definitionsById } from '../data/allDefinitions.js';
import { formatPaise, formatBp, formatDateTime } from '../utils/formatCurrency.js';
import RateSummary from '../components/currency/RateSummary.jsx';

const ACTIONS = [
  { to: '/gst', title: 'GST Calculator', text: 'Add or remove GST with CGST, SGST and IGST split.', Icon: Calculator },
  { to: '/currency', title: 'Currency Exchange', text: 'Convert currencies and see recent trends.', Icon: ArrowLeftRight },
  { to: '/assistant', title: 'Mudrivo Assistant', text: 'Plain-English GST and finance definitions, with Hindi.', Icon: MessageCircleQuestion },
];

export default function Dashboard() {
  const { settings } = useSettings();
  const recent = useCalcHistory().slice(0, 3);
  const viewed = topViewed(4).map((id) => definitionsById[id]).filter(Boolean);
  const topics = viewed.length ? viewed : ['gst', 'igst', 'itc', 'exchange-rate'].map((id) => definitionsById[id]);

  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-navy dark:text-white">Smart Money. Simple Decisions.</h1>
        <p className="muted mt-1 max-w-prose">Work out GST, check currency rates and look up finance terms, all in one place.</p>
      </section>

      <section aria-label="Main tools" className="grid gap-3 md:grid-cols-3">
        {ACTIONS.map(({ to, title, text, Icon }) => (
          <Link key={to} to={to} className="card flex gap-3 hover:border-navy dark:hover:border-mint">
            <Icon className="mt-1 h-6 w-6 shrink-0 text-navy dark:text-mint" aria-hidden="true" />
            <span>
              <span className="block font-semibold">{title}</span>
              <span className="muted text-sm">{text}</span>
            </span>
          </Link>
        ))}
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="card" aria-labelledby="d-recent">
          <div className="mb-2 flex items-baseline justify-between">
            <h2 id="d-recent">Recent calculations</h2>
            <Link to="/history" className="text-sm underline">View all</Link>
          </div>
          {recent.length === 0 ? (
            <p className="text-sm muted">Nothing saved yet. Save a result from the <Link className="underline" to="/gst">GST Calculator</Link> and it will show up here.</p>
          ) : (
            <ul>
              {recent.map((e) => (
                <li key={e.id} className="row text-sm">
                  <span>
                    {e.mode === 'add' ? 'Add' : 'Remove'} {formatBp(e.rateBp)} GST
                    <span className="block text-xs muted">{formatDateTime(e.createdAt)}</span>
                  </span>
                  <span className="tabular-nums">{e.mode === 'add' ? formatPaise(e.totalPaise) : formatPaise(e.basePaise)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card" aria-labelledby="d-rates">
          <div className="mb-2 flex items-baseline justify-between">
            <h2 id="d-rates">Favourite currencies</h2>
            <Link to="/currency" className="text-sm underline">Open converter</Link>
          </div>
          <RateSummary favourites={settings.favourites} target={settings.defaultCurrency} />
        </section>
      </div>

      <section className="card" aria-labelledby="d-topics">
        <h2 id="d-topics" className="mb-3">{viewed.length ? 'Topics you look up often' : 'Popular topics'}</h2>
        <div className="flex flex-wrap gap-2">
          {topics.map((d) => (
            <Link key={d.id} className="chip" to="/assistant" state={{ term: d.term }}>{d.term}</Link>
          ))}
        </div>
      </section>
    </div>
  );
}
