import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Search } from 'lucide-react';
import { PageHeader, Notice } from '../components/ui.jsx';
import DefinitionCard from '../components/assistant/DefinitionCard.jsx';
import { allDefinitions, CATEGORIES, SUGGESTED_QUESTIONS } from '../data/allDefinitions.js';
import { searchDefinitions } from '../services/assistantSearch.js';
import { trackView } from '../services/assistantStats.js';
import { useSettings } from '../context/SettingsContext.jsx';

export default function AssistantPage() {
  const { settings, update } = useSettings();
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [category, setCategory] = useState('All');

  const results = useMemo(() => (submitted ? searchDefinitions(submitted) : null), [submitted]);

  const browse = useMemo(
    () => (category === 'All' ? allDefinitions : allDefinitions.filter((d) => d.category === category)),
    [category]
  );

  const run = (text) => {
    setQuery(text);
    setSubmitted(text.trim());
    if (text.trim()) {
      const top = searchDefinitions(text)[0];
      if (top) trackView(top.id);
    }
  };

  // Arriving from a dashboard topic chip: run that search once.
  const location = useLocation();
  useEffect(() => {
    if (location.state?.term) run(location.state.term);
  }, [location.state?.term]); // eslint-disable-line react-hooks/exhaustive-deps

  const shown = results ?? browse;

  return (
    <>
      <PageHeader title="Mudrivo Assistant">
        A built-in knowledge assistant for GST and finance terms. It looks up answers from a written glossary. It is not an AI chatbot and does not give personal tax or legal advice.
      </PageHeader>

      <form className="mb-4 flex gap-2" role="search" onSubmit={(e) => { e.preventDefault(); run(query); }}>
        <div className="relative flex-1">
          <label htmlFor="assistant-q" className="sr-only">Search GST and finance terms</label>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
          <input id="assistant-q" className="input pl-9" placeholder="Try: What is IGST?" value={query} onChange={(e) => { setQuery(e.target.value); if (!e.target.value) setSubmitted(''); }} />
        </div>
        <button type="submit" className="btn-primary">Search</button>
      </form>

      <div className="mb-4 flex flex-wrap gap-2" aria-label="Suggested questions">
        {SUGGESTED_QUESTIONS.map((q) => (
          <button key={q} type="button" className="chip" onClick={() => run(q)}>{q}</button>
        ))}
      </div>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Category">
          {['All', ...CATEGORIES].map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={category === c && !results} onClick={() => { setCategory(c); setSubmitted(''); setQuery(''); }}>{c}</button>
          ))}
        </div>
        <div className="flex gap-2" role="group" aria-label="Explanation language">
          <button type="button" className="chip" aria-pressed={settings.language === 'en'} onClick={() => update({ language: 'en' })}>English</button>
          <button type="button" className="chip" aria-pressed={settings.language === 'hi'} onClick={() => update({ language: 'hi' })}>हिंदी</button>
        </div>
      </div>

      {results && (
        <p className="mb-3 text-sm muted" role="status">
          {results.length > 0 ? `${results.length} result${results.length === 1 ? '' : 's'} for "${submitted}"` : ''}
          {results.length === 2 && /differ|vs|versus|compare/i.test(submitted) ? ' (shown together so you can compare)' : ''}
        </p>
      )}

      {results && results.length === 0 ? (
        <Notice>
          No match for "{submitted}" in the built-in glossary. Try a single term like "ITC" or "HSN", or browse by category above. For rules not covered here, check the{' '}
          <a className="underline" href="https://www.gst.gov.in/" target="_blank" rel="noreferrer">GST Portal</a>.
        </Notice>
      ) : (
        <div className="space-y-4">
          {shown.map((def) => (
            <DefinitionCard key={def.id} def={def} language={settings.language} onOpenRelated={(term) => run(term)} />
          ))}
        </div>
      )}

      <p className="mt-6 text-xs muted">
        Educational information only, not tax or legal advice. GST rates and rules change, so confirm on the{' '}
        <a className="underline" href="https://www.gst.gov.in/" target="_blank" rel="noreferrer">GST Portal</a> or{' '}
        <a className="underline" href="https://cbic-gst.gov.in/" target="_blank" rel="noreferrer">CBIC GST</a>.
      </p>
    </>
  );
}
