// Rate choices for the calculator.
// India's GST slabs were restructured with effect from 22 September 2025: the 12% and 28%
// slabs were largely removed, leaving 5% and 18% plus a special 40% rate. Mudrivo still
// offers 12% and 28% for OLD invoices and special cases. Always confirm the rate for an
// item on the official GST Portal or CBIC website.
export const GST_RATES = [
  { value: '0', label: '0%' },
  { value: '5', label: '5%' },
  { value: '18', label: '18%' },
  { value: '40', label: '40%' },
  { value: '12', label: '12%', legacy: true },
  { value: '28', label: '28%', legacy: true },
  { value: 'custom', label: 'Custom' },
];
