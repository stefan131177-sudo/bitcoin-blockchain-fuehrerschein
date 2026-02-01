"use client";

import { useEffect, useState } from "react";
import type { Lang } from "./i18n";

const LANG_KEY = "lang";
const LANG_EVENT = "bbf_lang_changed";

export function useLang() {
  const [lang, setLangState] = useState<Lang>("de");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // initial load
    const saved = localStorage.getItem(LANG_KEY);
    const initial: Lang = saved === "en" || saved === "de" ? saved : "de";
    setLangState(initial);
    setReady(true);

    // same-tab updates (our custom event)
    const onLangChanged = () => {
      const s = localStorage.getItem(LANG_KEY);
      const next: Lang = s === "en" || s === "de" ? s : "de";
      setLangState(next);
    };

    // cross-tab updates (native storage event)
    const onStorage = (e: StorageEvent) => {
      if (e.key !== LANG_KEY) return;
      const next: Lang = e.newValue === "en" || e.newValue === "de" ? e.newValue : "de";
      setLangState(next);
    };

    window.addEventListener(LANG_EVENT, onLangChanged);
    window.addEventListener("storage", onStorage);

    return () => {
      window.removeEventListener(LANG_EVENT, onLangChanged);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  function setLang(next: Lang) {
    localStorage.setItem(LANG_KEY, next);
    setLangState(next);
    // notify all components in the same tab
    window.dispatchEvent(new Event(LANG_EVENT));
  }

  return { lang, setLang, ready };
}
