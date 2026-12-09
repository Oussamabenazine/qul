import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type Lang = "en" | "ar";

interface LangContextValue {
  lang: Lang;
  isRtl: boolean;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
}

const LangContext = createContext<LangContextValue>({
  lang: "en",
  isRtl: false,
  setLang: () => {},
  toggleLang: () => {},
});

const STORAGE_KEY = "qul_lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === "undefined") return "en";
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "ar" ? "ar" : "en";
  });

  useEffect(() => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const setLang = (l: Lang) => setLangState(l);
  const toggleLang = () => setLangState((prev) => (prev === "en" ? "ar" : "en"));

  return (
    <LangContext.Provider value={{ lang, isRtl: lang === "ar", setLang, toggleLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

/**
 * Highlights a classical Arabic tajweed term cleanly.
 * - In English (LTR): displays both the Arabic term and its transliteration/gloss in a subtle highlighted chip.
 * - In Arabic (RTL): displays the Arabic term with scholarly emphasis and zero English clutter.
 */
export function ArabicTerm({
  ar,
  en,
  inverted = false,
  className,
}: {
  ar: string;
  en?: string;
  inverted?: boolean;
  className?: string;
}) {
  const { lang } = useLang();

  if (lang === "ar") {
    return (
      <span
        dir="rtl"
        lang="ar"
        className={cn(
          "inline-flex items-baseline font-arabic font-bold px-1.5 py-0.5 rounded-md mx-0.5",
          inverted
            ? "bg-primary-foreground/15 text-accent-on-dark"
            : "bg-primary/10 text-primary",
          className,
        )}
      >
        {ar}
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-1 px-1.5 py-0.5 rounded-md align-baseline mx-0.5",
        inverted
          ? "bg-primary-foreground/15 text-primary-foreground"
          : "bg-primary/10 text-primary",
        className,
      )}
    >
      <span dir="rtl" lang="ar" className="font-arabic text-[1.15em] leading-none font-bold">
        {ar}
      </span>
      {en && <span className="text-[0.82em] font-semibold opacity-90">{en}</span>}
    </span>
  );
}
