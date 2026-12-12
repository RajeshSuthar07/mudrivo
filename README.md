# Mudrivo: Smart Money. Simple Decisions.

GST calculator, currency exchange and a built-in finance glossary assistant for Indian users. React + Vite + Tailwind frontend, Express backend (also deployable as a Vercel serverless function), PWA with offline support. No login, no database, no paid APIs.

## Project structure

```
mudrivo/
├── api/index.js                 Vercel serverless entry (re-exports the Express app)
├── backend/
│   ├── app.js                   Express app (routes, rate limit, errors)
│   ├── server.js                Local dev server (port 4000)
│   ├── config/                  env.js, currencies.js (supported list)
│   ├── routes/ controllers/     /api/currency/* endpoints
│   ├── services/                frankfurterService.js (provider calls), cache.js
│   ├── middleware/              validate.js (zod), rateLimit.js, errorHandler.js
│   └── tests/
├── frontend/
│   ├── public/                  manifest, service worker (sw.js), icons, favicon
│   └── src/
│       ├── utils/               gstCalculator.js (pure math), formatCurrency.js, rateFreshness.js, storage.js (+ tests)
│       ├── services/            currencyService.js, historyService.js, assistantSearch.js, assistantStats.js
│       ├── data/                gstDefinitions.js, financeDefinitions.js, currencies.js, gstRates.js
│       ├── context/             SettingsContext.jsx (theme, defaults, favourites)
│       ├── hooks/               useRate, useCalcHistory, useClipboard, usePwaInstall
│       ├── layouts/             AppLayout.jsx (top nav + mobile bottom nav)
│       ├── components/          gst/, currency/, assistant/, ui.jsx, Logo.jsx
│       └── pages/               Dashboard, GST, Currency, Assistant, History, Guide, Settings, About
├── vercel.json
├── .env.example
└── package.json
```

## Run locally

Requires Node.js 18 or newer.

```bash
npm install                      # backend dependencies (root)
npm --prefix frontend install    # frontend dependencies
cp .env.example .env             # optional, defaults work

# terminal 1
npm run dev:backend              # http://localhost:4000
# terminal 2
npm run dev:frontend             # http://localhost:5173 (proxies /api to port 4000)
```

Production build check: `npm run build`, then `cd frontend && npm run preview` (with the backend running).
Service workers only run on the production build (or localhost preview), not in `npm run dev`.

## Environment variables

See `.env.example`. None are secret for the default provider (Frankfurter needs no key): `PORT`, `RATE_API_BASE_URL`, `RATE_CACHE_SECONDS`, `RATE_LIMIT_PER_MINUTE`. If you switch to a keyed provider, add the key as a server-side variable only (in `backend/config/env.js`) and never prefix it with `VITE_`, because `VITE_` variables are public.

## Exchange-rate API guide

- Provider: [Frankfurter](https://frankfurter.dev) v2. Free, no API key, no fixed quotas (rate-limited against abuse), reference rates from central banks and other official sources, published roughly daily. The app never claims live-by-the-second rates.
- Flow: browser → `/api/currency/*` (your backend) → Frankfurter. The backend validates input, caches for 10 minutes, rate-limits per IP, and returns clean JSON.
- Endpoints: `GET /api/currency/rate?from=USD&to=INR[&date=YYYY-MM-DD]`, `GET /api/currency/history?from=USD&to=INR&days=7|30`, `GET /api/currency/currencies`, `GET /api/health`.
- The last good response is saved in the browser. If a refresh fails, it is shown as "Saved copy", with a warning and its saved time. Rates whose own date is more than 5 days old are labelled "Outdated".
- To change provider, edit only `backend/services/frankfurterService.js`.

## Deploy on Vercel

1. Push the repo to GitHub.
2. Vercel → Add New Project → import the repo. Leave the root directory as the repo root. `vercel.json` already sets the install/build commands, output directory (`frontend/dist`) and rewrites.
3. (Optional) add the environment variables from `.env.example`.
4. Deploy. `/api/*` is served by `api/index.js`; every other path falls back to the React app.
5. Verify: open `https://<your-app>.vercel.app/api/health` (expects `{"ok":true}`), then the Currency page.

## Tests

`npm test` runs backend tests and frontend tests (Node's built-in test runner): GST maths, input validation, rate freshness, assistant search, API validation.

## Manual testing checklist

- GST: add 5/18/40% and old 12/28%; remove GST (₹1,180 at 18% → ₹1,000); custom 2.5%; intra (CGST+SGST) vs inter (IGST); decimals; zero; empty, negative and text input.
- Currency: USD→INR, INR→USD, EUR→INR, swap, search, favourites, 7/30-day chart, past-date lookup, refresh; turn off Wi-Fi and refresh (saved-copy warning).
- Assistant: GST, CGST, IGST, HSN, compound interest, exchange rate, CGST vs SGST, Hindi toggle, related terms, an unknown query.
- App: 360px mobile width (no sideways scroll), light/dark/system, history survives reload, offline after one full visit, install prompt (Settings → Install app).

## Things to know

- **GST rates:** since 22 September 2025 most goods and services use 5% or 18%, with 40% for specified items. 12% and 28% remain in the calculator only as "(old)" for older invoices. Confirm item rates on gst.gov.in or cbic-gst.gov.in.
- **Glossary dates:** the "last reviewed" month on each definition is when it was written. Re-check against official sources before relying on it, especially thresholds and due dates (the entries avoid quoting them).
- **Money maths:** amounts are integer paise (BigInt) and rates are basis points; rounding happens once, half-up, at the end. CGST + SGST always equals the total GST exactly (an odd paisa goes to SGST).
- **Dependencies:** React Hook Form was left out because the forms are small and validated by the tested functions in `gstCalculator.js`. Zod is used on the backend and to safely read saved browser data.
- **Future:** MongoDB can replace `historyService.js`; an AI provider can sit beside `assistantSearch.js` with the same `(query) → results` shape.
