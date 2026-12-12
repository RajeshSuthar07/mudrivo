import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import AppLayout from './layouts/AppLayout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import { Spinner } from './components/ui.jsx';

// Pages other than Home load on demand to keep the first download small.
const loaders = {
  gst: () => import('./pages/GstCalculatorPage.jsx'),
  currency: () => import('./pages/CurrencyPage.jsx'),
  assistant: () => import('./pages/AssistantPage.jsx'),
  history: () => import('./pages/HistoryPage.jsx'),
  guide: () => import('./pages/GstGuidePage.jsx'),
  settings: () => import('./pages/SettingsPage.jsx'),
  about: () => import('./pages/AboutPage.jsx'),
  notFound: () => import('./pages/NotFound.jsx'),
};
const GstCalculatorPage = lazy(loaders.gst);
const CurrencyPage = lazy(loaders.currency);
const AssistantPage = lazy(loaders.assistant);
const HistoryPage = lazy(loaders.history);
const GstGuidePage = lazy(loaders.guide);
const SettingsPage = lazy(loaders.settings);
const AboutPage = lazy(loaders.about);
const NotFound = lazy(loaders.notFound);

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// After the first screen is ready, quietly download the other pages so the service worker
// can cache them. This is what makes every page work offline after the first visit.
function usePrefetchPages() {
  useEffect(() => {
    const run = () => Object.values(loaders).forEach((load) => load().catch(() => {}));
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(run, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(run, 2000);
    return () => clearTimeout(id);
  }, []);
}

export default function App() {
  usePrefetchPages();
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<div className="p-6"><Spinner /></div>}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="gst" element={<GstCalculatorPage />} />
            <Route path="currency" element={<CurrencyPage />} />
            <Route path="assistant" element={<AssistantPage />} />
            <Route path="history" element={<HistoryPage />} />
            <Route path="guide" element={<GstGuidePage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
