"use client";
import Image from "next/image";
import Link from "next/link";
import { t } from "@/i18n/i18n";
import { useLang } from "@/i18n/useLang";

const TELEGRAM = "https://t.me/MindsetCashflowNetworkmarketing";

export default function Header() {
  const { lang, setLang, ready } = useLang();

  // optional: verhindert jeden Hydration-Warn komplett
  if (!ready) {
    return (
      <header className="w-full border-b border-btc-gray bg-btc-black/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Image src="/brand/mcn-logo.png" alt="MCN" width={36} height={36} />
            <span className="font-semibold">Bitcoin & Blockchain Führerschein</span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={TELEGRAM}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex px-3 py-2 rounded-lg bg-btc-orange text-btc-black font-semibold text-sm"
            >
              Telegram-Kanal beitreten
            </a>
            <div className="flex items-center gap-1 border border-btc-gray rounded-lg overflow-hidden">
              <button className="px-3 py-2 text-xs bg-btc-dark">DE</button>
              <button className="px-3 py-2 text-xs">EN</button>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="w-full border-b border-btc-gray bg-btc-black/80 backdrop-blur sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/brand/mcn-logo.png" alt="MCN" width={36} height={36} />
          <span className="font-semibold">{t("app.title", lang)}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/">{t("nav.home", lang)}</Link>
          <Link href="/course">{t("nav.course", lang)}</Link>
          <Link href="/progress">{t("nav.progress", lang)}</Link>
          <Link href="/certificate">{t("nav.certificate", lang)}</Link>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={TELEGRAM}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex px-3 py-2 rounded-lg bg-btc-orange text-btc-black font-semibold text-sm"
          >
            {t("cta.telegram", lang)}
          </a>

          <div className="flex items-center gap-1 border border-btc-gray rounded-lg overflow-hidden">
            <button
              onClick={() => setLang("de")}
              className={`px-3 py-2 text-xs ${lang === "de" ? "bg-btc-dark" : ""}`}
            >
              DE
            </button>
            <button
              onClick={() => setLang("en")}
              className={`px-3 py-2 text-xs ${lang === "en" ? "bg-btc-dark" : ""}`}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
