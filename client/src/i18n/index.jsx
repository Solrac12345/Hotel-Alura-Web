import { createContext, useContext, useState, useCallback } from 'react';
import es from './es.json';
import en from './en.json';
import fr from './fr.json';

const translations = { es, en, fr };

const LANG_LOCALES = { es: 'es-ES', en: 'en-US', fr: 'fr-FR' };

const LanguageContext = createContext(null);

function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => localStorage.getItem('lang') || 'es');

  const setLang = useCallback((newLang) => {
    localStorage.setItem('lang', newLang);
    setLangState(newLang);
  }, []);

  const t = useCallback((key) => {
    const value = getNestedValue(translations[lang], key);
    return value !== undefined ? value : key;
  }, [lang]);

  const locale = LANG_LOCALES[lang] || 'es-ES';

  return (
    <LanguageContext.Provider value={{ t, lang, setLang, locale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useTranslation() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useTranslation must be used within LanguageProvider');
  return ctx;
}
