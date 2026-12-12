import { useState } from 'react';
import { PageHeader } from '../components/ui.jsx';
import CurrencyConverter from '../components/currency/CurrencyConverter.jsx';
import RateChart from '../components/currency/RateChart.jsx';
import { useSettings } from '../context/SettingsContext.jsx';

export default function CurrencyPage() {
  const { settings } = useSettings();
  const [pair, setPair] = useState({ from: settings.defaultCurrency === 'USD' ? 'INR' : 'USD', to: settings.defaultCurrency });
  return (
    <>
      <PageHeader title="Currency Exchange">
        Convert between 11 common currencies using reference rates fetched from a free public data provider.
      </PageHeader>
      <div className="space-y-5">
        <CurrencyConverter onPairChange={(from, to) => setPair({ from, to })} />
        <RateChart from={pair.from} to={pair.to} />
      </div>
    </>
  );
}
