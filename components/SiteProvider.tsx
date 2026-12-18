"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { Lang } from "@/lib/i18n";
import { soundscape } from "@/lib/soundscape";

interface SiteContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  soundOn: boolean;
  toggleSound: () => Promise<void>;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("es");
  const [soundOn, setSoundOn] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggleSound = useCallback(async () => {
    const next = await soundscape.toggle();
    setSoundOn(next);
  }, []);

  return (
    <SiteContext.Provider
      value={{
        lang,
        setLang,
        soundOn,
        toggleSound,
        searchOpen,
        setSearchOpen,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSite must be used inside SiteProvider");
  }
  return ctx;
}
