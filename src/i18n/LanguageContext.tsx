import React, { createContext, useContext, useEffect, useState, useMemo, useCallback } from 'react';
import type { Language, Translations } from './types';
import { translations } from './translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: Translations;
  isWarping: boolean;
  targetLanguage: Language | null;
  triggerLanguageWarp: (targetLang: Language) => void;
  completeSingularity: () => void;
  completeWarp: () => void;
}

const STORAGE_KEY = 'portfolio_language';

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'pt';

  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === 'pt' || stored === 'en') {
    return stored;
  }

  // Detect browser language
  const browserLang = navigator.language?.toLowerCase() || '';
  if (browserLang.startsWith('en')) {
    return 'en';
  }

  return 'pt';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);
  const [isWarping, setIsWarping] = useState<boolean>(false);
  const [targetLanguage, setTargetLanguage] = useState<Language | null>(null);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore localStorage errors (e.g., private mode)
    }
  }, []);

  const triggerLanguageWarp = useCallback((targetLang: Language) => {
    if (targetLang === language || isWarping) return;
    setTargetLanguage(targetLang);
    setIsWarping(true);
  }, [language, isWarping]);

  const toggleLanguage = useCallback(() => {
    const nextLang = language === 'pt' ? 'en' : 'pt';
    triggerLanguageWarp(nextLang);
  }, [language, triggerLanguageWarp]);

  const completeSingularity = useCallback(() => {
    if (targetLanguage) {
      setLanguage(targetLanguage);
    }
    // Return to initial screen as requested
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [targetLanguage, setLanguage]);

  const completeWarp = useCallback(() => {
    setIsWarping(false);
    setTargetLanguage(null);
  }, []);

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
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t: translations[language],
      isWarping,
      targetLanguage,
      triggerLanguageWarp,
      completeSingularity,
      completeWarp,
    }),
    [language, setLanguage, toggleLanguage, isWarping, targetLanguage, triggerLanguageWarp, completeSingularity, completeWarp]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
