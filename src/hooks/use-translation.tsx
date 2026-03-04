'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, translations } from '@/lib/translations';

type LanguageContextType = {
  lang: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations['vi'];
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Start with a stable default value that matches the server
  const [lang, setLang] = useState<Language>('vi');

  useEffect(() => {
    // Only access localStorage after mount to avoid hydration mismatch
    const saved = localStorage.getItem('app_lang') as Language;
    if (saved && (saved === 'vi' || saved === 'zh' || saved === 'en')) {
      setLang(saved);
    }
  }, []);

  const setLanguage = (newLang: Language) => {
    setLang(newLang);
    localStorage.setItem('app_lang', newLang);
  };

  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return { 
    t: context.t, 
    lang: context.lang, 
    toggleLanguage: context.setLanguage 
  };
}
