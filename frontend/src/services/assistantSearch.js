// Keyword search over the built-in definitions. No AI involved: it scores matches
// on term names, aliases and text, so results are predictable and explainable.
// To add an AI provider later, create another function with the same signature
// (query, definitions) -> results[] and call it from the Assistant page.
import { allDefinitions } from '../data/allDefinitions.js';

const STOP_WORDS = new Set([
  'what', 'whats', 'is', 'are', 'the', 'a', 'an', 'of', 'in', 'on', 'to', 'for', 'and', 'or', 'vs', 'versus',
  'between', 'difference', 'differences', 'explain', 'define', 'meaning', 'mean', 'means', 'does', 'do',
  'how', 'tell', 'me', 'about', 'with', 'full', 'form', 'between', 'compare', 'comparison', 'please',
  'kya', 'hai', 'hota', 'क्या', 'है', 'होता', 'और', 'में', 'का', 'की', 'के',
]);

const clean = (s) => s.toLowerCase().replace(/[?!.,;:()"']/g, ' ').replace(/\s+/g, ' ').trim();

export function tokenize(query) {
  return clean(query)
    .split(' ')
    .filter((t) => t && !STOP_WORDS.has(t));
}

function scoreDefinition(def, phrase, tokens) {
  const term = clean(def.term);
  const names = [term, ...def.aliases.map(clean)];
  let score = 0;

  // Whole query (minus filler words) equals the term or an alias.
  if (phrase && names.includes(phrase)) score += 100;
  else if (phrase && names.some((n) => n.includes(phrase) || (phrase.length > 3 && phrase.includes(n) && n.length > 3))) score += 40;

  const text = clean(`${def.simple} ${def.detail} ${def.example}`);
  const hindi = def.hindi;
  for (const t of tokens) {
    if (names.includes(t)) score += 60;
    else if (names.some((n) => n.split(' ').includes(t))) score += 25;
    else if (names.some((n) => n.includes(t) && t.length > 3)) score += 15;
    if (text.includes(t)) score += 3;
    if (hindi.includes(t)) score += 3;
  }
  return score;
}

export function searchDefinitions(query, definitions = allDefinitions) {
  const phrase = tokenize(query).join(' ');
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];

  const scored = definitions
    .map((def) => ({ def, score: scoreDefinition(def, phrase, tokens) }))
    .filter((r) => r.score >= 20) // ignore weak text-only matches
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, 8).map((r) => r.def);
}
