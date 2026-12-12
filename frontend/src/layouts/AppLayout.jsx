import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Home, Calculator, ArrowLeftRight, MessageCircleQuestion, MoreHorizontal, History, BookOpen, Settings, Info, Sun, Moon } from 'lucide-react';
import { Logo } from '../components/Logo.jsx';
import { useSettings } from '../context/SettingsContext.jsx';

const MAIN = [
  { to: '/', label: 'Home', Icon: Home, end: true },
  { to: '/gst', label: 'GST', Icon: Calculator },
  { to: '/currency', label: 'Currency', Icon: ArrowLeftRight },
  { to: '/assistant', label: 'Assistant', Icon: MessageCircleQuestion },
];
const MORE = [
  { to: '/history', label: 'History', Icon: History },
  { to: '/guide', label: 'GST Guide', Icon: BookOpen },
  { to: '/settings', label: 'Settings', Icon: Settings },
  { to: '/about', label: 'About', Icon: Info },
];

const desktopLink = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium ${isActive ? 'bg-white/15 text-white' : 'text-white/80 hover:bg-white/10 hover:text-white'}`;

const mobileLink = ({ isActive }) =>
  `flex min-h-[56px] flex-1 flex-col items-center justify-center gap-0.5 text-xs font-medium ${isActive ? 'text-navy dark:text-mint' : 'text-slate-600 dark:text-slate-400'}`;

function ThemeButton() {
  const { settings, update } = useSettings();
  const isDark = document.documentElement.classList.contains('dark');
  const next = isDark ? 'light' : 'dark';
  return (
    <button type="button" className="rounded-md p-2 text-white/90 hover:bg-white/10" aria-label={`Switch to ${next} mode`} onClick={() => update({ theme: next })} data-theme={settings.theme}>
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}

export default function AppLayout() {
  const [moreOpen, setMoreOpen] = useState(false);
  const { pathname } = useLocation();
  const moreActive = MORE.some((m) => pathname.startsWith(m.to));

  return (
    <div className="flex min-h-screen flex-col pb-[72px] md:pb-0">
      <header className="sticky top-0 z-30 bg-navy text-white" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
          <NavLink to="/" aria-label="Mudrivo home" className="shrink-0">
            <Logo />
          </NavLink>
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {[...MAIN, ...MORE].map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} className={desktopLink}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <ThemeButton />
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">
        <Outlet />
      </main>

      <footer className="mx-auto hidden w-full max-w-5xl px-4 pb-6 text-xs muted md:block">
        Mudrivo is for general information only. GST rules change: confirm on{' '}
        <a className="underline" href="https://www.gst.gov.in/" target="_blank" rel="noreferrer">gst.gov.in</a>. Exchange rates are indicative.
      </footer>

      {/* Mobile bottom navigation */}
      <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white md:hidden dark:border-night-line dark:bg-night-card" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        {moreOpen && (
          <div className="grid grid-cols-2 gap-2 border-b border-slate-200 p-3 dark:border-night-line">
            {MORE.map(({ to, label, Icon }) => (
              <NavLink key={to} to={to} onClick={() => setMoreOpen(false)} className="btn-secondary justify-start">
                <Icon className="h-4 w-4" aria-hidden="true" /> {label}
              </NavLink>
            ))}
          </div>
        )}
        <div className="flex">
          {MAIN.map(({ to, label, Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={mobileLink} onClick={() => setMoreOpen(false)}>
              <Icon className="h-5 w-5" aria-hidden="true" /> {label}
            </NavLink>
          ))}
          <button type="button" onClick={() => setMoreOpen((o) => !o)} aria-expanded={moreOpen} className={`flex min-h-[56px] flex-1 flex-col items-center justify-center gap-0.5 text-xs font-medium ${moreActive || moreOpen ? 'text-navy dark:text-mint' : 'text-slate-600 dark:text-slate-400'}`}>
            <MoreHorizontal className="h-5 w-5" aria-hidden="true" /> More
          </button>
        </div>
      </nav>
    </div>
  );
}
