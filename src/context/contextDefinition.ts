import { createContext } from 'react';
import type { Language, Theme } from './translations';

export interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  theme: Theme;
  toggleTheme: () => void;
  t: (key: string) => string;
}

export const AppContext = createContext<AppContextType | null>(null);
