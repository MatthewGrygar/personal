"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "cs" | "en";

const DESCRIPTION: Record<Lang, string> = {
  cs: "Matthew Grygar, Praha. IT Service & Operations v bankách a státní správě: Major Incident Management, změny, SLA a IAM. Otevřený rolím Service Owner.",
  en: "Matthew Grygar, Prague. IT Service & Operations in banking and eGovernment: Major Incident Management, change, SLAs and IAM. Open to Service Owner roles.",
};

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "cs", setLang: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  // null until mounted: the boot script in layout already set <html class="en">, and we must not
  // overwrite it (or the stored choice) with the server default before reading it back.
  const [lang, setLang] = useState<Lang | null>(null);

  useEffect(() => {
    setLang(document.documentElement.classList.contains("en") ? "en" : "cs");
  }, []);

  useEffect(() => {
    if (!lang) return;
    const html = document.documentElement;
    html.classList.toggle("en", lang === "en");
    html.lang = lang;
    const applyMeta = () => document.querySelector('meta[name="description"]')?.setAttribute("content", DESCRIPTION[lang]);
    applyMeta();
    try {
      localStorage.setItem("mg-lang", lang);
    } catch {}
    // Next.js streams metadata in after hydration and would reset the description to the Czech default.
    const mo = new MutationObserver(applyMeta);
    mo.observe(document.head, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, [lang]);

  return <LangContext.Provider value={{ lang: lang ?? "cs", setLang }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
