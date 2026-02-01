"use client";

import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/i18n/useLang";

export default function Footer() {
  const { lang, ready } = useLang();
  if (!ready) return null;

  return (
    <footer className="mt-24 border-t border-white/10 bg-black/40">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Brand */}
          <div className="space-y-3">
            {/* Optional Logo */}
            {/* 
            <Image
              src="/brand/mcn-logo.png"
              alt="MCN Logo"
              width={48}
              height={48}
              className="opacity-90"
            />
            */}

            <div className="text-lg font-semibold tracking-tight">
              Bitcoin & Blockchain
              <span className="text-btc-orange"> Führerschein</span>
            </div>

            <p className="text-sm text-white/70 max-w-sm">
              {lang === "de"
                ? "Ein kompakter Online-Kurs zur Vermittlung fundierter Grundlagen zu Bitcoin und Blockchain-Technologie."
                : "A compact online course conveying solid fundamentals of Bitcoin and blockchain technology."}
            </p>

            <div className="text-xs text-white/50">
              © {new Date().getFullYear()} Mindset Cashflow Network (MCN)
            </div>
          </div>

          {/* Legal */}
          <div className="space-y-3">
            <div className="text-sm font-semibold text-white">
              {lang === "de" ? "Rechtliches" : "Legal"}
            </div>

            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/impressum"
                  className="text-white/70 hover:text-white transition"
                >
                  {lang === "de" ? "Impressum" : "Imprint"}
                </Link>
              </li>

              <li>
                <Link
                  href="/datenschutz"
                  className="text-white/70 hover:text-white transition"
                >
                  {lang === "de" ? "Datenschutz" : "Privacy Policy"}
                </Link>
              </li>

              <li>
                <Link
                  href="/disclaimer"
                  className="text-white/70 hover:text-white transition"
                >
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div className="space-y-4">
            <div className="text-sm font-semibold text-white">
              {lang === "de" ? "Community" : "Community"}
            </div>

            <p className="text-sm text-white/70">
              {lang === "de"
                ? "Bleibe informiert und tausche dich mit der Community aus."
                : "Stay informed and connect with the community."}
            </p>

            <a
              href="https://t.me/MindsetCashflowNetworkmarketing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-btc-orange text-btc-black font-semibold hover:opacity-90 transition"
            >
              {lang === "de"
                ? "Telegram-Kanal beitreten"
                : "Join our Telegram"}
            </a>
          </div>
        </div>

        {/* Bottom line */}
        <div className="mt-10 pt-6 border-t border-white/10 text-xs text-white/50 flex flex-col md:flex-row gap-2 md:gap-4 md:items-center md:justify-between">
          <div>
            {lang === "de"
              ? "Kein Finanz-, Anlage-, Steuer- oder Rechtsberatungsangebot."
              : "No financial, investment, tax, or legal advice."}
          </div>

          <div className="flex gap-4">
            <Link href="/course" className="hover:text-white transition">
              {lang === "de" ? "Kurs" : "Course"}
            </Link>
            <Link href="/verify" className="hover:text-white transition">
              Verify
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
