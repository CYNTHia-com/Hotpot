import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { Lang, TRANSLATIONS } from '../lib/translations';

interface I18nValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** Translate a key for the current language, falling back to English then the fallback/key. */
  t: (key: string, fallback?: string) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');

  const t = useCallback(
    (key: string, fallback?: string) =>
      TRANSLATIONS[lang][key] ?? TRANSLATIONS.en[key] ?? fallback ?? key,
    [lang],
  );

  const value = useMemo<I18nValue>(() => ({ lang, setLang, t }), [lang, t]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within an I18nProvider');
  return ctx;
}
