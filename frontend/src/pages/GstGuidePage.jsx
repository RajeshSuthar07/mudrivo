import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { PageHeader, Notice } from '../components/ui.jsx';

function Section({ title, children }) {
  return (
    <section className="card space-y-2">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

const Formula = ({ children }) => <p className="rounded-md bg-surface p-3 font-mono text-sm dark:bg-night">{children}</p>;

export default function GstGuidePage() {
  return (
    <>
      <PageHeader title="GST Guide">A short, practical guide to the calculations behind the GST Calculator.</PageHeader>
      <div className="space-y-4">
        <Notice tone="warn">
          GST rates and rules change. This guide explains how the calculation works, not which rate applies to your item. Confirm rates and rules on the{' '}
          <a className="underline" href="https://www.gst.gov.in/" target="_blank" rel="noreferrer">GST Portal</a> or{' '}
          <a className="underline" href="https://cbic-gst.gov.in/" target="_blank" rel="noreferrer">CBIC GST</a>. Mudrivo does not give personal tax or legal advice.
        </Notice>

        <Section title="Adding GST to a price">
          <Formula>GST = Base price × Rate ÷ 100<br />Final amount = Base price + GST</Formula>
          <p>Example: base ₹1,000 at 18% → GST ₹180 → final ₹1,180.</p>
        </Section>

        <Section title="Removing GST from a price">
          <Formula>Base price = Inclusive amount ÷ (1 + Rate ÷ 100)<br />GST = Inclusive amount − Base price</Formula>
          <p>Example: ₹1,180 at 18% → base ₹1,000 → GST ₹180.</p>
          <p><strong>Common mistake:</strong> subtracting 18% from ₹1,180 gives ₹967.60, which is wrong. The 18% was added on top of the base price, so you must divide.</p>
        </Section>

        <Section title="CGST + SGST or IGST?">
          <p>It depends on where the supply is treated as taking place (place of supply):</p>
          <ul className="list-disc space-y-1 pl-5">
            <li><strong>Within one state:</strong> total GST is split equally into CGST (Centre) and SGST (State). At 18%, that is 9% + 9%.</li>
            <li><strong>Between states (and imports):</strong> a single IGST at the full rate, for example 18%.</li>
            <li>Union territories without a legislature use UTGST instead of SGST.</li>
          </ul>
          <p>The place-of-supply rules have exceptions, especially for services. Check the IGST Act or ask your tax professional for your case.</p>
        </Section>

        <Section title="Which GST rates exist today?">
          <p>
            From 22 September 2025, most goods and services moved to 5% or 18%, with a special 40% rate for specified items such as some luxury and sin goods. The older 12% and 28% slabs were largely removed. There is also a 0% rate and some special rates (for example for certain precious metals). That is why Mudrivo marks 12% and 28% as "old": they are kept for older invoices and special cases.
          </p>
          <p>Always check the rate for your specific item using its HSN or SAC code on the official sites.</p>
        </Section>

        <Section title="Practical tips">
          <ul className="list-disc space-y-1 pl-5">
            <li>Check whether a quoted price is "inclusive" or "exclusive" of GST before calculating.</li>
            <li>Keep GST and currency conversion separate. For foreign-currency invoices, convert using the rate your rules or your accountant require, then work out GST in rupees.</li>
            <li>Tax invoices should show GSTIN, HSN/SAC, taxable value, rate and tax amounts. See <Link className="underline" to="/assistant">GST Invoice</Link> in the Assistant.</li>
          </ul>
        </Section>

        <Section title="Official sources">
          <ul className="space-y-1">
            <li><a className="inline-flex items-center gap-1 underline" href="https://www.gst.gov.in/" target="_blank" rel="noreferrer">GST Portal <ExternalLink className="h-3 w-3" aria-hidden="true" /></a></li>
            <li><a className="inline-flex items-center gap-1 underline" href="https://cbic-gst.gov.in/" target="_blank" rel="noreferrer">CBIC GST (rates, notifications, acts) <ExternalLink className="h-3 w-3" aria-hidden="true" /></a></li>
          </ul>
        </Section>
      </div>
    </>
  );
}
