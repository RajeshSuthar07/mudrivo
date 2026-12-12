import { useMemo, useState } from 'react';
import { Copy, Share2, RotateCcw, Save, Check } from 'lucide-react';
import { calculateGst, parseAmountToPaise, parseRateToBp } from '../../utils/gstCalculator.js';
import { GST_RATES } from '../../data/gstRates.js';
import { addHistory } from '../../services/historyService.js';
import { useSettings } from '../../context/SettingsContext.jsx';
import { useClipboard } from '../../hooks/useClipboard.js';
import { Notice, Segmented } from '../ui.jsx';
import GstBreakdown, { resultToText } from './GstBreakdown.jsx';

export default function GstCalculator() {
  const { settings } = useSettings();
  const [mode, setMode] = useState('add');
  const [amount, setAmount] = useState('');
  const [rateChoice, setRateChoice] = useState(settings.defaultGstRate);
  const [customRate, setCustomRate] = useState('');
  const [supply, setSupply] = useState('intra');
  const [touched, setTouched] = useState(false);
  const [message, setMessage] = useState('');
  const { copy } = useClipboard();

  const amountParsed = useMemo(() => parseAmountToPaise(amount), [amount]);
  const rateParsed = useMemo(
    () => parseRateToBp(rateChoice === 'custom' ? customRate : rateChoice),
    [rateChoice, customRate]
  );

  const result = useMemo(() => {
    if (amountParsed.error || rateParsed.error) return null;
    return calculateGst({ mode, amountPaise: amountParsed.value, rateBp: rateParsed.value, supply });
  }, [mode, amountParsed, rateParsed, supply]);

  const showAmountError = Boolean(amountParsed.error) && (touched || amount !== '');
  const showRateError = rateChoice === 'custom' && customRate !== '' && rateParsed.error;

  const reset = () => {
    setAmount('');
    setCustomRate('');
    setRateChoice(settings.defaultGstRate);
    setSupply('intra');
    setTouched(false);
    setMessage('');
  };

  const onSave = () => {
    if (!result) return setTouched(true);
    setMessage(addHistory(result) ? 'Saved to history.' : 'Could not save. Browser storage may be full or blocked.');
  };

  const onCopy = async () => {
    if (!result) return setTouched(true);
    setMessage((await copy(resultToText(result))) ? 'Result copied.' : 'Could not copy on this device.');
  };

  const onShare = async () => {
    if (!result) return setTouched(true);
    const text = resultToText(result);
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Mudrivo GST calculation', text });
        return;
      } catch (err) {
        if (err.name === 'AbortError') return;
      }
    }
    setMessage((await copy(text)) ? 'Sharing is not available here, so the result was copied.' : 'Could not share or copy.');
  };

  const amountLabel = mode === 'add' ? 'Base price (before GST)' : 'GST-inclusive amount';

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <section className="card space-y-5" aria-labelledby="gst-form">
        <h2 id="gst-form" className="sr-only">GST calculator inputs</h2>

        <div>
          <span className="label">What do you want to do?</span>
          <Segmented label="Calculation mode" value={mode} onChange={setMode} options={[{ value: 'add', label: 'Add GST' }, { value: 'remove', label: 'Remove GST' }]} />
        </div>

        <div>
          <label htmlFor="gst-amount" className="label">{amountLabel} (₹)</label>
          <input
            id="gst-amount"
            className={`input ${showAmountError ? 'input-error' : ''}`}
            inputMode="decimal"
            autoComplete="off"
            placeholder="e.g. 1000"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            onBlur={() => setTouched(true)}
            aria-invalid={Boolean(showAmountError)}
            aria-describedby="gst-amount-msg"
          />
          <p id="gst-amount-msg" className={showAmountError ? 'error-text' : 'hint'}>
            {showAmountError ? amountParsed.error : 'Up to 2 decimal places.'}
          </p>
        </div>

        <div>
          <span className="label">GST rate</span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="GST rate">
            {GST_RATES.map((r) => (
              <button key={r.value} type="button" className="chip" aria-pressed={rateChoice === r.value} onClick={() => setRateChoice(r.value)}>
                {r.label}{r.legacy ? ' (old)' : ''}
              </button>
            ))}
          </div>
          {rateChoice === 'custom' && (
            <div className="mt-3">
              <label htmlFor="gst-custom" className="label">Custom GST rate (%)</label>
              <input
                id="gst-custom"
                className={`input ${showRateError ? 'input-error' : ''}`}
                inputMode="decimal"
                autoComplete="off"
                placeholder="e.g. 3 or 2.5"
                value={customRate}
                onChange={(e) => setCustomRate(e.target.value)}
                aria-invalid={Boolean(showRateError)}
              />
              {showRateError && <p className="error-text">{rateParsed.error}</p>}
            </div>
          )}
          <p className="hint">
            Most goods and services now use 5% or 18%, and 40% applies to specified items. 12% and 28% were mostly removed from 22 September 2025, so use them only for older invoices. Check the rate for your item on the official GST Portal.
          </p>
        </div>

        <div>
          <span className="label">Type of supply</span>
          <Segmented label="Supply type" value={supply} onChange={setSupply} options={[{ value: 'intra', label: 'Same state (CGST + SGST)' }, { value: 'inter', label: 'Another state (IGST)' }]} />
          <p className="hint">Actual tax treatment depends on GST law and place-of-supply rules. In union territories without a legislature, UTGST applies instead of SGST.</p>
        </div>

        <button type="button" className="btn-secondary" onClick={reset}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset
        </button>
      </section>

      <section className="card" aria-labelledby="gst-result" aria-live="polite">
        <h2 id="gst-result" className="mb-3">Result</h2>
        {result ? (
          <>
            <GstBreakdown result={result} />
            <div className="mt-4 grid grid-cols-3 gap-2">
              <button type="button" className="btn-primary" onClick={onSave}><Save className="h-4 w-4" aria-hidden="true" /> Save</button>
              <button type="button" className="btn-secondary" onClick={onCopy}><Copy className="h-4 w-4" aria-hidden="true" /> Copy</button>
              <button type="button" className="btn-secondary" onClick={onShare}><Share2 className="h-4 w-4" aria-hidden="true" /> Share</button>
            </div>
            {message && (
              <p className="mt-3 flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-300" role="status">
                <Check className="h-4 w-4" aria-hidden="true" /> {message}
              </p>
            )}
          </>
        ) : (
          <Notice>Enter an amount and choose a GST rate to see the full breakdown.</Notice>
        )}
      </section>
    </div>
  );
}
