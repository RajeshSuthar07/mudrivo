import { gstDefinitions } from './gstDefinitions.js';
import { financeDefinitions } from './financeDefinitions.js';

export const allDefinitions = [...gstDefinitions, ...financeDefinitions];
export const definitionsById = Object.fromEntries(allDefinitions.map((d) => [d.id, d]));
export const CATEGORIES = ['GST', 'Finance'];

export const SUGGESTED_QUESTIONS = [
  'What is GST?',
  'What is IGST?',
  'What is HSN?',
  'What is compound interest?',
  'What is an exchange rate?',
  'Difference between CGST and SGST',
];
