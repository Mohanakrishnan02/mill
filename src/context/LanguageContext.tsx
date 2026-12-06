"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "ta";

const STORAGE_KEY = "krm_lang_v1";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  /** Pick text for the active language only */
  t: (pair: { en: string; ta: string }) => string;
  /** Active language text (+ font hint). Prefer `t()` for simple strings. */
  pair: (p: { en: string; ta: string }) => { primary: string; secondary: string; primaryIsTa: boolean };
  isTa: boolean;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readStoredLang(): Lang {
  if (typeof window === "undefined") return "en";
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === "ta" || v === "en") return v;
  } catch {
    /* ignore */
  }
  return "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLangState(readStoredLang());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
    document.documentElement.lang = lang === "ta" ? "ta-IN" : "en-IN";
  }, [lang, ready]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);
  const toggleLang = useCallback(
    () => setLangState((prev) => (prev === "en" ? "ta" : "en")),
    []
  );

  const value = useMemo<LanguageContextValue>(() => {
    const t = (pair: { en: string; ta: string }) => (lang === "ta" ? pair.ta : pair.en);
    const pair = (p: { en: string; ta: string }) =>
      lang === "ta"
        ? { primary: p.ta, secondary: p.en, primaryIsTa: true }
        : { primary: p.en, secondary: p.ta, primaryIsTa: false };
    return { lang, setLang, toggleLang, t, pair, isTa: lang === "ta" };
  }, [lang, setLang, toggleLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
