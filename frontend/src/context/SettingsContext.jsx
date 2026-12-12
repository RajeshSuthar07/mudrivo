import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { z } from 'zod';
import { readJson, writeJson, removeKey } from '../utils/storage.js';
import { CURRENCIES } from '../data/currencies.js';

const KEY = 'mudrivo.settings.v1';
const codes = CURRENCIES.map((c) => c.code);

export const DEFAULT_SETTINGS = {
  theme: 'system',
  defaultCurrency: 'INR',
  defaultGstRate: '18',
  language: 'en',
  favourites: ['USD', 'EUR', 'GBP', 'AED'],
};

// .catch() gives each field a safe default if saved data is missing or edited by hand.
const schema = z.object({
  theme: z.enum(['light', 'dark', 'system']).catch(DEFAULT_SETTINGS.theme),
  defaultCurrency: z.string().refine((v) => codes.includes(v)).catch(DEFAULT_SETTINGS.defaultCurrency),
  defaultGstRate: z.enum(['0', '5', '12', '18', '28', '40']).catch(DEFAULT_SETTINGS.defaultGstRate),
  language: z.enum(['en', 'hi']).catch(DEFAULT_SETTINGS.language),
  favourites: z.array(z.string().refine((v) => codes.includes(v))).catch(DEFAULT_SETTINGS.favourites),
});

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => schema.parse(readJson(KEY, {})));

  useEffect(() => {
    writeJson(KEY, settings);
  }, [settings]);

  // Apply light/dark. "system" follows the device and updates live.
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = settings.theme === 'dark' || (settings.theme === 'system' && media.matches);
      document.documentElement.classList.toggle('dark', dark);
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0E1726' : '#173D72');
    };
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [settings.theme]);

  useEffect(() => {
    document.documentElement.lang = settings.language === 'hi' ? 'hi' : 'en';
  }, [settings.language]);

  const update = useCallback((patch) => setSettings((s) => ({ ...s, ...patch })), []);

  const toggleFavourite = useCallback((code) => {
    setSettings((s) => ({
      ...s,
      favourites: s.favourites.includes(code) ? s.favourites.filter((c) => c !== code) : [...s.favourites, code],
    }));
  }, []);

  const reset = useCallback(() => {
    removeKey(KEY);
    setSettings({ ...DEFAULT_SETTINGS });
  }, []);

  const value = useMemo(() => ({ settings, update, toggleFavourite, reset }), [settings, update, toggleFavourite, reset]);
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export const useSettings = () => {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside SettingsProvider');
  return ctx;
};
