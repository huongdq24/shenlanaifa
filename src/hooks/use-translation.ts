
'use client';

import { useState, useEffect } from 'react';
import { Language, translations } from '@/lib/translations';

export function useTranslation() {
  const [lang, setLang] = useState<Language>('vi');

  useEffect(() => {
    const saved = localStorage.getItem('app_lang') as Language;
    if (saved && (saved === 'vi' || saved === 'zh')) {
      setLang(saved);
    }
  }, []);

  const toggleLanguage = (newLang: Language) => {
    setLang(newLang);
    localStorage.setItem('app_lang', newLang);
  };

  const t = translations[lang];

  return { t, lang, toggleLanguage };
}
