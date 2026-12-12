import { Link } from 'react-router-dom';
import { PageHeader } from '../components/ui.jsx';
import GstCalculator from '../components/gst/GstCalculator.jsx';

export default function GstCalculatorPage() {
  return (
    <>
      <PageHeader title="GST Calculator">
        Add GST to a price, or find the price inside a GST-inclusive amount. This calculator works offline and never uses currency conversion.
      </PageHeader>
      <GstCalculator />
      <p className="mt-5 text-sm muted">
        New to these terms? Read the <Link className="underline" to="/guide">GST Guide</Link> or ask the <Link className="underline" to="/assistant">Assistant</Link>.
      </p>
    </>
  );
}
