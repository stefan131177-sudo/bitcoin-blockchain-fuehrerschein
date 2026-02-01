import de from "./de.json";
import en from "./en.json";

export type Lang = "de" | "en";

const dict = { de, en } as const;

type DeKeys = keyof typeof de;

export function t(key: DeKeys, lang: Lang): string {
  const table = dict[lang] as Record<string, string>;
  return table[key] ?? (de as Record<string, string>)[key] ?? String(key);
}

/**
 * Optional helper (nicht mehr nötig, weil wir useLang() nutzen).
 * Kannst du später entfernen, aber es schadet nicht.
 */
export function getLangFallback(): Lang {
  return "de";
}
