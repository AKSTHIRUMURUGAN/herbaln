"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export type Language = "en" | "ta";

const STORAGE_KEY = "herbaln-lang";

interface LanguageContextValue {
  lang: Language;
  setLang: (next: Language) => void;
  hasChosenLanguage: boolean;
  chooseLanguage: (next: Language) => void;
  hydrated: boolean;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  hasChosenLanguage: false,
  chooseLanguage: () => {},
  hydrated: false,
});

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("en");
  const [hasChosenLanguage, setHasChosenLanguage] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "ta" || saved === "en") {
        setLangState(saved);
        setHasChosenLanguage(true);
        document.documentElement.lang = saved;
        document.documentElement.setAttribute("translate", "no");
      }
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    setHasChosenLanguage(true);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
      document.documentElement.setAttribute("translate", "no");
    }
  }, []);

  const chooseLanguage = useCallback(
    (next: Language) => {
      setLang(next);
    },
    [setLang]
  );

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, hasChosenLanguage, chooseLanguage, hydrated }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
