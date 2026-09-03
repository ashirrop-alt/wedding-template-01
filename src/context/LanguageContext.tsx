import { createContext, useContext, useState, ReactNode } from 'react';
import { eventConfig, type Lang } from '@/data/eventConfig';

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  dir: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(eventConfig.defaultLanguage);
  const dir: 'ltr' | 'rtl' = lang === 'ur' ? 'rtl' : 'ltr';
  return (
    <LanguageContext.Provider value={{ lang, setLang, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}

// Helper to pick the right string from a localized object
export function t(text: { en: string; ur: string; roman_ur: string }, lang: Lang): string {
  return text[lang];
}
