import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

// The site is English-only for now. The Urdu content is kept in the data files;
// set this to true (and restore the switcher in Navbar.jsx) to re-enable it.
const URDU_ENABLED = false;

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    if (!URDU_ENABLED) return 'en';
    return localStorage.getItem('attar_lang') || 'en';
  });

  const isRTL = language === 'ur';
  const dir = isRTL ? 'rtl' : 'ltr';

  useEffect(() => {
    localStorage.setItem('attar_lang', language);
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', language);
  }, [language, dir]);

  const toggleLanguage = () => {
    if (!URDU_ENABLED) return;
    setLanguageState((prev) => (prev === 'en' ? 'ur' : 'en'));
  };

  const setLanguage = (lang) => {
    if (lang === 'en' || (URDU_ENABLED && lang === 'ur')) {
      setLanguageState(lang);
    }
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, isRTL, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
