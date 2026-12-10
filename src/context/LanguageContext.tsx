import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { PORTFOLIO_CONTENT } from '../data/portfolioContent';
import type { Language, PortfolioContent } from '../types/portfolio';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  content: PortfolioContent;
}

const STORAGE_KEY = 'tk-lang';

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return 'cs';
  }

  const urlParams = new URLSearchParams(window.location.search);
  const queryLang = urlParams.get('lang');
  if (queryLang === 'en' || queryLang === 'cs') {
    return queryLang;
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'cs') {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }

  return 'cs';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  const setLanguage = (nextLang: Language) => {
    setLanguageState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage access errors
    }
  };

  const content = PORTFOLIO_CONTENT[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = content.meta.title;

    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) {
      descriptionMeta.setAttribute('content', content.meta.description);
    }
  }, [language, content.meta.title, content.meta.description]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, content }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
