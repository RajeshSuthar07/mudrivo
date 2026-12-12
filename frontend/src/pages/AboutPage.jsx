import { PageHeader } from '../components/ui.jsx';
import { LogoMark } from '../components/Logo.jsx';

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About Mudrivo" />
      <div className="space-y-4">
        <section className="card flex items-center gap-4">
          <LogoMark size={56} />
          <div>
            <p className="text-lg font-semibold">Mudrivo</p>
            <p className="muted">Smart Money. Simple Decisions.</p>
          </div>
        </section>

        <section className="card space-y-2">
          <h2>What it does</h2>
          <p>Mudrivo helps students, freelancers, shopkeepers and small businesses in India with three everyday jobs: calculating GST, checking currency rates, and understanding finance terms.</p>
        </section>

        <section className="card space-y-2">
          <h2>Good to know</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li><strong>GST:</strong> calculations follow the standard formulas. Whether a rate or split applies to your sale depends on GST law, so confirm with official sources (<a className="underline" href="https://www.gst.gov.in/" target="_blank" rel="noreferrer">gst.gov.in</a>, <a className="underline" href="https://cbic-gst.gov.in/" target="_blank" rel="noreferrer">cbic-gst.gov.in</a>) or a professional.</li>
            <li><strong>Currency:</strong> rates come from the free Frankfurter service (<a className="underline" href="https://frankfurter.dev" target="_blank" rel="noreferrer">frankfurter.dev</a>), which publishes reference rates from central banks and other official sources. They are indicative and are not the rate a bank or card will give you.</li>
            <li><strong>Assistant:</strong> a built-in glossary with keyword search. It is not an AI chatbot and does not give personal tax or legal advice.</li>
            <li><strong>Privacy:</strong> no login and no tracking. Your history and preferences stay in your browser.</li>
          </ul>
        </section>

        <p className="text-xs muted">Mudrivo is a working project name. No third-party logos or government emblems are used.</p>
      </div>
    </>
  );
}
