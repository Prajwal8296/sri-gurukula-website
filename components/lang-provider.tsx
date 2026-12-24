"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { NAV_KANNADA, UI_STRINGS, type Lang, type UiKey } from "@/lib/i18n";

type LangContextValue = {
  lang: Lang;
  toggle: () => void;
  navLabel: (label: string, href: string) => string;
  t: (key: UiKey) => string;
};

const LangContext = createContext<LangContextValue>({
  lang: "en",
  toggle: () => {},
  navLabel: (label) => label,
  t: (key) => UI_STRINGS.en[key],
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("gurukula-lang");
    if (saved === "kn" || saved === "en") {
      setLang(saved);
      document.documentElement.lang = saved === "kn" ? "kn" : "en";
    }
  }, []);

  const toggle = () => {
    setLang((prev) => {
      const next: Lang = prev === "en" ? "kn" : "en";
      window.localStorage.setItem("gurukula-lang", next);
      document.documentElement.lang = next;
      return next;
    });
  };

  const value: LangContextValue = {
    lang,
    toggle,
    navLabel: (label, href) => (lang === "kn" ? NAV_KANNADA[href] ?? label : label),
    t: (key) => UI_STRINGS[lang][key],
  };

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
