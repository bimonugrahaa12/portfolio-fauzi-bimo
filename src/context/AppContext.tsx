import React, { useState, useEffect } from 'react';
import { translations, type Language, type Theme } from './translations';
import { AppContext } from './contextDefinition';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('fbn_lang');
    return (saved === 'en' || saved === 'id') ? saved : 'id';
  });

  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = localStorage.getItem('fbn_theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('fbn_theme', theme);
  }, [theme]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('fbn_lang', lang);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'id' ? 'en' : 'id');
  };

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const t = (key: string): string => {
    return (translations[language] as any)[key] || (translations['id'] as any)[key] || key;
  };

  return (
    <AppContext.Provider value={{ language, setLanguage, toggleLanguage, theme, toggleTheme, t }}>
      {children}
    </AppContext.Provider>
  );
};
