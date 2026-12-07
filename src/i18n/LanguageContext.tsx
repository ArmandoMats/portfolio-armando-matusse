import { useEffect, useState, useMemo, useCallback, type ReactNode } from 'react';
import type { Language } from './types';
import { translations } from './translations';
import { LanguageContext } from './useLanguage';

const STORAGE_KEY = 'portfolio_language';

function getInitialLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'pt' || stored === 'en') return stored;
  } catch {
    // Browser preferences still work when storage is unavailable.
  }
  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'pt';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  const setLanguage = useCallback((lang: Language) => {
    if (lang === language) return;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Apply the selection without reloading if the browser blocks storage.
      setLanguageState(lang);
      return;
    }
    window.location.reload();
  }, [language]);

  useEffect(() => {
    // Update HTML lang attribute
    document.documentElement.lang = language;

    // Update document title
    document.title = translations[language].meta.title;

    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', translations[language].meta.description);
  }, [language]);

  const value = useMemo(
    () => ({ language, setLanguage, t: translations[language] }),
    [language, setLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
