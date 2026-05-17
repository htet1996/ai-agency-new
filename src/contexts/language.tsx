"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { Lang, T, getT } from "@/lib/translations";

interface LangContextValue {
  lang: Lang;
  t: T;
  toggle: () => void;
}

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const toggle = useCallback(() => {
    setLang((prev) => (prev === "en" ? "my" : "en"));
  }, []);
  const t = getT(lang);
  return (
    <LangContext.Provider value={{ lang, t, toggle }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}
