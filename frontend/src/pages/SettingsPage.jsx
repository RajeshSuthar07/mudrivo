import { useState } from 'react';
import { PageHeader, Notice } from '../components/ui.jsx';
import { useSettings } from '../context/SettingsContext.jsx';
import { CURRENCIES } from '../data/currencies.js';
import { GST_RATES } from '../data/gstRates.js';
import { clearHistory } from '../services/historyService.js';
import { clearRateCache } from '../services/currencyService.js';
import { clearAssistantStats } from '../services/assistantStats.js';
import { usePwaInstall } from '../hooks/usePwaInstall.js';

function Group({ title, children }) {
  return (
    <section className="card space-y-3">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function SettingsPage() {
  const { settings, update, reset } = useSettings();
  const [done, setDone] = useState('');
  const { canInstall, installed, install } = usePwaInstall();
  const rates = GST_RATES.filter((r) => r.value !== 'custom');

  const run = (fn, msg) => () => {
    fn();
    setDone(msg);
  };

  return (
    <>
      <PageHeader title="Settings">Preferences are saved on this device.</PageHeader>
      <div className="space-y-4">
        <Group title="Appearance">
          <div role="group" aria-label="Theme" className="grid grid-cols-3 gap-2">
            {[['light', 'Light'], ['dark', 'Dark'], ['system', 'System']].map(([v, l]) => (
              <button key={v} type="button" className="chip" aria-pressed={settings.theme === v} onClick={() => update({ theme: v })}>{l}</button>
            ))}
          </div>
        </Group>

        <Group title="Defaults">
          <div>
            <label htmlFor="s-cur" className="label">Default currency (converter target)</label>
            <select id="s-cur" className="input" value={settings.defaultCurrency} onChange={(e) => update({ defaultCurrency: e.target.value })}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code}>{c.code} · {c.name}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="s-rate" className="label">Default GST rate</label>
            <select id="s-rate" className="input" value={settings.defaultGstRate} onChange={(e) => update({ defaultGstRate: e.target.value })}>
              {rates.map((r) => <option key={r.value} value={r.value}>{r.label}{r.legacy ? ' (old rate)' : ''}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="s-lang" className="label">Assistant language</label>
            <select id="s-lang" className="input" value={settings.language} onChange={(e) => update({ language: e.target.value })}>
              <option value="en">English</option>
              <option value="hi">हिंदी (Hindi)</option>
            </select>
          </div>
        </Group>

        <Group title="Install app">
          {installed ? (
            <p className="text-sm muted">Mudrivo is installed on this device.</p>
          ) : canInstall ? (
            <button type="button" className="btn-primary" onClick={install}>Install Mudrivo</button>
          ) : (
            <p className="text-sm muted">If your browser supports it, an install option appears in the browser menu (Chrome: "Install app" or "Add to Home screen"). On iPhone, use Share → Add to Home Screen.</p>
          )}
        </Group>

        <Group title="Your data">
          <p className="text-sm muted">Everything is stored in this browser. Nothing is sent to an account because Mudrivo has no login.</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn-danger" onClick={run(clearHistory, 'Calculation history cleared.')}>Clear calculation history</button>
            <button type="button" className="btn-danger" onClick={run(() => { reset(); clearRateCache(); clearAssistantStats(); }, 'Preferences and saved rates reset to defaults.')}>Clear saved preferences</button>
          </div>
          {done && <Notice tone="success">{done}</Notice>}
        </Group>
      </div>
    </>
  );
}
