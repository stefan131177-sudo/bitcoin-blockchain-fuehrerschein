export type QuizOption = { id: "A" | "B" | "C" | "D"; text: { de: string; en: string } };
export type QuizQuestion = {
  question: { de: string; en: string };
  options: QuizOption[];
  correctId: "A" | "B" | "C" | "D";
  explanation: { de: string; en: string };
};

export type Lesson = {
  id: number;
  title: { de: string; en: string };
  explanation: { de: string; en: string };
  whyImportant: { de: string; en: string };
  summary: { de: string; en: string };
  quiz: QuizQuestion[];
};

export const lessons: Lesson[] = [
  {
    id: 1,
    title: { de: "Was ist Geld?", en: "What Is Money?" },
    explanation: {
      de: "Geld ist ein gesellschaftliches Werkzeug zum Tausch von Wert. Es ersetzt den direkten Warentausch und macht Handel effizienter. Gutes Geld erfüllt drei Kernfunktionen: (1) Tauschmittel, (2) Recheneinheit und (3) Wertaufbewahrung. Je verlässlicher ein Geld diese Funktionen erfüllt, desto stabiler kann eine Wirtschaft arbeiten.",
      en: "Money is a social tool for exchanging value. It replaces barter and makes trade more efficient. Good money serves three core functions: (1) medium of exchange, (2) unit of account, and (3) store of value. The more reliably a money fulfills these roles, the more stable an economy can be."
    },
    whyImportant: {
      de: "Bitcoin wurde als Alternative zu Problemen klassischer Geldsysteme entwickelt. Wenn du verstehst, was Geld leisten soll, verstehst du besser, warum Bitcoin so konstruiert ist.",
      en: "Bitcoin was designed as an alternative to problems in traditional monetary systems. If you understand what money is supposed to do, you’ll better understand why Bitcoin is built the way it is."
    },
    summary: {
      de: "Geld ist ein Werkzeug für Werttransfer, Preisvergleich und Sparen – es basiert auf Vertrauen.",
      en: "Money is a tool for transferring value, comparing prices, and saving—it relies on trust."
    },
    quiz: [
      {
        question: { de: "Welche Funktion gehört NICHT zu den Kernfunktionen von Geld?", en: "Which is NOT a core function of money?" },
        options: [
          { id: "A", text: { de: "Tauschmittel", en: "Medium of exchange" } },
          { id: "B", text: { de: "Wertaufbewahrung", en: "Store of value" } },
          { id: "C", text: { de: "Recheneinheit", en: "Unit of account" } },
          { id: "D", text: { de: "Unterhaltung", en: "Entertainment" } }
        ],
        correctId: "D",
        explanation: { de: "Geld ist ein ökonomisches Werkzeug, keine Unterhaltungsfunktion.", en: "Money is an economic tool; entertainment is not one of its functions." }
      },
      {
        question: { de: "Warum ist Geld besser als direkter Warentausch?", en: "Why is money better than pure barter?" },
        options: [
          { id: "A", text: { de: "Weil es immer von Regierungen kommt", en: "Because it always comes from governments" } },
          { id: "B", text: { de: "Weil es den Tausch effizienter macht", en: "Because it makes exchange more efficient" } },
          { id: "C", text: { de: "Weil es Inflation garantiert", en: "Because it guarantees inflation" } },
          { id: "D", text: { de: "Weil es nur digital sein kann", en: "Because it can only be digital" } }
        ],
        correctId: "B",
        explanation: { de: "Geld vereinfacht Handel, weil du nicht exakt passende Tauschpartner brauchst.", en: "Money simplifies trade because you don’t need perfectly matching barter partners." }
      },
      {
        question: { de: "Welche Aussage passt am besten zur Recheneinheit?", en: "Which best describes the unit of account function?" },
        options: [
          { id: "A", text: { de: "Sie macht Preise vergleichbar", en: "It makes prices comparable" } },
          { id: "B", text: { de: "Sie verhindert Betrug", en: "It prevents fraud" } },
          { id: "C", text: { de: "Sie erhöht die Geldmenge", en: "It increases the money supply" } },
          { id: "D", text: { de: "Sie ersetzt Banken", en: "It replaces banks" } }
        ],
        correctId: "A",
        explanation: { de: "Als Recheneinheit ist Geld ein gemeinsamer Maßstab für Preise.", en: "As a unit of account, money provides a common measure for prices." }
      },
      {
        question: { de: "Worauf basiert Geld in der Praxis am häufigsten?", en: "In practice, what does money most often rely on?" },
        options: [
          { id: "A", text: { de: "Auf physikalischen Naturgesetzen", en: "On laws of physics" } },
          { id: "B", text: { de: "Auf Vertrauen in Akzeptanz", en: "On trust in acceptance" } },
          { id: "C", text: { de: "Auf Zufall", en: "On randomness" } },
          { id: "D", text: { de: "Auf Geheimhaltung", en: "On secrecy" } }
        ],
        correctId: "B",
        explanation: { de: "Geld funktioniert, weil Menschen erwarten, dass andere es akzeptieren.", en: "Money works because people expect others to accept it." }
      }
    ]
  },

  {
    id: 2,
    title: { de: "Warum Geld heute an Wert verliert", en: "Why Money Loses Value Today" },
    explanation: {
      de: "In modernen Fiat-Systemen kann die Geldmenge ausgeweitet werden – z. B. durch Zentralbanken. Wenn mehr Geld im Umlauf ist, ohne dass die Menge an Gütern/Leistung gleich stark wächst, sinkt die Kaufkraft einer Einheit. Das spürst du als steigende Preise oder als Gefühl, dass Sparen „weniger bringt“.",
      en: "In modern fiat systems, the money supply can be expanded—for example by central banks. If more money circulates without a similar growth in goods and productivity, the purchasing power of each unit tends to fall. You notice this as higher prices or the feeling that saving ‘doesn’t get you as far.’"
    },
    whyImportant: {
      de: "Bitcoin wurde mit begrenzter Gesamtmenge entwickelt. Wenn du verstehst, warum Fiat abwertet, verstehst du den Kernnutzen von knapper digitaler Werteinheit.",
      en: "Bitcoin was designed with a capped supply. If you understand why fiat can lose value, you’ll understand the key benefit of scarce digital value."
    },
    summary: {
      de: "Mehr Geldmenge bei begrenzten Gütern kann Kaufkraft senken.",
      en: "A growing money supply with limited goods can reduce purchasing power."
    },
    quiz: [
      {
        question: { de: "Was passiert tendenziell mit Kaufkraft, wenn die Geldmenge stark wächst?", en: "What tends to happen to purchasing power when the money supply grows a lot?" },
        options: [
          { id: "A", text: { de: "Sie steigt immer", en: "It always increases" } },
          { id: "B", text: { de: "Sie sinkt oft", en: "It often decreases" } },
          { id: "C", text: { de: "Sie wird irrelevant", en: "It becomes irrelevant" } },
          { id: "D", text: { de: "Sie verdoppelt sich", en: "It doubles" } }
        ],
        correctId: "B",
        explanation: { de: "Mehr Geld kann Preise treiben und damit die Kaufkraft senken.", en: "More money can push prices up and reduce purchasing power." }
      },
      {
        question: { de: "Wie heißt Geld, das nicht an Gold o. ä. gebunden ist?", en: "What is money called when it’s not backed by gold etc.?" },
        options: [
          { id: "A", text: { de: "Fiat-Geld", en: "Fiat money" } },
          { id: "B", text: { de: "Warengeld", en: "Commodity money" } },
          { id: "C", text: { de: "Spielgeld", en: "Play money" } },
          { id: "D", text: { de: "Privatgeld", en: "Private money" } }
        ],
        correctId: "A",
        explanation: { de: "Fiat-Geld basiert auf staatlicher Anerkennung, nicht auf Rohstoffdeckung.", en: "Fiat money is backed by government decree, not a commodity." }
      },
      {
        question: { de: "Was ist ein häufiger Effekt von Geldmengenausweitung?", en: "What is a common effect of money supply expansion?" },
        options: [
          { id: "A", text: { de: "Stabile Preise garantiert", en: "Guaranteed stable prices" } },
          { id: "B", text: { de: "Sinkende Preise immer", en: "Always falling prices" } },
          { id: "C", text: { de: "Preissteigerungen möglich", en: "Price increases are possible" } },
          { id: "D", text: { de: "Geld verschwindet", en: "Money disappears" } }
        ],
        correctId: "C",
        explanation: { de: "Mehr Geld kann Nachfrage und Preise erhöhen.", en: "More money can increase demand and prices." }
      },
      {
        question: { de: "Warum ist das für Sparer relevant?", en: "Why is this relevant for savers?" },
        options: [
          { id: "A", text: { de: "Weil Sparen immer verboten wird", en: "Because saving is always banned" } },
          { id: "B", text: { de: "Weil Kaufkraft von Ersparnissen sinken kann", en: "Because savings can lose purchasing power" } },
          { id: "C", text: { de: "Weil Bargeld immer knapp ist", en: "Because cash is always scarce" } },
          { id: "D", text: { de: "Weil Banken keine Rolle spielen", en: "Because banks play no role" } }
        ],
        correctId: "B",
        explanation: { de: "Wenn Preise steigen, kaufst du mit demselben Geld weniger.", en: "If prices rise, you can buy less with the same money." }
      }
    ]
  },

  {
    id: 3,
    title: { de: "Was ist Inflation?", en: "What Is Inflation?" },
    explanation: {
      de: "Inflation bedeutet, dass die durchschnittlichen Preise über Zeit steigen. Wichtig: Inflation ist nicht „Preise steigen bei einem Produkt“, sondern ein breiter Anstieg im Preisniveau. Ursachen können Geldmengenwachstum, Angebotsschocks oder starke Nachfrage sein. Für dich zählt: Deine Kaufkraft sinkt, wenn dein Einkommen nicht mithält.",
      en: "Inflation means average prices rise over time. Important: it’s not just one product getting more expensive—it’s a broad increase in the price level. Causes can include money supply growth, supply shocks, or high demand. What matters to you: your purchasing power falls if your income doesn’t keep up."
    },
    whyImportant: {
      de: "Bitcoin wird oft als Schutz gegen Inflation diskutiert, weil es knapp ist. Du brauchst ein sauberes Verständnis, um Fakten von Marketing zu trennen.",
      en: "Bitcoin is often discussed as an inflation hedge due to its scarcity. You need a clear understanding to separate facts from marketing."
    },
    summary: {
      de: "Inflation = breiter Preisniveauanstieg → sinkende Kaufkraft.",
      en: "Inflation = broad price-level increase → declining purchasing power."
    },
    quiz: [
      {
        question: { de: "Was beschreibt Inflation am besten?", en: "What best describes inflation?" },
        options: [
          { id: "A", text: { de: "Ein einzelnes Produkt wird teurer", en: "One product gets more expensive" } },
          { id: "B", text: { de: "Das allgemeine Preisniveau steigt", en: "The general price level rises" } },
          { id: "C", text: { de: "Geld wird illegal", en: "Money becomes illegal" } },
          { id: "D", text: { de: "Löhne steigen immer", en: "Wages always rise" } }
        ],
        correctId: "B",
        explanation: { de: "Inflation bezieht sich auf das breite Preisniveau, nicht auf Einzelfälle.", en: "Inflation is about the overall price level, not single items." }
      },
      {
        question: { de: "Was ist ein typischer Effekt von Inflation?", en: "What is a typical effect of inflation?" },
        options: [
          { id: "A", text: { de: "Kaufkraft steigt", en: "Purchasing power increases" } },
          { id: "B", text: { de: "Kaufkraft sinkt", en: "Purchasing power decreases" } },
          { id: "C", text: { de: "Zeit stoppt", en: "Time stops" } },
          { id: "D", text: { de: "Preise fallen immer", en: "Prices always fall" } }
        ],
        correctId: "B",
        explanation: { de: "Wenn Preise steigen, bekommst du für 1€ weniger.", en: "If prices rise, you get less for the same unit of money." }
      },
      {
        question: { de: "Welche Ursache kann Inflation auslösen?", en: "Which can cause inflation?" },
        options: [
          { id: "A", text: { de: "Mehr Geldmenge", en: "More money supply" } },
          { id: "B", text: { de: "Weniger Nachfrage", en: "Less demand" } },
          { id: "C", text: { de: "Mehr Wettbewerb", en: "More competition" } },
          { id: "D", text: { de: "Kostenlose Energie", en: "Free energy" } }
        ],
        correctId: "A",
        explanation: { de: "Mehr Geld kann zu höherer Nachfrage und steigenden Preisen führen.", en: "More money can raise demand and prices." }
      },
      {
        question: { de: "Warum betrifft Inflation besonders Sparer?", en: "Why does inflation especially affect savers?" },
        options: [
          { id: "A", text: { de: "Weil Sparen verboten ist", en: "Because saving is illegal" } },
          { id: "B", text: { de: "Weil Geld auf Konten an Kaufkraft verlieren kann", en: "Because money in accounts can lose purchasing power" } },
          { id: "C", text: { de: "Weil Preise dann egal sind", en: "Because prices don’t matter" } },
          { id: "D", text: { de: "Weil Einkommen automatisch steigt", en: "Because income automatically rises" } }
        ],
        correctId: "B",
        explanation: { de: "Wenn Zinsen niedriger sind als Inflation, wird Spargeld real weniger wert.", en: "If interest is lower than inflation, savings lose real value." }
      }
    ]
  },

  {
    id: 4,
    title: { de: "Digitale vs. physische Werte", en: "Digital vs. Physical Value" },
    explanation: {
      de: "Wert kann physisch (Gold, Immobilien) oder digital (Aktien, Daten, Kryptowährungen) sein. Physische Werte sind greifbar, aber oft schwer zu transportieren. Digitale Werte sind leicht übertragbar, brauchen aber Systeme zur Eigentumszuordnung. Bitcoin ist ein digitaler Wert, der Eigentum ohne zentrale Instanz abbilden kann.",
      en: "Value can be physical (gold, real estate) or digital (stocks, data, cryptocurrencies). Physical assets are tangible but often hard to move. Digital assets are easy to transfer but need systems to track ownership. Bitcoin is a digital asset that can represent ownership without a central authority."
    },
    whyImportant: {
      de: "Bitcoin ist nicht „nur Internetgeld“, sondern eine neue Form von digitalem Eigentum mit klaren Regeln.",
      en: "Bitcoin isn’t ‘just internet money’—it’s a new form of digital property with clear rules."
    },
    summary: {
      de: "Physisch = greifbar; digital = leicht übertragbar. Bitcoin ist digitales Eigentum ohne zentrale Instanz.",
      en: "Physical = tangible; digital = transferable. Bitcoin is digital ownership without a central authority."
    },
    quiz: [
      {
        question: { de: "Was ist ein Vorteil digitaler Werte?", en: "What is an advantage of digital assets?" },
        options: [
          { id: "A", text: { de: "Sie sind immer anonym", en: "They are always anonymous" } },
          { id: "B", text: { de: "Sie sind leicht übertragbar", en: "They are easy to transfer" } },
          { id: "C", text: { de: "Sie brauchen nie Regeln", en: "They never need rules" } },
          { id: "D", text: { de: "Sie können nicht gestohlen werden", en: "They cannot be stolen" } }
        ],
        correctId: "B",
        explanation: { de: "Digital lässt sich global schnell transferieren.", en: "Digital assets can be transferred quickly worldwide." }
      },
      {
        question: { de: "Was ist ein typisches Problem digitaler Werte ohne gutes System?", en: "What’s a typical problem for digital assets without a solid system?" },
        options: [
          { id: "A", text: { de: "Eigentum ist schwer nachweisbar", en: "Ownership is hard to prove" } },
          { id: "B", text: { de: "Sie werden automatisch physisch", en: "They automatically become physical" } },
          { id: "C", text: { de: "Sie sind immer teurer", en: "They are always more expensive" } },
          { id: "D", text: { de: "Sie brauchen Papier", en: "They require paper" } }
        ],
        correctId: "A",
        explanation: { de: "Digitales Eigentum braucht Regeln, wer was besitzt.", en: "Digital ownership needs rules for who owns what." }
      },
      {
        question: { de: "Welche Aussage trifft auf Bitcoin am besten zu?", en: "Which best describes Bitcoin?" },
        options: [
          { id: "A", text: { de: "Zentral verwaltete Datenbank", en: "A centrally managed database" } },
          { id: "B", text: { de: "Digitaler Wert mit dezentraler Eigentumszuordnung", en: "A digital asset with decentralized ownership tracking" } },
          { id: "C", text: { de: "Nur ein Computerspiel", en: "Just a computer game" } },
          { id: "D", text: { de: "Nur Bargeld im Internet", en: "Only cash on the internet" } }
        ],
        correctId: "B",
        explanation: { de: "Bitcoin bildet Besitz über ein dezentrales Netzwerk ab.", en: "Bitcoin tracks ownership via a decentralized network." }
      },
      {
        question: { de: "Was ist ein Nachteil physischer Werte?", en: "What is a disadvantage of physical assets?" },
        options: [
          { id: "A", text: { de: "Sie sind immer wertlos", en: "They are always worthless" } },
          { id: "B", text: { de: "Sie sind schwer zu transportieren", en: "They are hard to transport" } },
          { id: "C", text: { de: "Sie haben nie Nachfrage", en: "They never have demand" } },
          { id: "D", text: { de: "Sie sind immer digital", en: "They are always digital" } }
        ],
        correctId: "B",
        explanation: { de: "Gold/Immobilien sind nicht so leicht global transferierbar.", en: "Gold/real estate aren’t easily transferable globally." }
      }
    ]
  },

  {
    id: 5,
    title: { de: "Vertrauen und Geldsysteme", en: "Trust and Monetary Systems" },
    explanation: {
      de: "Geldsysteme funktionieren über Vertrauen: Vertrauen in den Emittenten (Staat/Zentralbank), in Banken, in Regeln und Durchsetzung. Wenn Vertrauen sinkt, suchen Menschen Alternativen (Fremdwährungen, Gold, Bitcoin). Bitcoin versucht, Vertrauen durch Mathematik, Transparenz und Regeln im Code zu ersetzen: „Don’t trust, verify.“",
      en: "Monetary systems run on trust: trust in the issuer (state/central bank), in banks, in rules and enforcement. When trust declines, people look for alternatives (foreign currencies, gold, Bitcoin). Bitcoin aims to replace trust with math, transparency, and rules in code: “Don’t trust, verify.”"
    },
    whyImportant: {
      de: "Das ist der mentale Schlüssel: Bitcoin ist weniger „neues Geld“ als eine neue Art, Vertrauen zu organisieren – ohne zentrale Instanz.",
      en: "This is the mental key: Bitcoin is less ‘new money’ and more a new way to organize trust—without a central authority."
    },
    summary: {
      de: "Klassisches Geld braucht Vertrauen in Institutionen; Bitcoin setzt auf überprüfbare Regeln.",
      en: "Traditional money relies on institutions; Bitcoin relies on verifiable rules."
    },
    quiz: [
      {
        question: { de: "Worauf basiert ein klassisches Fiat-Geldsystem hauptsächlich?", en: "What does a classic fiat system mainly rely on?" },
        options: [
          { id: "A", text: { de: "Vertrauen in Institutionen und Regeln", en: "Trust in institutions and rules" } },
          { id: "B", text: { de: "Zufällige Zahlen", en: "Random numbers" } },
          { id: "C", text: { de: "Edelsteine", en: "Gemstones" } },
          { id: "D", text: { de: "Nur auf Strom", en: "Only electricity" } }
        ],
        correctId: "A",
        explanation: { de: "Fiat basiert auf Akzeptanz und Vertrauen in Staat/Banken.", en: "Fiat depends on acceptance and trust in state/banks." }
      },
      {
        question: { de: "Was bedeutet „Don’t trust, verify“ im Bitcoin-Kontext?", en: "What does “Don’t trust, verify” mean in Bitcoin?" },
        options: [
          { id: "A", text: { de: "Man soll niemandem helfen", en: "You should help nobody" } },
          { id: "B", text: { de: "Man soll Regeln selbst überprüfen können", en: "You should be able to verify the rules yourself" } },
          { id: "C", text: { de: "Man soll alles geheim halten", en: "You should keep everything secret" } },
          { id: "D", text: { de: "Man soll nur Banken vertrauen", en: "You should only trust banks" } }
        ],
        correctId: "B",
        explanation: { de: "Bitcoin ermöglicht, Transaktionen/Regeln selbst zu prüfen.", en: "Bitcoin lets you verify transactions/rules yourself." }
      },
      {
        question: { de: "Was passiert oft, wenn Vertrauen in ein Geldsystem sinkt?", en: "What often happens when trust in a monetary system declines?" },
        options: [
          { id: "A", text: { de: "Menschen suchen Alternativen", en: "People seek alternatives" } },
          { id: "B", text: { de: "Preise verschwinden", en: "Prices disappear" } },
          { id: "C", text: { de: "Handel stoppt weltweit", en: "Global trade stops" } },
          { id: "D", text: { de: "Mathematik wird ungültig", en: "Math becomes invalid" } }
        ],
        correctId: "A",
        explanation: { de: "Historisch weichen Menschen auf andere Werte aus.", en: "Historically, people move to alternative stores of value." }
      },
      {
        question: { de: "Wie versucht Bitcoin Vertrauen zu ersetzen?", en: "How does Bitcoin aim to replace trust?" },
        options: [
          { id: "A", text: { de: "Durch Marketing", en: "Through marketing" } },
          { id: "B", text: { de: "Durch zentralen Chef", en: "Through a central boss" } },
          { id: "C", text: { de: "Durch Code, Kryptografie und Transparenz", en: "Through code, cryptography, and transparency" } },
          { id: "D", text: { de: "Durch höhere Gebühren", en: "Through higher fees" } }
        ],
        correctId: "C",
        explanation: { de: "Regeln sind öffentlich und überprüfbar, abgesichert durch Kryptografie.", en: "Rules are public and verifiable, secured by cryptography." }
      }
    ]
  }
  ,
{
  id: 6,
  title: {
    de: "Bitcoin vs. Blockchain: Was ist der Unterschied?",
    en: "Bitcoin vs. Blockchain: What’s the difference?"
  },
  explanation: {
    de:
      "Bitcoin ist eine digitale Währung und gleichzeitig ein Netzwerk, das Zahlungen ohne zentrale Instanz ermöglicht.\n\n" +
      "Die Blockchain ist die zugrunde liegende Datenstruktur: ein verteiltes Register (Ledger), das Transaktionen in Blöcken speichert und kryptografisch miteinander verkettet.\n\n" +
      "Kurz gesagt: Bitcoin ist eine konkrete Anwendung. Blockchain ist eine Technologie, die dafür genutzt wird, aber auch für andere Anwendungen genutzt werden kann.\n\n" +
      "Wichtig: Nicht jede Blockchain ist Bitcoin. Und viele 'Blockchain-Projekte' sind technisch und wirtschaftlich sehr anders als Bitcoin.",
    en:
      "Bitcoin is a digital currency and a network that enables payments without a central authority.\n\n" +
      "A blockchain is the underlying data structure: a distributed ledger that stores transactions in blocks and links them cryptographically.\n\n" +
      "In short: Bitcoin is a specific application. Blockchain is the technology it uses (and can be used for other applications too).\n\n" +
      "Important: Not every blockchain is Bitcoin. Many “blockchain projects” differ significantly from Bitcoin technically and economically."
  },
  whyImportant: {
    de:
      "Viele Anfänger werfen beides in einen Topf. Wenn du den Unterschied verstehst, erkennst du besser, warum Bitcoin als Geldsystem besonders ist – und warum manche 'Blockchain'-Versprechen Marketing sind.",
    en:
      "Beginners often mix them up. Knowing the difference helps you understand why Bitcoin is special as a monetary system—and why some “blockchain” promises are mostly marketing."
  },
  summary: {
    de: "Bitcoin ist eine Anwendung (Geld + Netzwerk). Blockchain ist die Datenstruktur (Ledger), die Bitcoin nutzt.",
    en: "Bitcoin is an application (money + network). Blockchain is the ledger structure Bitcoin uses."
  },
  quiz: [
    {
      question: {
        de: "Was beschreibt Bitcoin am treffendsten?",
        en: "What best describes Bitcoin?"
      },
      options: [
        { id: "A", text: { de: "Nur eine Datenbank-Technologie", en: "Just a database technology" } },
        { id: "B", text: { de: "Eine digitale Währung und ein dezentrales Zahlungsnetzwerk", en: "A digital currency and a decentralized payment network" } },
        { id: "C", text: { de: "Ein staatliches Bezahlsystem", en: "A government payment system" } },
        { id: "D", text: { de: "Ein Social-Media-Protokoll", en: "A social media protocol" } }
      ],
      correctId: "B",
      explanation: {
        de: "Bitcoin ist sowohl Geld (Asset) als auch das Netzwerk/Protokoll für Transaktionen ohne zentrale Instanz.",
        en: "Bitcoin is both money (an asset) and the network/protocol enabling transactions without a central authority."
      }
    },
    {
      question: {
        de: "Was ist eine Blockchain in diesem Kontext?",
        en: "What is a blockchain in this context?"
      },
      options: [
        { id: "A", text: { de: "Eine Liste von Transaktionen, die unveränderlich gespeichert und verkettet wird", en: "A list of transactions stored immutably and linked together" } },
        { id: "B", text: { de: "Ein Bankkonto", en: "A bank account" } },
        { id: "C", text: { de: "Ein Passwortmanager", en: "A password manager" } },
        { id: "D", text: { de: "Ein Mining-Gerät", en: "A mining device" } }
      ],
      correctId: "A",
      explanation: {
        de: "Die Blockchain ist das verteilte Register, das Transaktionen in Blöcken speichert und kryptografisch verbindet.",
        en: "A blockchain is the distributed ledger storing transactions in blocks and linking them cryptographically."
      }
    },
    {
      question: {
        de: "Welche Aussage ist korrekt?",
        en: "Which statement is correct?"
      },
      options: [
        { id: "A", text: { de: "Bitcoin ist eine Blockchain, aber nicht mehr", en: "Bitcoin is a blockchain and nothing more" } },
        { id: "B", text: { de: "Blockchain und Bitcoin sind identisch", en: "Blockchain and Bitcoin are identical" } },
        { id: "C", text: { de: "Bitcoin nutzt Blockchain-Technologie, aber Blockchain kann auch anders genutzt werden", en: "Bitcoin uses blockchain technology, but blockchain can be used differently" } },
        { id: "D", text: { de: "Blockchain funktioniert nur mit Banken", en: "Blockchain only works with banks" } }
      ],
      correctId: "C",
      explanation: {
        de: "Bitcoin ist eine konkrete Anwendung. Blockchain ist ein technisches Prinzip, das auch außerhalb von Bitcoin eingesetzt werden kann.",
        en: "Bitcoin is a specific application. Blockchain is a technical principle that can be used beyond Bitcoin."
      }
    },
    {
      question: {
        de: "Warum ist der Unterschied für Nutzer wichtig?",
        en: "Why does this difference matter for users?"
      },
      options: [
        { id: "A", text: { de: "Damit man nur noch 'Blockchain' sagt", en: "So you only say 'blockchain'" } },
        { id: "B", text: { de: "Damit man Marketing von echten Eigenschaften besser unterscheiden kann", en: "So you can separate marketing claims from real properties" } },
        { id: "C", text: { de: "Weil Bitcoin keine Technik hat", en: "Because Bitcoin has no technology" } },
        { id: "D", text: { de: "Weil Blockchain immer zentral ist", en: "Because blockchain is always centralized" } }
      ],
      correctId: "B",
      explanation: {
        de: "Wer die Begriffe sauber trennt, versteht Bitcoin besser und erkennt, wenn 'Blockchain' nur als Schlagwort genutzt wird.",
        en: "Separating the terms helps you understand Bitcoin and spot when “blockchain” is used as a buzzword."
      }
    }
  ]
},
{
  id: 7,
  title: {
    de: "Was ist ein Block? Was steht darin?",
    en: "What is a block? What’s inside?"
  },
  explanation: {
    de:
      "Ein Block ist ein Datenpaket in der Blockchain. Er enthält typischerweise:\n\n" +
      "• viele Transaktionen\n" +
      "• einen Zeitstempel (vereinfacht)\n" +
      "• einen Verweis (Hash) auf den vorherigen Block\n" +
      "• einen sogenannten Merkle-Root (eine Art Zusammenfassung aller Transaktionen)\n" +
      "• bei Bitcoin: zusätzliche Felder, u. a. für Mining (z. B. Nonce)\n\n" +
      "Durch den Hash-Verweis auf den vorherigen Block entsteht eine Kette. Wenn jemand ältere Daten ändern will, würde sich der Hash ändern – und die Manipulation wäre sofort erkennbar.",
    en:
      "A block is a data package in the blockchain. It typically contains:\n\n" +
      "• many transactions\n" +
      "• a timestamp (simplified)\n" +
      "• a reference (hash) to the previous block\n" +
      "• a Merkle root (a summary of all transactions)\n" +
      "• in Bitcoin: extra fields used for mining (e.g., nonce)\n\n" +
      "Because each block references the previous one via a hash, you get a chain. If someone changes old data, the hash changes—and tampering becomes obvious."
  },
  whyImportant: {
    de:
      "Wenn du verstehst, was in einem Block steckt, verstehst du auch, warum Blockchains Manipulation so schwer machen – und warum Bestätigungen (Confirmations) wichtig sind.",
    en:
      "Understanding what’s inside a block helps you see why blockchains make tampering difficult—and why confirmations matter."
  },
  summary: {
    de: "Ein Block bündelt Transaktionen und verweist per Hash auf den vorherigen Block – so entsteht eine manipulationssichere Kette.",
    en: "A block bundles transactions and references the previous block via a hash—forming a tamper-evident chain."
  },
  quiz: [
    {
      question: {
        de: "Wozu dient der Hash-Verweis auf den vorherigen Block?",
        en: "What is the purpose of referencing the previous block’s hash?"
      },
      options: [
        { id: "A", text: { de: "Damit Transaktionen schneller werden", en: "To make transactions faster" } },
        { id: "B", text: { de: "Damit Blöcke unabhängig bleiben", en: "So blocks remain independent" } },
        { id: "C", text: { de: "Damit die Kette entsteht und Änderungen auffallen", en: "To form a chain and make changes detectable" } },
        { id: "D", text: { de: "Damit Banken mitlesen können", en: "So banks can read along" } }
      ],
      correctId: "C",
      explanation: {
        de: "Der Hash-Verweis verbindet die Blöcke. Änderungen in alten Blöcken ändern den Hash und brechen die Kette sichtbar auf.",
        en: "The hash reference links blocks. Changing old blocks changes the hash and visibly breaks the chain."
      }
    },
    {
      question: {
        de: "Was ist ein Merkle-Root vereinfacht?",
        en: "What is a Merkle root (simplified)?"
      },
      options: [
        { id: "A", text: { de: "Ein Passwort der Miner", en: "A miner’s password" } },
        { id: "B", text: { de: "Eine Zusammenfassung aller Transaktionen im Block", en: "A summary of all transactions in the block" } },
        { id: "C", text: { de: "Eine Liste aller Wallets", en: "A list of all wallets" } },
        { id: "D", text: { de: "Ein Bankstempel", en: "A bank stamp" } }
      ],
      correctId: "B",
      explanation: {
        de: "Der Merkle-Root fasst die Transaktionen kryptografisch zusammen und ermöglicht effiziente Prüfungen.",
        en: "The Merkle root cryptographically summarizes transactions and enables efficient verification."
      }
    },
    {
      question: {
        de: "Was ist der Hauptzweck eines Blocks?",
        en: "What is the main purpose of a block?"
      },
      options: [
        { id: "A", text: { de: "Transaktionen bündeln und dokumentieren", en: "Bundle and record transactions" } },
        { id: "B", text: { de: "Neue Coins zu drucken (nur das)", en: "Print new coins (only that)" } },
        { id: "C", text: { de: "Nutzer zu identifizieren", en: "Identify users" } },
        { id: "D", text: { de: "Konten zu sperren", en: "Freeze accounts" } }
      ],
      correctId: "A",
      explanation: {
        de: "Blöcke sind Container für Transaktionen und bilden die Chronik der Blockchain.",
        en: "Blocks are containers for transactions and form the blockchain’s history."
      }
    },
    {
      question: {
        de: "Warum ist Manipulation alter Blöcke schwer?",
        en: "Why is it hard to tamper with old blocks?"
      },
      options: [
        { id: "A", text: { de: "Weil niemand die Daten sieht", en: "Because nobody can see the data" } },
        { id: "B", text: { de: "Weil Hashes Änderungen sichtbar machen und viel Rechenarbeit erfordern", en: "Because hashes make changes visible and require massive recomputation" } },
        { id: "C", text: { de: "Weil Blöcke nicht gespeichert werden", en: "Because blocks are not stored" } },
        { id: "D", text: { de: "Weil Banken es verhindern", en: "Because banks prevent it" } }
      ],
      correctId: "B",
      explanation: {
        de: "Änderungen verändern Hashes. Um das zu 'reparieren', müsste man Folgeblöcke neu berechnen und die Mehrheit überholen.",
        en: "Changes alter hashes. To “fix” that, you’d need to recompute subsequent blocks and outrun the majority."
      }
    }
  ]
},
{
  id: 8,
  title: {
    de: "Was ist ein Hash? Warum ist er so wichtig?",
    en: "What is a hash? Why is it important?"
  },
  explanation: {
    de:
      "Ein Hash ist das Ergebnis einer Hashfunktion: Aus beliebigen Daten wird eine kurze Zeichenfolge fester Länge berechnet.\n\n" +
      "Wichtige Eigenschaften:\n" +
      "• Gleiche Eingabe → gleicher Hash\n" +
      "• Kleine Änderung → völlig anderer Hash\n" +
      "• Ein Hash lässt sich praktisch nicht rückwärts in die Originaldaten umwandeln\n\n" +
      "In Bitcoin werden Hashes genutzt, um:\n" +
      "• Blöcke miteinander zu verbinden\n" +
      "• Datenintegrität zu prüfen\n" +
      "• Mining (Proof of Work) zu ermöglichen\n\n" +
      "Hashes sind wie digitale Fingerabdrücke für Daten.",
    en:
      "A hash is the output of a hash function: it turns any data into a fixed-length string.\n\n" +
      "Key properties:\n" +
      "• Same input → same hash\n" +
      "• Tiny change → completely different hash\n" +
      "• You can’t practically reverse a hash to get the original data\n\n" +
      "Bitcoin uses hashes to:\n" +
      "• link blocks together\n" +
      "• verify data integrity\n" +
      "• enable mining (Proof of Work)\n\n" +
      "Hashes are like digital fingerprints for data."
  },
  whyImportant: {
    de:
      "Hashes erklären, warum Blockchains manipulationssicher sind. Für dich als Nutzer bedeutet das: Du kannst dich auf die Historie verlassen, ohne einer einzelnen Partei vertrauen zu müssen.",
    en:
      "Hashes explain why blockchains are tamper-evident. As a user, it means you can rely on history without trusting a single party."
  },
  summary: {
    de: "Ein Hash ist ein digitaler Fingerabdruck: kleinste Änderungen führen zu völlig anderen Hashes – perfekt für Integritätsprüfung.",
    en: "A hash is a digital fingerprint: tiny changes yield totally different outputs—ideal for integrity checks."
  },
  quiz: [
    {
      question: {
        de: "Welche Eigenschaft ist typisch für Hashfunktionen?",
        en: "Which is typical for hash functions?"
      },
      options: [
        { id: "A", text: { de: "Aus Hash wird leicht Originaldaten", en: "It’s easy to recover the original data from a hash" } },
        { id: "B", text: { de: "Kleine Änderung → völlig anderer Hash", en: "Small change → completely different hash" } },
        { id: "C", text: { de: "Hash-Länge hängt immer von Datenlänge ab", en: "Hash length always depends on input size" } },
        { id: "D", text: { de: "Hashes funktionieren nur online", en: "Hashes only work online" } }
      ],
      correctId: "B",
      explanation: {
        de: "Der Avalanche-Effekt: kleine Änderungen erzeugen drastisch andere Hashes.",
        en: "The avalanche effect: small input changes produce drastically different hashes."
      }
    },
    {
      question: {
        de: "Warum sind Hashes in Blockchains hilfreich?",
        en: "Why are hashes useful in blockchains?"
      },
      options: [
        { id: "A", text: { de: "Sie machen Daten unsichtbar", en: "They make data invisible" } },
        { id: "B", text: { de: "Sie ermöglichen Integritätsprüfung und Verkettung von Blöcken", en: "They enable integrity checks and block linking" } },
        { id: "C", text: { de: "Sie ersetzen Internet", en: "They replace the internet" } },
        { id: "D", text: { de: "Sie garantieren Gewinn", en: "They guarantee profit" } }
      ],
      correctId: "B",
      explanation: {
        de: "Hashes verbinden Blöcke und zeigen Manipulation sofort, weil sich Fingerabdrücke ändern.",
        en: "Hashes link blocks and reveal tampering because fingerprints change."
      }
    },
    {
      question: {
        de: "Was ist ein Hash am besten vergleichbar mit …?",
        en: "A hash is best compared to…"
      },
      options: [
        { id: "A", text: { de: "einem digitalen Fingerabdruck", en: "a digital fingerprint" } },
        { id: "B", text: { de: "einem Bankkonto", en: "a bank account" } },
        { id: "C", text: { de: "einem Personalausweis", en: "an ID card" } },
        { id: "D", text: { de: "einer Münze", en: "a coin" } }
      ],
      correctId: "A",
      explanation: {
        de: "Ein Hash identifiziert Daten eindeutig und reagiert extrem empfindlich auf Änderungen.",
        en: "A hash uniquely identifies data and changes drastically with small modifications."
      }
    },
    {
      question: {
        de: "Was passiert bei gleicher Eingabe in eine Hashfunktion?",
        en: "What happens with the same input to a hash function?"
      },
      options: [
        { id: "A", text: { de: "Es kommt immer ein anderer Hash heraus", en: "You always get a different hash" } },
        { id: "B", text: { de: "Es kommt derselbe Hash heraus", en: "You get the same hash" } },
        { id: "C", text: { de: "Es kommt kein Ergebnis", en: "No output is produced" } },
        { id: "D", text: { de: "Der Hash hängt vom Wetter ab", en: "The hash depends on the weather" } }
      ],
      correctId: "B",
      explanation: {
        de: "Hashfunktionen sind deterministisch: gleiche Eingabe liefert identische Ausgabe.",
        en: "Hash functions are deterministic: same input yields the same output."
      }
    }
  ]
},
{
  id: 9,
  title: {
    de: "Öffentlicher und privater Schlüssel: Das Grundprinzip",
    en: "Public and private keys: The core concept"
  },
  explanation: {
    de:
      "Bitcoin nutzt Kryptografie mit Schlüsselpaaren:\n\n" +
      "• Öffentlicher Schlüssel (Public Key): daraus können Adressen abgeleitet werden. Er ist wie eine Empfangs-Identität.\n" +
      "• Privater Schlüssel (Private Key): damit signierst du Transaktionen. Er ist wie der Besitznachweis.\n\n" +
      "Wichtig: Der private Schlüssel muss geheim bleiben. Wer ihn hat, kann über die Coins verfügen.\n\n" +
      "In der Praxis siehst du oft nicht den Schlüssel selbst, sondern eine Wallet, die ihn sicher verwaltet.",
    en:
      "Bitcoin uses cryptography with key pairs:\n\n" +
      "• Public key: addresses can be derived from it; it acts like a receiving identity.\n" +
      "• Private key: used to sign transactions; it is proof of control.\n\n" +
      "Important: The private key must remain secret. Whoever has it can spend the coins.\n\n" +
      "In practice, you rarely see the key directly—your wallet manages it securely."
  },
  whyImportant: {
    de:
      "Das ist die wichtigste Sicherheitsgrundlage in Bitcoin: Nicht dein Name, nicht dein Konto – sondern dein privater Schlüssel entscheidet, ob du Zugriff hast.",
    en:
      "This is Bitcoin’s most important security foundation: not your name, not an account—your private key determines access."
  },
  summary: {
    de: "Public Key = Empfangs-Identität. Private Key = Signatur/Verfügungsgewalt. Wer den Private Key hat, kontrolliert die Coins.",
    en: "Public key = receiving identity. Private key = signing/control. Whoever holds the private key controls the coins."
  },
  quiz: [
    {
      question: { de: "Wofür wird der private Schlüssel verwendet?", en: "What is the private key used for?" },
      options: [
        { id: "A", text: { de: "Zum Anzeigen des Bitcoin-Kurses", en: "To display the Bitcoin price" } },
        { id: "B", text: { de: "Zum Signieren von Transaktionen", en: "To sign transactions" } },
        { id: "C", text: { de: "Zum Erstellen von Blöcken", en: "To create blocks" } },
        { id: "D", text: { de: "Zum Löschen der Blockchain", en: "To delete the blockchain" } }
      ],
      correctId: "B",
      explanation: {
        de: "Mit dem privaten Schlüssel signierst du – das beweist dem Netzwerk, dass du ausgeben darfst.",
        en: "You use the private key to sign—proving to the network you’re allowed to spend."
      }
    },
    {
      question: { de: "Welche Aussage ist korrekt?", en: "Which statement is correct?" },
      options: [
        { id: "A", text: { de: "Den privaten Schlüssel darf man teilen", en: "You should share your private key" } },
        { id: "B", text: { de: "Den öffentlichen Schlüssel muss man geheim halten", en: "You must keep your public key secret" } },
        { id: "C", text: { de: "Wer den privaten Schlüssel hat, kontrolliert die Coins", en: "Whoever has the private key controls the coins" } },
        { id: "D", text: { de: "Schlüssel sind nur Marketing", en: "Keys are just marketing" } }
      ],
      correctId: "C",
      explanation: {
        de: "Bitcoin ist ein Besitzsystem: Kontrolle folgt dem privaten Schlüssel.",
        en: "Bitcoin is a bearer system: control follows the private key."
      }
    },
    {
      question: { de: "Was macht eine Wallet typischerweise?", en: "What does a wallet typically do?" },
      options: [
        { id: "A", text: { de: "Sie speichert deine Bitcoins als Dateien", en: "It stores your bitcoins as files" } },
        { id: "B", text: { de: "Sie verwaltet Schlüssel und erstellt Signaturen", en: "It manages keys and creates signatures" } },
        { id: "C", text: { de: "Sie druckt neue Bitcoins", en: "It prints new bitcoins" } },
        { id: "D", text: { de: "Sie ersetzt das Internet", en: "It replaces the internet" } }
      ],
      correctId: "B",
      explanation: {
        de: "Wallets verwalten Schlüssel sicher und signieren Transaktionen für dich.",
        en: "Wallets securely manage keys and sign transactions on your behalf."
      }
    },
    {
      question: { de: "Was ist der Public Key vereinfacht?", en: "What is the public key (simplified)?" },
      options: [
        { id: "A", text: { de: "Der geheime Zugangscode", en: "The secret access code" } },
        { id: "B", text: { de: "Eine öffentliche Empfangs-Identität, aus der Adressen abgeleitet werden", en: "A public receiving identity from which addresses are derived" } },
        { id: "C", text: { de: "Eine Transaktion", en: "A transaction" } },
        { id: "D", text: { de: "Ein Block", en: "A block" } }
      ],
      correctId: "B",
      explanation: {
        de: "Aus dem Public Key (bzw. daraus abgeleiteten Daten) entstehen Adressen zum Empfangen.",
        en: "From the public key (or derived data), addresses are created for receiving."
      }
    }
  ]
},
{
  id: 10,
  title: {
    de: "Bitcoin-Adresse: Was ist das und was nicht?",
    en: "Bitcoin address: What it is—and what it isn’t"
  },
  explanation: {
    de:
      "Eine Bitcoin-Adresse ist eine Zeichenfolge, an die du Bitcoin senden kannst. Sie wird aus kryptografischen Daten (u. a. Public Key) abgeleitet.\n\n" +
      "Wichtig:\n" +
      "• Eine Adresse ist kein Konto.\n" +
      "• Adressen können (und sollten oft) für Privatsphäre mehrfach gewechselt werden.\n" +
      "• Bitcoin nutzt UTXOs: Guthaben liegt nicht 'auf der Adresse', sondern als nicht ausgegebene Outputs in der Blockchain.\n\n" +
      "Eine Adresse ist daher eher wie eine Empfangs-„Mailbox“ – nicht wie ein Bankkonto mit Saldo-Anzeige.",
    en:
      "A Bitcoin address is a string you can send bitcoin to. It’s derived from cryptographic data (incl. the public key).\n\n" +
      "Important:\n" +
      "• An address is not an account.\n" +
      "• Addresses can (and often should) be changed for privacy.\n" +
      "• Bitcoin uses UTXOs: funds aren’t “stored on an address” but as unspent outputs on the blockchain.\n\n" +
      "An address is more like a receiving mailbox—not a bank account with a single balance."
  },
  whyImportant: {
    de:
      "Wenn du Adressen wie Konten behandelst, machst du typische Anfängerfehler (z. B. immer dieselbe Adresse nutzen). Verstehen hilft dir, privater und sicherer zu handeln.",
    en:
      "Treating addresses like accounts leads to beginner mistakes (like reusing the same address). Understanding helps you act more privately and safely."
  },
  summary: {
    de: "Eine Adresse ist eine Empfangs-Referenz, kein Konto. Für Privatsphäre ist Adress-Wiederverwendung meist schlecht.",
    en: "An address is a receiving reference, not an account. For privacy, address reuse is usually bad."
  },
  quiz: [
    {
      question: { de: "Was ist eine Bitcoin-Adresse am ehesten?", en: "A Bitcoin address is best described as…" },
      options: [
        { id: "A", text: { de: "Ein Bankkonto", en: "A bank account" } },
        { id: "B", text: { de: "Eine Empfangs-„Mailbox“ für Bitcoin", en: "A receiving “mailbox” for bitcoin" } },
        { id: "C", text: { de: "Ein Personalausweis", en: "An ID card" } },
        { id: "D", text: { de: "Ein Mining-Algorithmus", en: "A mining algorithm" } }
      ],
      correctId: "B",
      explanation: {
        de: "Eine Adresse dient dem Empfangen. Sie ist kein Konto mit festem Kontostand wie bei Banken.",
        en: "An address is for receiving. It’s not a bank-style account with a fixed balance."
      }
    },
    {
      question: { de: "Warum ist es oft sinnvoll, Adressen nicht wiederzuverwenden?", en: "Why is it often good not to reuse addresses?" },
      options: [
        { id: "A", text: { de: "Weil die Blockchain sonst abstürzt", en: "Because the blockchain would crash" } },
        { id: "B", text: { de: "Weil es die Privatsphäre verbessert", en: "Because it improves privacy" } },
        { id: "C", text: { de: "Weil Adressen nur 1 Tag gültig sind", en: "Because addresses expire after 1 day" } },
        { id: "D", text: { de: "Weil Mining sonst stoppt", en: "Because mining would stop" } }
      ],
      correctId: "B",
      explanation: {
        de: "Adress-Wiederverwendung erleichtert das Nachverfolgen von Zahlungen und reduziert Privatsphäre.",
        en: "Reusing addresses makes it easier to track payments and reduces privacy."
      }
    },
    {
      question: { de: "Welche Aussage ist richtig?", en: "Which statement is true?" },
      options: [
        { id: "A", text: { de: "Bitcoin liegt als Datei in deiner Wallet", en: "Bitcoin is stored as a file in your wallet" } },
        { id: "B", text: { de: "Bitcoin liegt als UTXOs in der Blockchain; Wallet verwaltet Schlüssel", en: "Bitcoin exists as UTXOs on-chain; the wallet manages keys" } },
        { id: "C", text: { de: "Bitcoin wird von deiner Adresse verwaltet", en: "Your address manages your bitcoin" } },
        { id: "D", text: { de: "Adressen sind immer geheim", en: "Addresses are always secret" } }
      ],
      correctId: "B",
      explanation: {
        de: "UTXOs sind die 'Bausteine' des Guthabens. Wallets verwalten Schlüssel, um diese auszugeben.",
        en: "UTXOs are the building blocks of funds. Wallets manage keys to spend them."
      }
    },
    {
      question: { de: "Was passiert, wenn du an die falsche Adresse sendest?", en: "What happens if you send to the wrong address?" },
      options: [
        { id: "A", text: { de: "Die Bank bucht zurück", en: "The bank reverses it" } },
        { id: "B", text: { de: "Du kannst es immer zurückholen", en: "You can always recover it" } },
        { id: "C", text: { de: "Es ist in der Regel nicht rückholbar", en: "It is generally not recoverable" } },
        { id: "D", text: { de: "Das Netzwerk ignoriert es automatisch", en: "The network automatically ignores it" } }
      ],
      correctId: "C",
      explanation: {
        de: "Bitcoin-Transaktionen sind in der Regel irreversibel. Daher ist korrektes Kopieren/Prüfen entscheidend.",
        en: "Bitcoin transactions are generally irreversible. Correctly copying/checking addresses is essential."
      }
    }
  ]
},
{
  id: 11,
  title: {
    de: "Was ist Mining? Warum wird es benötigt?",
    en: "What is mining? Why is it needed?"
  },
  explanation: {
    de:
      "Mining ist der Prozess, mit dem neue Blöcke zur Bitcoin-Blockchain hinzugefügt werden.\n\n" +
      "Miner bündeln Transaktionen in einem Block und konkurrieren darum, ein kryptografisches Rätsel zu lösen (Proof of Work).\n\n" +
      "Wer das Rätsel zuerst löst, darf den neuen Block anhängen und erhält eine Belohnung (Block Reward + Gebühren).\n\n" +
      "Mining erfüllt drei zentrale Aufgaben:\n" +
      "• Sicherung des Netzwerks\n" +
      "• Ordnung der Transaktionen\n" +
      "• Ausgabe neuer Bitcoins\n\n" +
      "Ohne Mining gäbe es keine Einigung darüber, welche Transaktionen gültig sind.",
    en:
      "Mining is the process by which new blocks are added to the Bitcoin blockchain.\n\n" +
      "Miners bundle transactions into a block and compete to solve a cryptographic puzzle (Proof of Work).\n\n" +
      "The first to solve it adds the block and earns a reward (block reward + fees).\n\n" +
      "Mining serves three core purposes:\n" +
      "• Securing the network\n" +
      "• Ordering transactions\n" +
      "• Issuing new bitcoins\n\n" +
      "Without mining, there would be no agreement on which transactions are valid."
  },
  whyImportant: {
    de:
      "Mining erklärt, warum Bitcoin ohne zentrale Instanz funktioniert. Es sorgt für Sicherheit und Vertrauen – nicht durch Autorität, sondern durch Mathematik und Energieeinsatz.",
    en:
      "Mining explains how Bitcoin works without a central authority. Security comes from math and energy, not trust in institutions."
  },
  summary: {
    de: "Mining sichert das Netzwerk, ordnet Transaktionen und bringt neue Bitcoins in Umlauf.",
    en: "Mining secures the network, orders transactions, and introduces new bitcoins."
  },
  quiz: [
    {
      question: { de: "Was ist Mining bei Bitcoin?", en: "What is mining in Bitcoin?" },
      options: [
        { id: "A", text: { de: "Das Drucken von Bitcoins", en: "Printing bitcoins" } },
        { id: "B", text: { de: "Das Hinzufügen neuer Blöcke durch Rechenarbeit", en: "Adding new blocks through computation" } },
        { id: "C", text: { de: "Das Versenden von Transaktionen", en: "Sending transactions" } },
        { id: "D", text: { de: "Das Speichern von Wallets", en: "Storing wallets" } }
      ],
      correctId: "B",
      explanation: {
        de: "Mining ist der Wettbewerb um das Hinzufügen neuer Blöcke mittels Proof of Work.",
        en: "Mining is the competition to add new blocks using Proof of Work."
      }
    },
    {
      question: { de: "Warum ist Mining notwendig?", en: "Why is mining necessary?" },
      options: [
        { id: "A", text: { de: "Um Banken zu ersetzen", en: "To replace banks" } },
        { id: "B", text: { de: "Um Einigkeit über gültige Transaktionen herzustellen", en: "To agree on valid transactions" } },
        { id: "C", text: { de: "Um den Bitcoin-Preis zu erhöhen", en: "To increase Bitcoin’s price" } },
        { id: "D", text: { de: "Um Werbung zu machen", en: "For marketing" } }
      ],
      correctId: "B",
      explanation: {
        de: "Mining schafft Konsens darüber, welche Transaktionen und Blöcke gültig sind.",
        en: "Mining establishes consensus on valid transactions and blocks."
      }
    },
    {
      question: { de: "Was erhält ein Miner als Belohnung?", en: "What does a miner receive as a reward?" },
      options: [
        { id: "A", text: { de: "Nur neue Bitcoins", en: "Only new bitcoins" } },
        { id: "B", text: { de: "Nur Transaktionsgebühren", en: "Only transaction fees" } },
        { id: "C", text: { de: "Block Reward und Gebühren", en: "Block reward and fees" } },
        { id: "D", text: { de: "Einen festen Lohn", en: "A fixed salary" } }
      ],
      correctId: "C",
      explanation: {
        de: "Miner erhalten neue Bitcoins (Block Reward) plus die Gebühren der enthaltenen Transaktionen.",
        en: "Miners earn new bitcoins (block reward) plus transaction fees."
      }
    },
    {
      question: { de: "Was würde ohne Mining fehlen?", en: "What would be missing without mining?" },
      options: [
        { id: "A", text: { de: "Wallets", en: "Wallets" } },
        { id: "B", text: { de: "Eine zentrale Kontrollinstanz", en: "A central authority" } },
        { id: "C", text: { de: "Sicherheit und Konsens", en: "Security and consensus" } },
        { id: "D", text: { de: "Internet", en: "The internet" } }
      ],
      correctId: "C",
      explanation: {
        de: "Mining sorgt für Sicherheit und Einigkeit im Netzwerk.",
        en: "Mining provides security and consensus."
      }
    }
  ]
},
{
  id: 12,
  title: {
    de: "Proof of Work einfach erklärt",
    en: "Proof of Work explained simply"
  },
  explanation: {
    de:
      "Proof of Work (PoW) ist der Mechanismus, mit dem Bitcoin Konsens erreicht.\n\n" +
      "Miner müssen Rechenarbeit leisten, um einen gültigen Block-Hash zu finden.\n\n" +
      "Diese Arbeit ist:\n" +
      "• schwer zu erzeugen\n" +
      "• leicht zu überprüfen\n\n" +
      "Dadurch wird es extrem teuer, das System anzugreifen. Ehrliches Verhalten lohnt sich mehr als Betrug.",
    en:
      "Proof of Work (PoW) is the mechanism Bitcoin uses to reach consensus.\n\n" +
      "Miners must perform computational work to find a valid block hash.\n\n" +
      "This work is:\n" +
      "• hard to produce\n" +
      "• easy to verify\n\n" +
      "This makes attacks extremely costly. Honest behavior is more profitable than cheating."
  },
  whyImportant: {
    de:
      "Proof of Work ist der Kern von Bitcoins Sicherheit. Er erklärt, warum das Netzwerk seit Jahren stabil läuft.",
    en:
      "Proof of Work is the core of Bitcoin’s security and explains its long-term stability."
  },
  summary: {
    de: "Proof of Work macht Angriffe teuer und ehrliches Verhalten wirtschaftlich sinnvoll.",
    en: "Proof of Work makes attacks costly and honesty economically rational."
  },
  quiz: [
    {
      question: { de: "Was beschreibt Proof of Work?", en: "What does Proof of Work describe?" },
      options: [
        { id: "A", text: { de: "Ein Abstimmungssystem", en: "A voting system" } },
        { id: "B", text: { de: "Nachweis geleisteter Rechenarbeit", en: "Proof of computational work" } },
        { id: "C", text: { de: "Ein Passwortverfahren", en: "A password system" } },
        { id: "D", text: { de: "Ein Bankprotokoll", en: "A banking protocol" } }
      ],
      correctId: "B",
      explanation: {
        de: "Miner müssen Arbeit leisten und diese nachweisen.",
        en: "Miners must perform and prove computational work."
      }
    },
    {
      question: { de: "Warum ist PoW sicher?", en: "Why is PoW secure?" },
      options: [
        { id: "A", text: { de: "Weil niemand teilnehmen darf", en: "Because nobody can participate" } },
        { id: "B", text: { de: "Weil Arbeit teuer und Überprüfung leicht ist", en: "Because work is costly and easy to verify" } },
        { id: "C", text: { de: "Weil es zentral gesteuert wird", en: "Because it’s centrally controlled" } },
        { id: "D", text: { de: "Weil Miner vertraut werden müssen", en: "Because miners must be trusted" } }
      ],
      correctId: "B",
      explanation: {
        de: "Angriffe sind teuer, ehrliches Verhalten ist wirtschaftlich sinnvoll.",
        en: "Attacks are expensive; honest behavior is economically rational."
      }
    },
    {
      question: { de: "Was passiert bei Betrugsversuchen?", en: "What happens if someone tries to cheat?" },
      options: [
        { id: "A", text: { de: "Das System ignoriert es", en: "The system ignores it" } },
        { id: "B", text: { de: "Der Angreifer verliert Energie und Geld", en: "The attacker loses energy and money" } },
        { id: "C", text: { de: "Alle Coins verschwinden", en: "All coins disappear" } },
        { id: "D", text: { de: "Der Staat greift ein", en: "The state intervenes" } }
      ],
      correctId: "B",
      explanation: {
        de: "PoW macht Angriffe wirtschaftlich unattraktiv.",
        en: "PoW makes attacks economically unattractive."
      }
    },
    {
      question: { de: "Was ist leichter?", en: "What is easier?" },
      options: [
        { id: "A", text: { de: "PoW erzeugen", en: "Producing PoW" } },
        { id: "B", text: { de: "PoW überprüfen", en: "Verifying PoW" } },
        { id: "C", text: { de: "PoW fälschen", en: "Faking PoW" } },
        { id: "D", text: { de: "PoW abschaffen", en: "Abolishing PoW" } }
      ],
      correctId: "B",
      explanation: {
        de: "Überprüfung ist trivial im Vergleich zur Erzeugung.",
        en: "Verification is trivial compared to production."
      }
    }
  ]
},
{
  id: 13,
  title: {
    de: "Was ist Difficulty & warum passt sie sich an?",
    en: "What is difficulty & why does it adjust?"
  },
  explanation: {
    de:
      "Die Difficulty bestimmt, wie schwer das Mining-Rätsel ist.\n\n" +
      "Bitcoin passt die Difficulty etwa alle 2 Wochen automatisch an.\n\n" +
      "Ziel: Ein neuer Block im Durchschnitt alle 10 Minuten – egal, wie viele Miner teilnehmen.\n\n" +
      "Mehr Rechenleistung → Difficulty steigt\n" +
      "Weniger Rechenleistung → Difficulty sinkt",
    en:
      "Difficulty defines how hard the mining puzzle is.\n\n" +
      "Bitcoin adjusts difficulty automatically roughly every two weeks.\n\n" +
      "Goal: one new block every ~10 minutes, regardless of how many miners participate.\n\n" +
      "More hash power → higher difficulty\n" +
      "Less hash power → lower difficulty"
  },
  whyImportant: {
    de:
      "Difficulty sorgt für Stabilität. Sie macht Bitcoin planbar und widerstandsfähig gegen plötzliche Veränderungen.",
    en:
      "Difficulty ensures stability, making Bitcoin predictable and resilient."
  },
  summary: {
    de: "Difficulty hält den Blockrhythmus stabil – unabhängig von der Rechenleistung.",
    en: "Difficulty keeps block timing stable regardless of hash power."
  },
  quiz: [
    {
      question: { de: "Was steuert die Difficulty?", en: "What does difficulty control?" },
      options: [
        { id: "A", text: { de: "Bitcoin-Preis", en: "Bitcoin price" } },
        { id: "B", text: { de: "Mining-Schwierigkeit", en: "Mining difficulty" } },
        { id: "C", text: { de: "Transaktionsgröße", en: "Transaction size" } },
        { id: "D", text: { de: "Wallets", en: "Wallets" } }
      ],
      correctId: "B",
      explanation: {
        de: "Difficulty bestimmt, wie schwer das PoW-Rätsel ist.",
        en: "Difficulty defines how hard the PoW puzzle is."
      }
    },
    {
      question: { de: "Warum passt sich Difficulty an?", en: "Why does difficulty adjust?" },
      options: [
        { id: "A", text: { de: "Um Miner zu bestrafen", en: "To punish miners" } },
        { id: "B", text: { de: "Um ~10 Minuten pro Block zu halten", en: "To maintain ~10 minutes per block" } },
        { id: "C", text: { de: "Um den Kurs zu stabilisieren", en: "To stabilize price" } },
        { id: "D", text: { de: "Um Wallets zu synchronisieren", en: "To sync wallets" } }
      ],
      correctId: "B",
      explanation: {
        de: "Das Ziel ist ein stabiler Blockabstand.",
        en: "The goal is a stable block interval."
      }
    },
    {
      question: { de: "Was passiert bei mehr Minern?", en: "What happens if more miners join?" },
      options: [
        { id: "A", text: { de: "Difficulty sinkt", en: "Difficulty decreases" } },
        { id: "B", text: { de: "Difficulty steigt", en: "Difficulty increases" } },
        { id: "C", text: { de: "Bitcoin stoppt", en: "Bitcoin stops" } },
        { id: "D", text: { de: "Blöcke verschwinden", en: "Blocks disappear" } }
      ],
      correctId: "B",
      explanation: {
        de: "Mehr Rechenleistung → höhere Difficulty.",
        en: "More hash power → higher difficulty."
      }
    },
    {
      question: { de: "Wie oft passt Bitcoin die Difficulty an?", en: "How often does Bitcoin adjust difficulty?" },
      options: [
        { id: "A", text: { de: "Jeden Block", en: "Every block" } },
        { id: "B", text: { de: "Täglich", en: "Daily" } },
        { id: "C", text: { de: "Etwa alle 2 Wochen", en: "About every two weeks" } },
        { id: "D", text: { de: "Nie", en: "Never" } }
      ],
      correctId: "C",
      explanation: {
        de: "Alle 2016 Blöcke wird die Difficulty angepasst.",
        en: "Difficulty adjusts every 2016 blocks."
      }
    }
  ]
},
{
  id: 14,
  title: {
    de: "Block Reward & Halving: Die Bitcoin-Geldmenge",
    en: "Block reward & halving: Bitcoin’s supply"
  },
  explanation: {
    de:
      "Der Block Reward ist die Menge neuer Bitcoins, die Miner für einen Block erhalten.\n\n" +
      "Etwa alle 4 Jahre halbiert sich dieser Reward – das nennt man Halving.\n\n" +
      "Dadurch:\n" +
      "• sinkt die neue Geldmenge\n" +
      "• nähert sich Bitcoin einer maximalen Menge von 21 Millionen BTC\n\n" +
      "Das Halving ist fest im Protokoll verankert – niemand kann es ändern.",
    en:
      "The block reward is the amount of new bitcoin miners receive per block.\n\n" +
      "About every four years, this reward halves—this is called a halving.\n\n" +
      "As a result:\n" +
      "• new supply decreases\n" +
      "• Bitcoin approaches its maximum supply of 21 million BTC\n\n" +
      "Halvings are hardcoded into the protocol."
  },
  whyImportant: {
    de:
      "Das Halving macht Bitcoin planbar und knapp – ein zentraler Unterschied zu staatlichem Geld.",
    en:
      "Halvings make Bitcoin predictable and scarce—unlike fiat money."
  },
  summary: {
    de: "Halvings reduzieren die neue Geldmenge und führen zur maximalen Menge von 21 Mio. BTC.",
    en: "Halvings reduce new supply and lead to the 21M BTC cap."
  },
  quiz: [
    {
      question: { de: "Was ist der Block Reward?", en: "What is the block reward?" },
      options: [
        { id: "A", text: { de: "Ein Bonus vom Staat", en: "A government bonus" } },
        { id: "B", text: { de: "Neue Bitcoins für Miner", en: "New bitcoins for miners" } },
        { id: "C", text: { de: "Eine Gebühr für Nutzer", en: "A user fee" } },
        { id: "D", text: { de: "Ein Steuerbetrag", en: "A tax amount" } }
      ],
      correctId: "B",
      explanation: {
        de: "Miner erhalten neue Bitcoins als Block Reward.",
        en: "Miners receive new bitcoins as the block reward."
      }
    },
    {
      question: { de: "Was ist ein Halving?", en: "What is a halving?" },
      options: [
        { id: "A", text: { de: "Verdopplung des Rewards", en: "Doubling the reward" } },
        { id: "B", text: { de: "Halbierung des Block Rewards", en: "Halving of the block reward" } },
        { id: "C", text: { de: "Abschaffung von Mining", en: "Abolishing mining" } },
        { id: "D", text: { de: "Änderung der Difficulty", en: "Changing difficulty" } }
      ],
      correctId: "B",
      explanation: {
        de: "Beim Halving wird der Block Reward halbiert.",
        en: "A halving cuts the block reward in half."
      }
    },
    {
      question: { de: "Warum ist das Halving wichtig?", en: "Why is the halving important?" },
      options: [
        { id: "A", text: { de: "Es erhöht Inflation", en: "It increases inflation" } },
        { id: "B", text: { de: "Es macht Bitcoin planbar und knapp", en: "It makes Bitcoin predictable and scarce" } },
        { id: "C", text: { de: "Es stoppt Transaktionen", en: "It stops transactions" } },
        { id: "D", text: { de: "Es hilft Banken", en: "It helps banks" } }
      ],
      correctId: "B",
      explanation: {
        de: "Die feste Geldpolitik ist ein Kernelement von Bitcoin.",
        en: "Fixed monetary policy is a core feature of Bitcoin."
      }
    },
    {
      question: { de: "Wie viele Bitcoins wird es maximal geben?", en: "What is Bitcoin’s maximum supply?" },
      options: [
        { id: "A", text: { de: "Unendlich viele", en: "Unlimited" } },
        { id: "B", text: { de: "100 Millionen", en: "100 million" } },
        { id: "C", text: { de: "21 Millionen", en: "21 million" } },
        { id: "D", text: { de: "50 Millionen", en: "50 million" } }
      ],
      correctId: "C",
      explanation: {
        de: "Bitcoin ist auf 21 Millionen Einheiten begrenzt.",
        en: "Bitcoin is capped at 21 million units."
      }
    }
  ]
},
{
  id: 15,
  title: {
    de: "Transaktionsgebühren: Warum sie existieren",
    en: "Transaction fees: Why they exist"
  },
  explanation: {
    de:
      "Transaktionsgebühren sind freiwillige Zahlungen an Miner, um Transaktionen in Blöcke aufzunehmen.\n\n" +
      "Gebühren dienen dazu:\n" +
      "• Spam zu verhindern\n" +
      "• Miner zu entlohnen (langfristig, wenn Block Rewards sinken)\n" +
      "• Priorität im Netzwerk zu signalisieren\n\n" +
      "Hohe Nachfrage → höhere Gebühren\n" +
      "Geringe Nachfrage → niedrigere Gebühren",
    en:
      "Transaction fees are voluntary payments to miners to include transactions in blocks.\n\n" +
      "Fees help:\n" +
      "• prevent spam\n" +
      "• compensate miners long-term as block rewards decline\n" +
      "• signal priority\n\n" +
      "High demand → higher fees\n" +
      "Low demand → lower fees"
  },
  whyImportant: {
    de:
      "Gebühren erklären, warum Bitcoin auch langfristig sicher bleibt – selbst wenn keine neuen Coins mehr entstehen.",
    en:
      "Fees explain how Bitcoin remains secure long-term, even after new issuance ends."
  },
  summary: {
    de: "Gebühren priorisieren Transaktionen und finanzieren die Sicherheit des Netzwerks.",
    en: "Fees prioritize transactions and fund network security."
  },
  quiz: [
    {
      question: { de: "Warum gibt es Transaktionsgebühren?", en: "Why do transaction fees exist?" },
      options: [
        { id: "A", text: { de: "Um Nutzer zu bestrafen", en: "To punish users" } },
        { id: "B", text: { de: "Um Spam zu verhindern und Miner zu entlohnen", en: "To prevent spam and pay miners" } },
        { id: "C", text: { de: "Um Preise festzulegen", en: "To fix prices" } },
        { id: "D", text: { de: "Um Wallets zu finanzieren", en: "To fund wallets" } }
      ],
      correctId: "B",
      explanation: {
        de: "Gebühren verhindern Spam und finanzieren die Netzwerksicherheit.",
        en: "Fees prevent spam and fund network security."
      }
    },
    {
      question: { de: "Sind Gebühren Pflicht?", en: "Are fees mandatory?" },
      options: [
        { id: "A", text: { de: "Ja, immer gleich hoch", en: "Yes, always the same" } },
        { id: "B", text: { de: "Nein, sie sind frei wählbar", en: "No, they are user-selected" } },
        { id: "C", text: { de: "Nur für Miner", en: "Only for miners" } },
        { id: "D", text: { de: "Nur bei Halvings", en: "Only during halvings" } }
      ],
      correctId: "B",
      explanation: {
        de: "Nutzer wählen Gebühren je nach gewünschter Priorität.",
        en: "Users choose fees based on desired priority."
      }
    },
    {
      question: { de: "Wann steigen Gebühren typischerweise?", en: "When do fees typically rise?" },
      options: [
        { id: "A", text: { de: "Bei hoher Netzwerknachfrage", en: "During high network demand" } },
        { id: "B", text: { de: "Bei niedrigem Kurs", en: "When price is low" } },
        { id: "C", text: { de: "Bei Halvings", en: "During halvings" } },
        { id: "D", text: { de: "Bei neuen Wallets", en: "When new wallets appear" } }
      ],
      correctId: "A",
      explanation: {
        de: "Hohe Nachfrage bedeutet Wettbewerb um Blockplatz.",
        en: "High demand means competition for block space."
      }
    },
    {
      question: { de: "Warum sind Gebühren langfristig wichtig?", en: "Why are fees important long-term?" },
      options: [
        { id: "A", text: { de: "Sie ersetzen Mining", en: "They replace mining" } },
        { id: "B", text: { de: "Sie finanzieren Miner, wenn Rewards sinken", en: "They fund miners as rewards decline" } },
        { id: "C", text: { de: "Sie stoppen Inflation", en: "They stop inflation" } },
        { id: "D", text: { de: "Sie machen Bitcoin zentral", en: "They centralize Bitcoin" } }
      ],
      correctId: "B",
      explanation: {
        de: "Wenn der Block Reward gegen null geht, sichern Gebühren das Netzwerk.",
        en: "As block rewards decline, fees secure the network."
      }
    }
  ]
},
{
  id: 16,
  title: {
    de: "Was sind UTXOs? So funktioniert „Guthaben“ bei Bitcoin",
    en: "What are UTXOs? How Bitcoin “balances” work"
  },
  explanation: {
    de:
      "Bitcoin funktioniert nicht wie ein Bankkonto mit einem einzigen Kontostand. Stattdessen nutzt Bitcoin das UTXO-Modell.\n\n" +
      "UTXO steht für „Unspent Transaction Output“ (nicht ausgegebener Transaktions-Output). Vereinfacht:\n" +
      "• Jede Transaktion erzeugt Outputs (wie digitale „Münzen“/Bausteine)\n" +
      "• Solange ein Output nicht ausgegeben wurde, ist er ein UTXO\n" +
      "• Dein Wallet „besitzt“ nicht Bitcoin auf einer Adresse, sondern kontrolliert UTXOs, die du ausgeben kannst\n\n" +
      "Wenn du zahlst, nimmt deine Wallet passende UTXOs als Input und erzeugt neue Outputs:\n" +
      "• einen Output an den Empfänger\n" +
      "• ggf. einen „Wechselgeld“-Output zurück an dich (Change)\n\n" +
      "Das erklärt, warum eine Zahlung oft mehrere Inputs hat und warum Wechselgeld-Adressen existieren.",
    en:
      "Bitcoin doesn’t work like a bank account with one single balance. Instead, Bitcoin uses the UTXO model.\n\n" +
      "UTXO means “Unspent Transaction Output.” Simplified:\n" +
      "• Each transaction creates outputs (like digital “coins”/building blocks)\n" +
      "• As long as an output hasn’t been spent, it’s a UTXO\n" +
      "• Your wallet doesn’t hold bitcoin “on an address” — it controls spendable UTXOs\n\n" +
      "When you pay, your wallet selects suitable UTXOs as inputs and creates new outputs:\n" +
      "• one output to the recipient\n" +
      "• often a “change” output back to you\n\n" +
      "This explains why payments can have multiple inputs and why change addresses exist."
  },
  whyImportant: {
    de:
      "UTXOs erklären viele Praxisfragen: Warum kommen Coins „zurück“? Warum sieht man mehrere Inputs? Und warum ist Privatsphäre beim Adress- und UTXO-Management so wichtig?",
    en:
      "UTXOs explain practical questions: Why do coins come “back”? Why multiple inputs? And why privacy matters in address/UTXO management."
  },
  summary: {
    de: "Bitcoin nutzt UTXOs statt Kontoständen. Zahlungen verbrauchen UTXOs und erzeugen neue Outputs (Empfänger + Change).",
    en: "Bitcoin uses UTXOs instead of account balances. Spending consumes UTXOs and creates new outputs (recipient + change)."
  },
  quiz: [
    {
      question: { de: "Wofür steht UTXO?", en: "What does UTXO stand for?" },
      options: [
        { id: "A", text: { de: "Universal Token Exchange Object", en: "Universal Token Exchange Object" } },
        { id: "B", text: { de: "Unspent Transaction Output", en: "Unspent Transaction Output" } },
        { id: "C", text: { de: "User Transfer eXchange Option", en: "User Transfer eXchange Option" } },
        { id: "D", text: { de: "Unified Transaction Order", en: "Unified Transaction Order" } }
      ],
      correctId: "B",
      explanation: {
        de: "UTXO bedeutet „nicht ausgegebener Transaktions-Output“.",
        en: "UTXO means “Unspent Transaction Output.”"
      }
    },
    {
      question: { de: "Warum gibt es oft „Wechselgeld“ bei Bitcoin?", en: "Why is there often “change” in Bitcoin?" },
      options: [
        { id: "A", text: { de: "Weil Gebühren zurückgezahlt werden", en: "Because fees are refunded" } },
        { id: "B", text: { de: "Weil Wallets immer zwei Empfänger haben", en: "Because wallets always have two recipients" } },
        { id: "C", text: { de: "Weil UTXOs als Inputs genutzt werden und der Rest als neuer Output zurückgeht", en: "Because UTXOs are used as inputs and the remainder returns as a new output" } },
        { id: "D", text: { de: "Weil die Blockchain den Betrag rät", en: "Because the blockchain guesses the amount" } }
      ],
      correctId: "C",
      explanation: {
        de: "Wenn ein UTXO größer ist als der Zahlbetrag, entsteht ein Change-Output.",
        en: "If a selected UTXO is larger than the payment, a change output is created."
      }
    },
    {
      question: { de: "Was kontrolliert ein Wallet im UTXO-Modell?", en: "What does a wallet control in the UTXO model?" },
      options: [
        { id: "A", text: { de: "Einen Kontostand pro Adresse", en: "One balance per address" } },
        { id: "B", text: { de: "UTXOs, die mit dem Private Key ausgegeben werden können", en: "UTXOs spendable with the private key" } },
        { id: "C", text: { de: "Eine zentrale Datenbank", en: "A central database" } },
        { id: "D", text: { de: "Nur den Bitcoin-Preis", en: "Only the bitcoin price" } }
      ],
      correctId: "B",
      explanation: {
        de: "Wallets verwalten Schlüssel, um UTXOs auszugeben.",
        en: "Wallets manage keys to spend UTXOs."
      }
    },
    {
      question: { de: "Welche Aussage ist korrekt?", en: "Which statement is correct?" },
      options: [
        { id: "A", text: { de: "Bitcoin hat Konten wie eine Bank", en: "Bitcoin has accounts like a bank" } },
        { id: "B", text: { de: "UTXOs sind wie digitale „Bausteine“, die ausgegeben werden", en: "UTXOs are like spendable digital “building blocks”" } },
        { id: "C", text: { de: "Ein UTXO ist immer eine Adresse", en: "A UTXO is always an address" } },
        { id: "D", text: { de: "Change ist ein Fehler", en: "Change is an error" } }
      ],
      correctId: "B",
      explanation: {
        de: "UTXOs sind Ausgaben (Outputs) früherer Transaktionen, die noch nicht ausgegeben wurden.",
        en: "UTXOs are outputs from prior transactions that haven’t been spent yet."
      }
    }
  ]
},
{
  id: 17,
  title: {
    de: "Confirmations: Wann gilt eine Zahlung als sicher?",
    en: "Confirmations: When is a payment secure?"
  },
  explanation: {
    de:
      "Wenn du eine Bitcoin-Transaktion sendest, ist sie zunächst „unbestätigt“ (unconfirmed). Sie wurde zwar ins Netzwerk verbreitet, aber noch nicht in einen Block aufgenommen.\n\n" +
      "Sobald ein Miner sie in einen Block aufnimmt, hat sie 1 Confirmation.\n" +
      "Jeder weitere Block, der danach folgt, erhöht die Confirmations (2, 3, 4 …).\n\n" +
      "Warum das wichtig ist: Je mehr Confirmations, desto schwerer ist es, die Transaktion nachträglich umzuschreiben.\n\n" +
      "Praxisregel (vereinfacht):\n" +
      "• Kleine Beträge: oft reichen 1–2 Confirmations\n" +
      "• Größere Beträge: häufig 3–6 Confirmations",
    en:
      "When you send a Bitcoin transaction, it starts as “unconfirmed.” It has propagated through the network but hasn’t been included in a block yet.\n\n" +
      "Once a miner includes it in a block, it has 1 confirmation.\n" +
      "Each additional block adds another confirmation (2, 3, 4 …).\n\n" +
      "Why it matters: The more confirmations, the harder it is to rewrite history.\n\n" +
      "Practical rule (simplified):\n" +
      "• Small amounts: 1–2 confirmations often suffice\n" +
      "• Larger amounts: commonly 3–6 confirmations"
  },
  whyImportant: {
    de:
      "Confirmations helfen dir, Risiko richtig einzuschätzen: Für einen Kaffee brauchst du nicht dieselbe Sicherheit wie für eine große Überweisung.",
    en:
      "Confirmations help you assess risk: you don’t need the same security for a coffee as for a large transfer."
  },
  summary: {
    de: "1 Confirmation = im Block. Mehr Confirmations = deutlich schwerer rückgängig zu machen.",
    en: "1 confirmation = in a block. More confirmations = much harder to reverse."
  },
  quiz: [
    {
      question: { de: "Wann hat eine Transaktion 1 Confirmation?", en: "When does a transaction have 1 confirmation?" },
      options: [
        { id: "A", text: { de: "Sobald du auf „Senden“ klickst", en: "As soon as you click send" } },
        { id: "B", text: { de: "Wenn sie im Netzwerk sichtbar ist", en: "When it’s visible on the network" } },
        { id: "C", text: { de: "Wenn sie in einen Block aufgenommen wurde", en: "When it’s included in a block" } },
        { id: "D", text: { de: "Wenn der Empfänger antwortet", en: "When the recipient replies" } }
      ],
      correctId: "C",
      explanation: {
        de: "1 Confirmation bedeutet: Die Transaktion ist in einem Block enthalten.",
        en: "1 confirmation means the transaction is included in a block."
      }
    },
    {
      question: { de: "Was passiert mit Confirmations, wenn neue Blöcke folgen?", en: "What happens to confirmations as new blocks are added?" },
      options: [
        { id: "A", text: { de: "Sie sinken", en: "They decrease" } },
        { id: "B", text: { de: "Sie bleiben gleich", en: "They stay the same" } },
        { id: "C", text: { de: "Sie steigen", en: "They increase" } },
        { id: "D", text: { de: "Sie werden zufällig", en: "They become random" } }
      ],
      correctId: "C",
      explanation: {
        de: "Jeder weitere Block erhöht die Confirmations um 1.",
        en: "Each additional block increases confirmations by 1."
      }
    },
    {
      question: { de: "Warum machen mehr Confirmations eine Zahlung sicherer?", en: "Why do more confirmations make a payment safer?" },
      options: [
        { id: "A", text: { de: "Weil dann Banken mitprüfen", en: "Because banks verify it" } },
        { id: "B", text: { de: "Weil dann die Transaktion schneller wird", en: "Because the transaction becomes faster" } },
        { id: "C", text: { de: "Weil ein Umschreiben der Historie immer mehr Arbeit erfordert", en: "Because rewriting history requires more work" } },
        { id: "D", text: { de: "Weil dann Gebühren zurückkommen", en: "Because fees get refunded" } }
      ],
      correctId: "C",
      explanation: {
        de: "Je tiefer die Transaktion in der Kette liegt, desto mehr Proof-of-Work müsste ein Angreifer überholen.",
        en: "The deeper it is in the chain, the more proof-of-work an attacker must outrun."
      }
    },
    {
      question: { de: "Welche Aussage ist als Praxisregel sinnvoll?", en: "Which is a reasonable practical rule?" },
      options: [
        { id: "A", text: { de: "0 Confirmations ist immer sicher", en: "0 confirmations is always safe" } },
        { id: "B", text: { de: "Für große Beträge wartet man oft mehrere Confirmations", en: "For large amounts, you often wait multiple confirmations" } },
        { id: "C", text: { de: "Confirmations sind nur Deko", en: "Confirmations are just decoration" } },
        { id: "D", text: { de: "Confirmations gibt es nur bei Altcoins", en: "Only altcoins have confirmations" } }
      ],
      correctId: "B",
      explanation: {
        de: "Je größer der Betrag, desto mehr Sicherheitsmarge ist üblich.",
        en: "The larger the amount, the more security margin is typical."
      }
    }
  ]
},
{
  id: 18,
  title: {
    de: "Mempool: Wo Transaktionen warten",
    en: "Mempool: Where transactions wait"
  },
  explanation: {
    de:
      "Der Mempool ist der „Wartebereich“ für unbestätigte Transaktionen.\n\n" +
      "Wenn du eine Transaktion sendest, landet sie zuerst im Mempool vieler Nodes.\n\n" +
      "Miner wählen typischerweise Transaktionen mit höheren Gebühren aus, weil Blockplatz begrenzt ist.\n\n" +
      "Wenn der Mempool voll ist (hohe Nachfrage), steigen Gebühren und Transaktionen mit sehr niedrigen Gebühren können länger warten.",
    en:
      "The mempool is the “waiting area” for unconfirmed transactions.\n\n" +
      "When you broadcast a transaction, it enters the mempool of many nodes.\n\n" +
      "Miners typically select higher-fee transactions first because block space is limited.\n\n" +
      "When the mempool is congested, fees rise and very low-fee transactions may wait longer."
  },
  whyImportant: {
    de:
      "Mempool-Wissen hilft dir praktisch: Du verstehst, warum eine Transaktion manchmal langsam ist und wie Gebühren Priorität beeinflussen.",
    en:
      "Mempool knowledge helps in practice: you’ll understand why a transaction can be slow and how fees affect priority."
  },
  summary: {
    de: "Der Mempool ist die Warteschlange für unbestätigte Transaktionen. Hohe Nachfrage → höhere Gebühren.",
    en: "The mempool is the queue for unconfirmed transactions. High demand → higher fees."
  },
  quiz: [
    {
      question: { de: "Was ist der Mempool?", en: "What is the mempool?" },
      options: [
        { id: "A", text: { de: "Eine Wallet", en: "A wallet" } },
        { id: "B", text: { de: "Ein Wartebereich für unbestätigte Transaktionen", en: "A waiting area for unconfirmed transactions" } },
        { id: "C", text: { de: "Ein Mining-Gerät", en: "A mining device" } },
        { id: "D", text: { de: "Ein Konto bei einer Börse", en: "An exchange account" } }
      ],
      correctId: "B",
      explanation: {
        de: "Unbestätigte Transaktionen liegen im Mempool, bis Miner sie in Blöcke aufnehmen.",
        en: "Unconfirmed transactions sit in the mempool until miners include them in blocks."
      }
    },
    {
      question: { de: "Warum wählen Miner oft Transaktionen mit höheren Gebühren?", en: "Why do miners often pick higher-fee transactions?" },
      options: [
        { id: "A", text: { de: "Weil sie die Nutzer kennen", en: "Because they know the users" } },
        { id: "B", text: { de: "Weil Blockplatz begrenzt ist und Gebühren Einnahmen sind", en: "Because block space is limited and fees are revenue" } },
        { id: "C", text: { de: "Weil niedrige Gebühren verboten sind", en: "Because low fees are illegal" } },
        { id: "D", text: { de: "Weil Wallets es verlangen", en: "Because wallets require it" } }
      ],
      correctId: "B",
      explanation: {
        de: "Miner maximieren Einnahmen pro Block, daher priorisieren sie höhere Gebühren.",
        en: "Miners maximize revenue per block, so they prioritize higher fees."
      }
    },
    {
      question: { de: "Was bedeutet ein voller Mempool meist?", en: "What does a congested mempool usually mean?" },
      options: [
        { id: "A", text: { de: "Keine Transaktionen existieren", en: "No transactions exist" } },
        { id: "B", text: { de: "Hohe Nachfrage und potenziell höhere Gebühren", en: "High demand and potentially higher fees" } },
        { id: "C", text: { de: "Bitcoin ist offline", en: "Bitcoin is offline" } },
        { id: "D", text: { de: "Mining stoppt", en: "Mining stops" } }
      ],
      correctId: "B",
      explanation: {
        de: "Viele wartende Transaktionen führen zu Wettbewerb um Blockplatz.",
        en: "Many waiting transactions create competition for block space."
      }
    },
    {
      question: { de: "Was kann bei sehr niedrigen Gebühren passieren?", en: "What can happen with very low fees?" },
      options: [
        { id: "A", text: { de: "Die Transaktion wird sofort bestätigt", en: "The transaction is confirmed instantly" } },
        { id: "B", text: { de: "Die Transaktion kann lange warten", en: "The transaction may wait a long time" } },
        { id: "C", text: { de: "Du bekommst extra Bitcoin", en: "You get extra bitcoin" } },
        { id: "D", text: { de: "Deine Wallet wird gesperrt", en: "Your wallet gets locked" } }
      ],
      correctId: "B",
      explanation: {
        de: "Wenn Miner höhere Gebühren bevorzugen, bleiben sehr niedrige Gebühren länger im Mempool.",
        en: "Since miners prefer higher fees, very low-fee transactions can stay in the mempool longer."
      }
    }
  ]
},
{
  id: 19,
  title: {
    de: "Finalität: Warum Bitcoin nicht „einfach zurückgebucht“ wird",
    en: "Finality: Why Bitcoin can’t be “charged back”"
  },
  explanation: {
    de:
      "Bei vielen Bank- oder Karten-Zahlungen gibt es Rückbuchungen (Chargebacks) oder Stornos.\n\n" +
      "Bitcoin ist anders: Sobald eine Transaktion ausreichend bestätigt ist, gilt sie praktisch als final.\n\n" +
      "Grund: Es gibt keine zentrale Instanz, die „zurückbucht“. Die Regeln sind im Protokoll und im Konsens der Nodes verankert.\n\n" +
      "Das ist ein Vorteil (Zahlungssicherheit für Händler), aber auch eine Verantwortung (du musst sorgfältig prüfen, bevor du sendest).",
    en:
      "Many bank or card payments allow chargebacks or reversals.\n\n" +
      "Bitcoin is different: once a transaction has enough confirmations, it is effectively final.\n\n" +
      "Reason: there is no central party to reverse it. Rules are enforced by the protocol and node consensus.\n\n" +
      "This is a benefit (payment certainty for merchants) but also a responsibility (you must verify before sending)."
  },
  whyImportant: {
    de:
      "Finalität ist eine Kern-Eigenschaft von Bitcoin. Sie schützt vor Betrug durch Rückbuchungen, verlangt aber Disziplin (Adresse/Betrag prüfen).",
    en:
      "Finality is a core Bitcoin property. It prevents chargeback fraud but requires careful checking (address/amount)."
  },
  summary: {
    de: "Bitcoin-Transaktionen sind nach genügend Confirmations praktisch final – es gibt keine zentrale Rückbuchung.",
    en: "After enough confirmations, Bitcoin transactions are effectively final—no central chargebacks."
  },
  quiz: [
    {
      question: { de: "Was bedeutet Finalität bei Bitcoin?", en: "What does finality mean in Bitcoin?" },
      options: [
        { id: "A", text: { de: "Transaktionen können jederzeit zurückgebucht werden", en: "Transactions can always be reversed" } },
        { id: "B", text: { de: "Nach Bestätigung ist eine Transaktion praktisch nicht mehr rückgängig zu machen", en: "After confirmation, a transaction is practically irreversible" } },
        { id: "C", text: { de: "Nur Banken entscheiden", en: "Only banks decide" } },
        { id: "D", text: { de: "Finalität gilt nur bei kleinen Beträgen", en: "Finality only applies to small amounts" } }
      ],
      correctId: "B",
      explanation: {
        de: "Mit Confirmations steigt die Sicherheit, und Rückbuchungen gibt es ohne zentrale Instanz nicht.",
        en: "Confirmations increase security, and without a central party, chargebacks don’t exist."
      }
    },
    {
      question: { de: "Warum gibt es keine einfache Rückbuchung?", en: "Why is there no simple chargeback?" },
      options: [
        { id: "A", text: { de: "Weil das Internet es verbietet", en: "Because the internet forbids it" } },
        { id: "B", text: { de: "Weil es keine zentrale Instanz gibt", en: "Because there is no central authority" } },
        { id: "C", text: { de: "Weil Miner es nicht mögen", en: "Because miners dislike it" } },
        { id: "D", text: { de: "Weil Wallets zu groß sind", en: "Because wallets are too large" } }
      ],
      correctId: "B",
      explanation: {
        de: "Bitcoin ist dezentral: niemand kann eine Zahlung einfach rückgängig machen.",
        en: "Bitcoin is decentralized: nobody can unilaterally reverse a payment."
      }
    },
    {
      question: { de: "Was ist ein Vorteil der Finalität?", en: "What is a benefit of finality?" },
      options: [
        { id: "A", text: { de: "Händler können Zahlungen nicht mehr verlieren durch Chargebacks", en: "Merchants can’t lose payments due to chargebacks" } },
        { id: "B", text: { de: "Gebühren verschwinden", en: "Fees disappear" } },
        { id: "C", text: { de: "Transaktionen werden geheim", en: "Transactions become secret" } },
        { id: "D", text: { de: "Bitcoin wird zentral", en: "Bitcoin becomes centralized" } }
      ],
      correctId: "A",
      explanation: {
        de: "Finalität reduziert Chargeback-Betrug – Zahlungssicherheit steigt.",
        en: "Finality reduces chargeback fraud and increases payment certainty."
      }
    },
    {
      question: { de: "Was ist eine Konsequenz für Nutzer?", en: "What is a consequence for users?" },
      options: [
        { id: "A", text: { de: "Man muss Adresse und Betrag sorgfältig prüfen", en: "You must carefully verify address and amount" } },
        { id: "B", text: { de: "Man kann immer zurückholen", en: "You can always recover funds" } },
        { id: "C", text: { de: "Man braucht ein Bankkonto", en: "You need a bank account" } },
        { id: "D", text: { de: "Man kann ohne Internet senden", en: "You can send without the internet" } }
      ],
      correctId: "A",
      explanation: {
        de: "Weil es keine zentrale Rückbuchung gibt, ist sorgfältiges Prüfen entscheidend.",
        en: "Because there’s no central reversal, careful checking is essential."
      }
    }
  ]
},
{
  id: 20,
  title: {
    de: "Nodes: Wer überprüft die Regeln wirklich?",
    en: "Nodes: Who actually enforces the rules?"
  },
  explanation: {
    de:
      "Nodes (Vollknoten) sind Computer, die die Bitcoin-Software ausführen und die Regeln selbst überprüfen.\n\n" +
      "Ein Full Node:\n" +
      "• lädt und speichert die Blockchain (oder prüft sie schrittweise)\n" +
      "• validiert Blöcke und Transaktionen nach festen Regeln\n" +
      "• akzeptiert nur gültige Blöcke\n\n" +
      "Wichtig: Miner produzieren Blöcke, aber Nodes entscheiden, ob sie gültig sind.\n\n" +
      "Das ist ein zentraler Punkt: Bitcoin ist kein „Miner-Königreich“. Regeln werden durch viele unabhängige Nodes durchgesetzt.",
    en:
      "Nodes (full nodes) are computers running Bitcoin software and independently verifying the rules.\n\n" +
      "A full node:\n" +
      "• downloads/stores the blockchain (or verifies it incrementally)\n" +
      "• validates blocks and transactions against strict rules\n" +
      "• only accepts valid blocks\n\n" +
      "Key point: Miners produce blocks, but nodes decide whether they are valid.\n\n" +
      "Bitcoin is not a “miners’ kingdom.” Rules are enforced by many independent nodes."
  },
  whyImportant: {
    de:
      "Nodes sind der Grund, warum Bitcoin Regeln nicht einfach „geändert“ werden können. Wer einen Node betreibt, stärkt Dezentralität und Unabhängigkeit.",
    en:
      "Nodes are why Bitcoin’s rules can’t be changed easily. Running a node strengthens decentralization and independence."
  },
  summary: {
    de: "Miner bauen Blöcke. Nodes prüfen und entscheiden, ob sie gültig sind – so werden Regeln dezentral durchgesetzt.",
    en: "Miners build blocks. Nodes verify and decide validity—this enforces rules in a decentralized way."
  },
  quiz: [
    {
      question: { de: "Was macht ein Full Node hauptsächlich?", en: "What does a full node mainly do?" },
      options: [
        { id: "A", text: { de: "Coins drucken", en: "Print coins" } },
        { id: "B", text: { de: "Regeln prüfen und nur gültige Blöcke akzeptieren", en: "Verify rules and accept only valid blocks" } },
        { id: "C", text: { de: "Werbung für Bitcoin machen", en: "Advertise Bitcoin" } },
        { id: "D", text: { de: "Passwörter speichern", en: "Store passwords" } }
      ],
      correctId: "B",
      explanation: {
        de: "Nodes validieren Transaktionen/Blöcke und setzen die Regeln durch.",
        en: "Nodes validate transactions/blocks and enforce the rules."
      }
    },
    {
      question: { de: "Wer „entscheidet“, ob ein Block gültig ist?", en: "Who decides whether a block is valid?" },
      options: [
        { id: "A", text: { de: "Nur Miner", en: "Only miners" } },
        { id: "B", text: { de: "Nur Börsen", en: "Only exchanges" } },
        { id: "C", text: { de: "Die Nodes, die Regeln prüfen", en: "Nodes that verify the rules" } },
        { id: "D", text: { de: "Ein CEO", en: "A CEO" } }
      ],
      correctId: "C",
      explanation: {
        de: "Miner produzieren Blöcke, aber die verteilten Nodes akzeptieren nur gültige.",
        en: "Miners produce blocks, but distributed nodes accept only valid ones."
      }
    },
    {
      question: { de: "Warum sind Nodes wichtig für Dezentralität?", en: "Why are nodes important for decentralization?" },
      options: [
        { id: "A", text: { de: "Weil sie den Kurs steuern", en: "Because they control price" } },
        { id: "B", text: { de: "Weil sie unabhängige Regelprüfung ermöglichen", en: "Because they enable independent rule verification" } },
        { id: "C", text: { de: "Weil sie Gebühren löschen", en: "Because they delete fees" } },
        { id: "D", text: { de: "Weil sie Coins verstecken", en: "Because they hide coins" } }
      ],
      correctId: "B",
      explanation: {
        de: "Viele unabhängige Prüfer verhindern zentrale Kontrolle über Regeln.",
        en: "Many independent verifiers prevent centralized control over rules."
      }
    },
    {
      question: { de: "Welche Aussage stimmt?", en: "Which statement is true?" },
      options: [
        { id: "A", text: { de: "Bitcoin-Regeln kann ein Miner allein ändern", en: "A miner alone can change Bitcoin rules" } },
        { id: "B", text: { de: "Nodes akzeptieren auch ungültige Blöcke", en: "Nodes accept invalid blocks" } },
        { id: "C", text: { de: "Nodes prüfen Regeln und schützen vor ungültigen Blöcken", en: "Nodes verify rules and protect against invalid blocks" } },
        { id: "D", text: { de: "Nodes sind nur für Design zuständig", en: "Nodes are only for design" } }
      ],
      correctId: "C",
      explanation: {
        de: "Nodes schützen das Netzwerk, indem sie nur regelkonforme Blöcke akzeptieren.",
        en: "Nodes protect the network by accepting only rule-compliant blocks."
      }
    }
  ]
},
{
  id: 21,
  title: {
    de: "Wallet-Typen: Custodial vs. Non-Custodial",
    en: "Wallet types: Custodial vs. non-custodial"
  },
  explanation: {
    de:
      "Eine Wallet ist ein Tool, das deine Schlüssel verwaltet und Transaktionen signiert. Es gibt zwei grundlegende Modelle:\n\n" +
      "1) Custodial Wallet (verwahrt durch Dritte)\n" +
      "• Du nutzt z. B. eine Börse/App, die deine Coins „für dich“ hält\n" +
      "• Du hast meist Login/Passwort, aber nicht die privaten Schlüssel\n" +
      "• Vorteile: einfach, Support\n" +
      "• Nachteile: Gegenparteirisiko (Drittanbieter kann ausfallen, sperren, gehackt werden)\n\n" +
      "2) Non-Custodial Wallet (Self-Custody)\n" +
      "• Du kontrollierst die privaten Schlüssel selbst\n" +
      "• Du bist verantwortlich für Backup & Sicherheit\n" +
      "• Vorteile: volle Kontrolle\n" +
      "• Nachteile: mehr Verantwortung\n\n" +
      "Merksatz: Not your keys, not your coins.",
    en:
      "A wallet is a tool that manages your keys and signs transactions. There are two basic models:\n\n" +
      "1) Custodial wallet (held by a third party)\n" +
      "• You use an exchange/app that holds coins “for you”\n" +
      "• You usually have a login/password, but not the private keys\n" +
      "• Pros: easy, support\n" +
      "• Cons: counterparty risk (provider can fail, freeze, get hacked)\n\n" +
      "2) Non-custodial wallet (self-custody)\n" +
      "• You control the private keys\n" +
      "• You’re responsible for backups & security\n" +
      "• Pros: full control\n" +
      "• Cons: more responsibility\n\n" +
      "Rule of thumb: Not your keys, not your coins."
  },
  whyImportant: {
    de:
      "Das ist die wichtigste Entscheidung für Anfänger: Bequemlichkeit vs. Kontrolle. Wer Self-Custody versteht, kann Risiken bewusst steuern.",
    en:
      "This is the most important beginner decision: convenience vs control. Understanding self-custody helps you manage risk consciously."
  },
  summary: {
    de: "Custodial = Dritter hält Schlüssel. Non-Custodial = du hältst Schlüssel. Kontrolle folgt dem Private Key.",
    en: "Custodial = third party holds keys. Non-custodial = you hold keys. Control follows the private key."
  },
  quiz: [
    {
      question: { de: "Was bedeutet „custodial“?", en: "What does “custodial” mean?" },
      options: [
        { id: "A", text: { de: "Du hältst deine Keys selbst", en: "You hold your keys yourself" } },
        { id: "B", text: { de: "Ein Dritter verwahrt deine Keys", en: "A third party holds your keys" } },
        { id: "C", text: { de: "Du brauchst kein Backup", en: "You don’t need backups" } },
        { id: "D", text: { de: "Es gibt keine Gebühren", en: "There are no fees" } }
      ],
      correctId: "B",
      explanation: {
        de: "Custodial heißt: Verwahrung durch einen Anbieter, nicht durch dich.",
        en: "Custodial means: a provider holds custody of your keys."
      }
    },
    {
      question: { de: "Was ist ein Nachteil von Custodial Wallets?", en: "What is a disadvantage of custodial wallets?" },
      options: [
        { id: "A", text: { de: "Du hast keine Apps", en: "You can’t use apps" } },
        { id: "B", text: { de: "Gegenparteirisiko", en: "Counterparty risk" } },
        { id: "C", text: { de: "Du brauchst Internet", en: "You need internet" } },
        { id: "D", text: { de: "Bitcoin funktioniert nicht", en: "Bitcoin won’t work" } }
      ],
      correctId: "B",
      explanation: {
        de: "Wenn der Anbieter ausfällt oder sperrt, kannst du nicht frei verfügen.",
        en: "If the provider fails or freezes access, you may lose control."
      }
    },
    {
      question: { de: "Was ist ein Vorteil von Non-Custodial Wallets?", en: "What is a benefit of non-custodial wallets?" },
      options: [
        { id: "A", text: { de: "Keine Verantwortung", en: "No responsibility" } },
        { id: "B", text: { de: "Volle Kontrolle über die Keys", en: "Full control over the keys" } },
        { id: "C", text: { de: "Garantie auf Gewinne", en: "Guaranteed profits" } },
        { id: "D", text: { de: "Keine Sicherung nötig", en: "No backup needed" } }
      ],
      correctId: "B",
      explanation: {
        de: "Bei Self-Custody kontrollierst du die privaten Schlüssel und damit die Coins.",
        en: "With self-custody, you control the private keys and thus the coins."
      }
    },
    {
      question: { de: "Was bedeutet „Not your keys, not your coins“?", en: "What does “Not your keys, not your coins” mean?" },
      options: [
        { id: "A", text: { de: "Keys sind unwichtig", en: "Keys don’t matter" } },
        { id: "B", text: { de: "Wer Keys kontrolliert, kontrolliert die Coins", en: "Who controls the keys controls the coins" } },
        { id: "C", text: { de: "Coins sind immer weg", en: "Coins are always lost" } },
        { id: "D", text: { de: "Nur Miner haben Keys", en: "Only miners have keys" } }
      ],
      correctId: "B",
      explanation: {
        de: "Kontrolle folgt den privaten Schlüsseln – nicht dem Login.",
        en: "Control follows private keys—not a login."
      }
    }
  ]
},
{
  id: 22,
  title: {
    de: "Seed Phrase: Dein Master-Backup",
    en: "Seed phrase: Your master backup"
  },
  explanation: {
    de:
      "Viele Wallets zeigen dir beim Einrichten eine Seed Phrase (meist 12 oder 24 Wörter).\n\n" +
      "Diese Wörter sind ein menschenlesbares Backup für den Zugang zu deinen Keys. Wer die Seed Phrase hat, kann die Wallet wiederherstellen und die Coins kontrollieren.\n\n" +
      "Wichtig:\n" +
      "• Seed Phrase niemals digital teilen (Screenshots, Cloud, Messenger)\n" +
      "• am besten offline auf Papier oder Metall sichern\n" +
      "• vor Verlust und vor Zugriff Dritter schützen\n\n" +
      "Die Seed Phrase ist das wichtigste Sicherheitsobjekt in Self-Custody.",
    en:
      "Many wallets show a seed phrase during setup (usually 12 or 24 words).\n\n" +
      "These words are a human-readable backup for accessing your keys. Anyone with the seed phrase can restore the wallet and control the coins.\n\n" +
      "Important:\n" +
      "• Never share or store the seed phrase digitally (screenshots, cloud, messengers)\n" +
      "• ideally back it up offline on paper or metal\n" +
      "• protect it from loss and from unauthorized access\n\n" +
      "In self-custody, the seed phrase is the single most important security item."
  },
  whyImportant: {
    de:
      "Wenn du Self-Custody nutzt, ist die Seed Phrase dein „Generalschlüssel“. Mit ihr kann man alles wiederherstellen – im Guten wie im Schlechten.",
    en:
      "If you use self-custody, your seed phrase is your “master key.” It can restore everything—for better or worse."
  },
  summary: {
    de: "Seed Phrase = Master-Backup. Wer sie hat, kontrolliert die Wallet. Offline sichern, niemals digital teilen.",
    en: "Seed phrase = master backup. Whoever has it controls the wallet. Store offline, never share digitally."
  },
  quiz: [
    {
      question: { de: "Wozu dient eine Seed Phrase?", en: "What is a seed phrase for?" },
      options: [
        { id: "A", text: { de: "Zum Erhöhen der Gebühren", en: "To increase fees" } },
        { id: "B", text: { de: "Zum Wiederherstellen der Wallet", en: "To restore the wallet" } },
        { id: "C", text: { de: "Zum Mining", en: "For mining" } },
        { id: "D", text: { de: "Zum Ändern der Blockchain", en: "To change the blockchain" } }
      ],
      correctId: "B",
      explanation: {
        de: "Die Seed Phrase ist das Backup, mit dem du deine Wallet wiederherstellen kannst.",
        en: "The seed phrase is the backup you use to restore your wallet."
      }
    },
    {
      question: { de: "Wer kann mit deiner Seed Phrase etwas anfangen?", en: "Who can use your seed phrase?" },
      options: [
        { id: "A", text: { de: "Nur du", en: "Only you" } },
        { id: "B", text: { de: "Jeder, der sie hat", en: "Anyone who has it" } },
        { id: "C", text: { de: "Nur Banken", en: "Only banks" } },
        { id: "D", text: { de: "Nur Miner", en: "Only miners" } }
      ],
      correctId: "B",
      explanation: {
        de: "Seed Phrase = Zugriff auf die Keys. Besitz genügt.",
        en: "Seed phrase = access to keys. Possession is enough."
      }
    },
    {
      question: { de: "Was ist eine schlechte Praxis?", en: "What is a bad practice?" },
      options: [
        { id: "A", text: { de: "Offline auf Papier sichern", en: "Backing it up on paper offline" } },
        { id: "B", text: { de: "In der Cloud speichern", en: "Storing it in the cloud" } },
        { id: "C", text: { de: "In Metall gravieren", en: "Engraving it in metal" } },
        { id: "D", text: { de: "An einem sicheren Ort verwahren", en: "Keeping it in a secure place" } }
      ],
      correctId: "B",
      explanation: {
        de: "Cloud/Screenshots erhöhen das Risiko, dass Dritte Zugriff erhalten.",
        en: "Cloud/screenshot storage increases the risk of unauthorized access."
      }
    },
    {
      question: { de: "Warum ist die Seed Phrase so kritisch?", en: "Why is the seed phrase so critical?" },
      options: [
        { id: "A", text: { de: "Weil sie den Bitcoin-Preis steuert", en: "Because it controls Bitcoin’s price" } },
        { id: "B", text: { de: "Weil sie die Wallet vollständig wiederherstellen kann", en: "Because it can fully restore the wallet" } },
        { id: "C", text: { de: "Weil sie Transaktionen schneller macht", en: "Because it makes transactions faster" } },
        { id: "D", text: { de: "Weil sie Gebühren senkt", en: "Because it lowers fees" } }
      ],
      correctId: "B",
      explanation: {
        de: "Seed Phrase = Master-Backup für alle Keys. Damit ist vollständige Kontrolle möglich.",
        en: "Seed phrase = master backup for all keys. It enables full control."
      }
    }
  ]
},
{
  id: 23,
  title: {
    de: "Hardware Wallet: Wann und warum?",
    en: "Hardware wallet: When and why?"
  },
  explanation: {
    de:
      "Eine Hardware Wallet ist ein spezielles Gerät, das private Schlüssel besonders sicher verwahrt.\n\n" +
      "Der große Vorteil: Der private Schlüssel verlässt das Gerät nicht. Transaktionen werden im Gerät signiert.\n\n" +
      "Typischer Einsatz:\n" +
      "• für langfristige Aufbewahrung (Savings)\n" +
      "• bei größeren Beträgen\n\n" +
      "Wichtig in der Praxis:\n" +
      "• nur original kaufen (kein Gebrauchtkauf)\n" +
      "• Seed Phrase sicher offline aufbewahren\n" +
      "• Gerät schützt – aber dein Backup bleibt entscheidend",
    en:
      "A hardware wallet is a dedicated device that stores private keys securely.\n\n" +
      "Key advantage: the private key never leaves the device. Transactions are signed on the device.\n\n" +
      "Typical use cases:\n" +
      "• long-term storage (savings)\n" +
      "• larger amounts\n\n" +
      "Practical tips:\n" +
      "• buy new from trusted sources (avoid second-hand)\n" +
      "• store the seed phrase offline safely\n" +
      "• the device helps—but your backup is still critical"
  },
  whyImportant: {
    de:
      "Für größere Beträge ist eine Hardware Wallet oft der beste Kompromiss aus Sicherheit und Bedienbarkeit. Sie reduziert Risiken durch Malware auf dem Computer/Handy.",
    en:
      "For larger amounts, a hardware wallet is often the best balance of security and usability. It reduces malware risk on your phone/computer."
  },
  summary: {
    de: "Hardware Wallet = Schlüssel bleiben im Gerät, Signatur passiert dort. Ideal für langfristige Aufbewahrung und größere Beträge.",
    en: "Hardware wallet = keys stay on the device; signing happens there. Ideal for long-term storage and larger amounts."
  },
  quiz: [
    {
      question: { de: "Was ist der Hauptvorteil einer Hardware Wallet?", en: "What is the main advantage of a hardware wallet?" },
      options: [
        { id: "A", text: { de: "Sie erhöht den Bitcoin-Preis", en: "It increases Bitcoin’s price" } },
        { id: "B", text: { de: "Der private Schlüssel verlässt das Gerät nicht", en: "The private key never leaves the device" } },
        { id: "C", text: { de: "Sie macht Mining schneller", en: "It makes mining faster" } },
        { id: "D", text: { de: "Sie gibt dir neue Bitcoins", en: "It gives you new bitcoins" } }
      ],
      correctId: "B",
      explanation: {
        de: "Hardware Wallets signieren im Gerät, sodass Keys nicht am PC/Handy exponiert werden.",
        en: "Hardware wallets sign on-device so keys aren’t exposed on your phone/computer."
      }
    },
    {
      question: { de: "Wann ist eine Hardware Wallet besonders sinnvoll?", en: "When is a hardware wallet especially useful?" },
      options: [
        { id: "A", text: { de: "Für langfristige Aufbewahrung größerer Beträge", en: "For long-term storage of larger amounts" } },
        { id: "B", text: { de: "Nur für Chat-Nachrichten", en: "Only for chat messages" } },
        { id: "C", text: { de: "Nur wenn du keine Seed Phrase willst", en: "Only if you don’t want a seed phrase" } },
        { id: "D", text: { de: "Nur bei 0 Gebühren", en: "Only when fees are zero" } }
      ],
      correctId: "A",
      explanation: {
        de: "Je mehr Wert du sicherst, desto wichtiger ist isolierte Schlüsselverwahrung.",
        en: "The more value you store, the more important isolated key storage becomes."
      }
    },
    {
      question: { de: "Was bleibt trotz Hardware Wallet entscheidend?", en: "What remains critical even with a hardware wallet?" },
      options: [
        { id: "A", text: { de: "Der Kurs", en: "The price" } },
        { id: "B", text: { de: "Das Backup der Seed Phrase", en: "Backing up the seed phrase" } },
        { id: "C", text: { de: "Die Farbe des Geräts", en: "The device color" } },
        { id: "D", text: { de: "Das Mining", en: "Mining" } }
      ],
      correctId: "B",
      explanation: {
        de: "Wenn du Seed Phrase verlierst oder sie jemand findet, ist die Sicherheit weg – Gerät hin oder her.",
        en: "If you lose the seed or someone gets it, security is gone regardless of the device."
      }
    },
    {
      question: { de: "Welche Kaufempfehlung ist sinnvoll?", en: "Which buying recommendation is sensible?" },
      options: [
        { id: "A", text: { de: "Gebraucht kaufen, ist günstiger", en: "Buy used, it’s cheaper" } },
        { id: "B", text: { de: "Nur original/neu aus vertrauenswürdigen Quellen kaufen", en: "Buy new/original from trusted sources" } },
        { id: "C", text: { de: "Nur von unbekannten Kleinanzeigen", en: "Only from random classifieds" } },
        { id: "D", text: { de: "Kaufen ist egal", en: "Doesn’t matter where you buy" } }
      ],
      correctId: "B",
      explanation: {
        de: "Manipulation bei gebrauchten Geräten ist ein reales Risiko. Neu/original reduziert das Risiko.",
        en: "Tampering is a real risk with used devices. New/original reduces that risk."
      }
    }
  ]
},
{
  id: 24,
  title: {
    de: "Hot Wallet vs. Cold Storage: Risiko richtig verstehen",
    en: "Hot wallet vs. cold storage: Understanding risk"
  },
  explanation: {
    de:
      "„Hot“ bedeutet: Schlüssel sind auf einem internetfähigen Gerät verfügbar (z. B. Handy/PC). Das ist bequem, aber risikoreicher.\n\n" +
      "„Cold Storage“ bedeutet: Schlüssel sind offline bzw. nicht direkt online erreichbar (z. B. Hardware Wallet korrekt genutzt). Das ist sicherer, aber weniger bequem.\n\n" +
      "Praktische Einteilung:\n" +
      "• Hot Wallet = „Geldbörse“ für Alltag\n" +
      "• Cold Storage = „Tresor“ für Ersparnisse\n\n" +
      "Wichtig: Cold Storage ist kein magisches Label – es hängt von deiner konkreten Nutzung und deinem Backup ab.",
    en:
      "“Hot” means keys are available on an internet-connected device (phone/PC). Convenient, but higher risk.\n\n" +
      "“Cold storage” means keys are offline or not directly reachable online (e.g., a properly used hardware wallet). Safer, but less convenient.\n\n" +
      "Practical split:\n" +
      "• Hot wallet = “spending wallet” for daily use\n" +
      "• Cold storage = “vault” for savings\n\n" +
      "Important: cold storage isn’t a magic label—it depends on how you use it and how you protect your backup."
  },
  whyImportant: {
    de:
      "Viele Sicherheitsprobleme entstehen, weil alles auf einer Hot Wallet liegt. Wenn du trennst, reduzierst du Risiko massiv.",
    en:
      "Many security failures happen because everything sits in a hot wallet. Separating funds dramatically reduces risk."
  },
  summary: {
    de: "Hot Wallet = bequem, höheres Risiko. Cold Storage = sicherer, weniger bequem. Nutze Hot für Alltag, Cold für Savings.",
    en: "Hot wallet = convenient, higher risk. Cold storage = safer, less convenient. Hot for spending, cold for savings."
  },
  quiz: [
    {
      question: { de: "Was beschreibt eine Hot Wallet am besten?", en: "What best describes a hot wallet?" },
      options: [
        { id: "A", text: { de: "Schlüssel sind offline und isoliert", en: "Keys are offline and isolated" } },
        { id: "B", text: { de: "Schlüssel sind auf einem internetfähigen Gerät verfügbar", en: "Keys are available on an internet-connected device" } },
        { id: "C", text: { de: "Wallet ohne Seed Phrase", en: "A wallet without a seed phrase" } },
        { id: "D", text: { de: "Wallet nur für Miner", en: "A wallet only for miners" } }
      ],
      correctId: "B",
      explanation: {
        de: "Hot bedeutet: online erreichbar – praktisch, aber risikoreicher.",
        en: "Hot means: online-accessible—convenient but riskier."
      }
    },
    {
      question: { de: "Was ist ein sinnvolles Modell für Nutzer?", en: "What is a sensible model for users?" },
      options: [
        { id: "A", text: { de: "Alles in Hot Wallet", en: "Keep everything in a hot wallet" } },
        { id: "B", text: { de: "Hot für Alltag, Cold für Ersparnisse", en: "Hot for daily spending, cold for savings" } },
        { id: "C", text: { de: "Cold nur für kleine Beträge", en: "Cold only for small amounts" } },
        { id: "D", text: { de: "Wallets sind egal", en: "Wallets don’t matter" } }
      ],
      correctId: "B",
      explanation: {
        de: "Trennung reduziert Risiko und hält Bedienbarkeit für den Alltag.",
        en: "Separation reduces risk while keeping daily usability."
      }
    },
    {
      question: { de: "Ist „Cold Storage“ immer automatisch sicher?", en: "Is “cold storage” automatically safe?" },
      options: [
        { id: "A", text: { de: "Ja, immer", en: "Yes, always" } },
        { id: "B", text: { de: "Nein, es hängt von Nutzung und Backup ab", en: "No, it depends on usage and backups" } },
        { id: "C", text: { de: "Nur wenn der Kurs steigt", en: "Only if price goes up" } },
        { id: "D", text: { de: "Nur bei 6 Confirmations", en: "Only with 6 confirmations" } }
      ],
      correctId: "B",
      explanation: {
        de: "Sicherheit hängt vom Setup, der Seed Phrase und dem Umgang damit ab.",
        en: "Security depends on setup, your seed phrase, and operational behavior."
      }
    },
    {
      question: { de: "Was ist der größte Vorteil von Cold Storage?", en: "What is the biggest advantage of cold storage?" },
      options: [
        { id: "A", text: { de: "Schnellere Transaktionen", en: "Faster transactions" } },
        { id: "B", text: { de: "Geringeres Risiko durch Offline/Isolation", en: "Lower risk due to offline/isolation" } },
        { id: "C", text: { de: "Keine Gebühren", en: "No fees" } },
        { id: "D", text: { de: "Mehr Coins", en: "More coins" } }
      ],
      correctId: "B",
      explanation: {
        de: "Wenn Keys nicht online exponiert sind, sinkt das Angriffsrisiko deutlich.",
        en: "If keys aren’t exposed online, attack risk is significantly lower."
      }
    }
  ]
},
{
  id: 25,
  title: {
    de: "Typische Bitcoin-Scams: So erkennst du sie",
    en: "Common Bitcoin scams: How to spot them"
  },
  explanation: {
    de:
      "Weil Bitcoin irreversibel ist und Nutzer selbst Verantwortung tragen, ist der Scam-Faktor hoch. Typische Betrugsarten:\n\n" +
      "• „Sende X, du bekommst 2X zurück“ (Giveaway-Scams)\n" +
      "• Fake-Support (z. B. „Wallet-Support“ in DMs)\n" +
      "• Phishing-Websites, die Seed Phrase/Passwörter abfragen\n" +
      "• Malware/Apps, die Seed Phrase auslesen\n" +
      "• Investment-Versprechen mit garantierten Renditen\n\n" +
      "Goldene Regeln:\n" +
      "• Niemand braucht deine Seed Phrase.\n" +
      "• Es gibt keine garantierten Gewinne.\n" +
      "• Prüfe Links/Apps doppelt.\n" +
      "• Nutze offizielle Quellen.",
    en:
      "Because Bitcoin is irreversible and users carry responsibility, scams are common. Typical scams include:\n\n" +
      "• “Send X and get 2X back” (giveaway scams)\n" +
      "• Fake support (e.g., “wallet support” in DMs)\n" +
      "• Phishing sites asking for seed phrases/passwords\n" +
      "• Malware/apps stealing seed phrases\n" +
      "• Investment promises with guaranteed returns\n\n" +
      "Golden rules:\n" +
      "• Nobody needs your seed phrase.\n" +
      "• There are no guaranteed profits.\n" +
      "• Double-check links/apps.\n" +
      "• Use official sources."
  },
  whyImportant: {
    de:
      "Die meisten Verluste passieren nicht durch Technik, sondern durch Betrug. Wer diese Muster erkennt, schützt sich und sein Umfeld.",
    en:
      "Most losses happen not due to tech, but due to scams. Recognizing patterns protects you and the people around you."
  },
  summary: {
    de: "Scams zielen oft auf Seed Phrases und Gier. Regel: Niemals Seed teilen, keine „Garantie“-Renditen glauben, Links prüfen.",
    en: "Scams target seed phrases and greed. Rule: never share your seed, distrust “guaranteed” returns, verify links."
  },
  quiz: [
    {
      question: { de: "Welche Aussage ist ein typisches Scam-Muster?", en: "Which is a typical scam pattern?" },
      options: [
        { id: "A", text: { de: "„Niemand braucht deine Seed Phrase“", en: "“Nobody needs your seed phrase”" } },
        { id: "B", text: { de: "„Sende BTC und du bekommst mehr zurück“", en: "“Send BTC and you’ll get more back”" } },
        { id: "C", text: { de: "„Prüfe Links doppelt“", en: "“Double-check links”" } },
        { id: "D", text: { de: "„Nutze offizielle Quellen“", en: "“Use official sources”" } }
      ],
      correctId: "B",
      explanation: {
        de: "Giveaway-Scams versprechen oft „Sende X, bekomme 2X zurück“ – das ist fast immer Betrug.",
        en: "Giveaway scams often promise “send X, get 2X back”—almost always a scam."
      }
    },
    {
      question: { de: "Was solltest du NIEMALS an Dritte geben?", en: "What should you NEVER share with others?" },
      options: [
        { id: "A", text: { de: "Deine Empfangsadresse", en: "Your receiving address" } },
        { id: "B", text: { de: "Deine Seed Phrase", en: "Your seed phrase" } },
        { id: "C", text: { de: "Die Blockhöhe", en: "The block height" } },
        { id: "D", text: { de: "Die Netzwerkgebühr", en: "The network fee" } }
      ],
      correctId: "B",
      explanation: {
        de: "Wer die Seed Phrase hat, kann die Wallet wiederherstellen und Coins stehlen.",
        en: "Anyone with the seed phrase can restore your wallet and steal funds."
      }
    },
    {
      question: { de: "Welche Aussage ist am seriösesten?", en: "Which statement is most credible?" },
      options: [
        { id: "A", text: { de: "„Garantierte 20% Rendite pro Monat“", en: "“Guaranteed 20% monthly return”" } },
        { id: "B", text: { de: "„Ich brauche deine Seed Phrase für Support“", en: "“I need your seed phrase for support”" } },
        { id: "C", text: { de: "„Es gibt keine garantierten Gewinne“", en: "“There are no guaranteed profits”" } },
        { id: "D", text: { de: "„Sende zuerst, dann reden wir“", en: "“Send first, then we talk”" } }
      ],
      correctId: "C",
      explanation: {
        de: "Seriöse Aufklärung warnt vor garantierten Renditen und fordert keine Seeds.",
        en: "Credible education warns against guaranteed returns and never asks for seeds."
      }
    },
    {
      question: { de: "Was ist eine gute Schutzmaßnahme?", en: "What is a good protective measure?" },
      options: [
        { id: "A", text: { de: "Links aus DMs blind anklicken", en: "Click links from DMs blindly" } },
        { id: "B", text: { de: "Apps nur aus offiziellen Quellen installieren", en: "Install apps only from official sources" } },
        { id: "C", text: { de: "Seed Phrase in Notes-App speichern", en: "Store seed phrase in notes app" } },
        { id: "D", text: { de: "Passwort an Support schicken", en: "Send password to support" } }
      ],
      correctId: "B",
      explanation: {
        de: "Offizielle Quellen reduzieren das Risiko von Fake-Apps und Malware.",
        en: "Official sources reduce the risk of fake apps and malware."
      }
    }
  ]
},
{
  id: 26,
  title: {
    de: "Lightning Network: Bitcoin für schnelle Zahlungen",
    en: "Lightning Network: Bitcoin for fast payments"
  },
  explanation: {
    de:
      "Das Lightning Network ist eine zweite Ebene („Layer 2“) auf Bitcoin, die schnelle und sehr günstige Zahlungen ermöglicht.\n\n" +
      "Grundidee:\n" +
      "• Statt jede Kleinzahlung direkt auf die Blockchain zu schreiben, öffnen zwei Parteien einen Zahlungskanal.\n" +
      "• Innerhalb des Kanals können sie beliebig oft hin- und herzahlen.\n" +
      "• Nur das Öffnen/Schließen (oder bestimmte Updates) landen als On-Chain-Transaktion.\n\n" +
      "Dadurch entstehen:\n" +
      "• extrem schnelle Zahlungen (oft in Sekunden)\n" +
      "• sehr niedrige Gebühren\n\n" +
      "Lightning eignet sich besonders für Alltag (Kaffee, Tickets, Micro-Payments), während On-Chain eher für größere Beträge und Settlement genutzt wird.",
    en:
      "The Lightning Network is a second layer (“Layer 2”) on top of Bitcoin that enables fast and very low-cost payments.\n\n" +
      "Core idea:\n" +
      "• Instead of writing every small payment to the blockchain, two parties open a payment channel.\n" +
      "• Inside the channel, they can pay back and forth many times.\n" +
      "• Only opening/closing (or certain updates) touch the blockchain.\n\n" +
      "Result:\n" +
      "• very fast payments (often seconds)\n" +
      "• very low fees\n\n" +
      "Lightning is great for everyday use (coffee, tickets, micropayments), while on-chain is often used for larger amounts and settlement."
  },
  whyImportant: {
    de:
      "Lightning zeigt, wie Bitcoin in der Praxis skalieren kann: Du bekommst Geschwindigkeit und niedrige Kosten, ohne die Sicherheit des Bitcoin-Basislayers zu verlieren.",
    en:
      "Lightning shows how Bitcoin can scale in practice: you get speed and low fees while keeping Bitcoin’s base-layer security model."
  },
  summary: {
    de: "Lightning ist Layer 2: Zahlungen passieren in Kanälen, nur Öffnen/Schließen geht on-chain – dadurch schnell & günstig.",
    en: "Lightning is Layer 2: payments happen in channels; only open/close is on-chain—fast and cheap."
  },
  quiz: [
    {
      question: { de: "Was ist das Lightning Network?", en: "What is the Lightning Network?" },
      options: [
        { id: "A", text: { de: "Ein neuer Coin", en: "A new coin" } },
        { id: "B", text: { de: "Ein Layer-2-Zahlungsnetzwerk auf Bitcoin", en: "A Layer 2 payment network on Bitcoin" } },
        { id: "C", text: { de: "Eine Bank-App", en: "A banking app" } },
        { id: "D", text: { de: "Ein Mining-Verfahren", en: "A mining method" } }
      ],
      correctId: "B",
      explanation: {
        de: "Lightning ist eine zweite Ebene, die schnelle Zahlungen über Kanäle ermöglicht.",
        en: "Lightning is a second layer enabling fast payments via channels."
      }
    },
    {
      question: { de: "Warum ist Lightning oft günstiger als On-Chain?", en: "Why is Lightning often cheaper than on-chain?" },
      options: [
        { id: "A", text: { de: "Weil es keine Transaktionen gibt", en: "Because there are no transactions" } },
        { id: "B", text: { de: "Weil nicht jede Kleinzahlung in einen Block muss", en: "Because not every small payment needs a block" } },
        { id: "C", text: { de: "Weil Miner keine Gebühren wollen", en: "Because miners don’t want fees" } },
        { id: "D", text: { de: "Weil es zentral ist", en: "Because it’s centralized" } }
      ],
      correctId: "B",
      explanation: {
        de: "Viele Zahlungen passieren off-chain im Kanal; on-chain nur Kanalaktionen.",
        en: "Many payments happen off-chain in channels; on-chain is mainly for channel operations."
      }
    },
    {
      question: { de: "Wofür eignet sich Lightning besonders?", en: "What is Lightning especially good for?" },
      options: [
        { id: "A", text: { de: "Kleine, schnelle Alltagszahlungen", en: "Small, fast everyday payments" } },
        { id: "B", text: { de: "Das Ersetzen von Wallets", en: "Replacing wallets" } },
        { id: "C", text: { de: "Das Drucken neuer Coins", en: "Printing new coins" } },
        { id: "D", text: { de: "Das Ändern der 21-Mio-Grenze", en: "Changing the 21M cap" } }
      ],
      correctId: "A",
      explanation: {
        de: "Lightning ist für schnelle Micropayments gebaut.",
        en: "Lightning is built for fast micropayments."
      }
    },
    {
      question: { de: "Was landet typischerweise on-chain bei Lightning?", en: "What typically ends up on-chain with Lightning?" },
      options: [
        { id: "A", text: { de: "Jede einzelne Zahlung", en: "Every single payment" } },
        { id: "B", text: { de: "Nur das Öffnen/Schließen (und bestimmte Updates)", en: "Only opening/closing (and certain updates)" } },
        { id: "C", text: { de: "Keine Daten", en: "No data" } },
        { id: "D", text: { de: "Nur der Empfängername", en: "Only the recipient name" } }
      ],
      correctId: "B",
      explanation: {
        de: "Lightning verlagert viele Zahlungen off-chain; on-chain ist primär für Kanal-Transaktionen.",
        en: "Lightning moves many payments off-chain; on-chain is mainly for channel transactions."
      }
    }
  ]
},
{
  id: 27,
  title: {
    de: "Bitcoin-Privatsphäre: Was öffentlich ist und was du tun kannst",
    en: "Bitcoin privacy: What’s public and what you can do"
  },
  explanation: {
    de:
      "Bitcoin ist nicht automatisch „anonym“. Die Blockchain ist öffentlich: Transaktionen und Beträge sind sichtbar.\n\n" +
      "Was meist NICHT direkt sichtbar ist:\n" +
      "• dein Klarname\n" +
      "Aber: Wenn eine Adresse mit deiner Identität verknüpft wird (z. B. durch Börse, KYC, Veröffentlichung), kann dein Transaktionsverhalten leichter nachverfolgt werden.\n\n" +
      "Praktische Privatsphäre-Tipps:\n" +
      "• Adressen nicht wiederverwenden\n" +
      "• Vorsicht beim Teilen von Empfangsadressen öffentlich\n" +
      "• Für fortgeschrittene Nutzer: Coin Control, eigene Node, CoinJoin/PayJoin (je nach Kontext)\n\n" +
      "Ziel ist nicht „perfekte Anonymität“, sondern bewusstes Risikomanagement.",
    en:
      "Bitcoin is not automatically “anonymous.” The blockchain is public: transactions and amounts are visible.\n\n" +
      "What’s usually NOT directly visible:\n" +
      "• your real name\n" +
      "But: if an address is linked to your identity (e.g., via an exchange/KYC or by publishing it), your activity becomes easier to track.\n\n" +
      "Practical privacy tips:\n" +
      "• avoid address reuse\n" +
      "• be careful when sharing receiving addresses publicly\n" +
      "• advanced: coin control, running your own node, CoinJoin/PayJoin (context-dependent)\n\n" +
      "The goal isn’t “perfect anonymity,” but informed risk management."
  },
  whyImportant: {
    de:
      "Privatsphäre ist Sicherheit: Wenn Leute sehen, wie viel du besitzt oder wohin du zahlst, kann das Risiken erzeugen. Kleine Gewohnheiten verbessern Privatsphäre deutlich.",
    en:
      "Privacy is security: if others can see how much you hold or where you pay, it can create risks. Small habits can greatly improve privacy."
  },
  summary: {
    de: "Bitcoin ist pseudonym, nicht anonym. Blockchain ist öffentlich – Adress-Wiederverwendung und Identitäts-Leaks reduzieren Privatsphäre.",
    en: "Bitcoin is pseudonymous, not anonymous. The chain is public—address reuse and identity leaks reduce privacy."
  },
  quiz: [
    {
      question: { de: "Ist Bitcoin automatisch anonym?", en: "Is Bitcoin automatically anonymous?" },
      options: [
        { id: "A", text: { de: "Ja, immer", en: "Yes, always" } },
        { id: "B", text: { de: "Nein, die Blockchain ist öffentlich (pseudonym)", en: "No, the blockchain is public (pseudonymous)" } },
        { id: "C", text: { de: "Nur bei großen Beträgen", en: "Only for large amounts" } },
        { id: "D", text: { de: "Nur bei Lightning", en: "Only on Lightning" } }
      ],
      correctId: "B",
      explanation: {
        de: "Transaktionen sind öffentlich, nur Identitäten sind nicht automatisch verknüpft.",
        en: "Transactions are public; identities aren’t automatically attached."
      }
    },
    {
      question: { de: "Was verschlechtert Privatsphäre typischerweise?", en: "What typically worsens privacy?" },
      options: [
        { id: "A", text: { de: "Adress-Wiederverwendung", en: "Address reuse" } },
        { id: "B", text: { de: "Offline-Backups", en: "Offline backups" } },
        { id: "C", text: { de: "Confirmations", en: "Confirmations" } },
        { id: "D", text: { de: "Blocks", en: "Blocks" } }
      ],
      correctId: "A",
      explanation: {
        de: "Wenn du dieselbe Adresse oft nutzt, wird dein Zahlungsprofil leichter analysierbar.",
        en: "Reusing the same address makes your payment profile easier to analyze."
      }
    },
    {
      question: { de: "Was ist ein sinnvoller Privatsphäre-Tipp für Einsteiger?", en: "A sensible beginner privacy tip is…" },
      options: [
        { id: "A", text: { de: "Seed Phrase online speichern", en: "Store seed phrase online" } },
        { id: "B", text: { de: "Adressen nicht wiederverwenden", en: "Avoid reusing addresses" } },
        { id: "C", text: { de: "Private Key teilen", en: "Share your private key" } },
        { id: "D", text: { de: "Transaktionen öffentlich posten", en: "Post transactions publicly" } }
      ],
      correctId: "B",
      explanation: {
        de: "Nicht-Wiederverwendung reduziert die einfache Verknüpfung deiner Zahlungen.",
        en: "Avoiding reuse reduces easy linkage between your payments."
      }
    },
    {
      question: { de: "Was bedeutet „pseudonym“ in diesem Kontext?", en: "What does “pseudonymous” mean here?" },
      options: [
        { id: "A", text: { de: "Niemand kann irgendetwas sehen", en: "Nobody can see anything" } },
        { id: "B", text: { de: "Man sieht Adressen/Transaktionen, aber nicht automatisch den Namen", en: "You see addresses/transactions, but not automatically a real name" } },
        { id: "C", text: { de: "Es ist komplett anonym", en: "It’s completely anonymous" } },
        { id: "D", text: { de: "Es ist zentral verwaltet", en: "It’s centrally managed" } }
      ],
      correctId: "B",
      explanation: {
        de: "Die Kette ist transparent, Identitäten sind nicht standardmäßig eingebaut.",
        en: "The chain is transparent; identities aren’t built-in by default."
      }
    }
  ]
},
{
  id: 28,
  title: {
    de: "Sicherheit in der Praxis: 7 Regeln für Einsteiger",
    en: "Practical security: 7 rules for beginners"
  },
  explanation: {
    de:
      "Bitcoin-Sicherheit ist weniger Technik und mehr gute Gewohnheiten. Hier sind 7 Regeln, die dich vor den häufigsten Fehlern schützen:\n\n" +
      "1) Seed Phrase offline sichern (nie digital teilen)\n" +
      "2) Niemandem Private Key/Seed geben – niemals\n" +
      "3) Kleine Beträge zuerst testen (Test-Transaktion)\n" +
      "4) Adressen/Beträge sorgfältig prüfen (Copy/Paste + Kontrolle)\n" +
      "5) Updates nur aus offiziellen Quellen (Apps/Wallets)\n" +
      "6) Trenne Alltag (Hot) und Ersparnisse (Cold)\n" +
      "7) Bleib skeptisch bei „Garantien“ und Zeitdruck\n\n" +
      "Wenn du diese Regeln befolgst, bist du bereits deutlich sicherer als die meisten Anfänger.",
    en:
      "Bitcoin security is less about fancy tech and more about good habits. Here are 7 rules that prevent the most common mistakes:\n\n" +
      "1) Store your seed phrase offline (never share digitally)\n" +
      "2) Never share private keys/seed—ever\n" +
      "3) Test with small amounts first\n" +
      "4) Verify addresses/amounts carefully (copy/paste + review)\n" +
      "5) Install updates only from official sources\n" +
      "6) Separate spending (hot) and savings (cold)\n" +
      "7) Be skeptical of “guarantees” and urgency pressure\n\n" +
      "Following these rules makes you safer than most beginners."
  },
  whyImportant: {
    de:
      "Du brauchst kein Profi zu sein. Wenn du nur wenige Grundregeln einhältst, vermeidest du die größten und teuersten Fehler.",
    en:
      "You don’t need to be a pro. A few core rules help you avoid the biggest and most expensive mistakes."
  },
  summary: {
    de: "Sicherheit = gute Gewohnheiten: Seed offline, nichts teilen, testen, prüfen, offizielle Quellen, Hot/Cold trennen, skeptisch bleiben.",
    en: "Security = good habits: seed offline, share nothing, test, verify, official sources, separate hot/cold, stay skeptical."
  },
  quiz: [
    {
      question: { de: "Welche Regel ist die wichtigste?", en: "Which rule is the most important?" },
      options: [
        { id: "A", text: { de: "Seed Phrase digital speichern", en: "Store seed phrase digitally" } },
        { id: "B", text: { de: "Seed Phrase offline sichern und geheim halten", en: "Store seed phrase offline and keep it secret" } },
        { id: "C", text: { de: "Jeden Link anklicken", en: "Click every link" } },
        { id: "D", text: { de: "Nur große Beträge senden", en: "Only send large amounts" } }
      ],
      correctId: "B",
      explanation: {
        de: "Seed/Keys sind die Kontrolle. Offline + geheim ist die Basis.",
        en: "Seed/keys are control. Offline + secret is the foundation."
      }
    },
    {
      question: { de: "Warum sind Test-Transaktionen sinnvoll?", en: "Why are test transactions useful?" },
      options: [
        { id: "A", text: { de: "Weil sie Gebühren erhöhen", en: "Because they increase fees" } },
        { id: "B", text: { de: "Weil sie Risiken reduzieren, bevor große Beträge gesendet werden", en: "Because they reduce risk before sending large amounts" } },
        { id: "C", text: { de: "Weil sie Mining beschleunigen", en: "Because they speed up mining" } },
        { id: "D", text: { de: "Weil sie anonym machen", en: "Because they make you anonymous" } }
      ],
      correctId: "B",
      explanation: {
        de: "Ein kleiner Test bestätigt, dass Adresse/Workflow stimmen.",
        en: "A small test confirms the address/workflow is correct."
      }
    },
    {
      question: { de: "Welche Aussage ist ein rotes Flag?", en: "Which statement is a red flag?" },
      options: [
        { id: "A", text: { de: "„Nimm dir Zeit und prüfe alles“", en: "“Take your time and verify everything”" } },
        { id: "B", text: { de: "„Garantierte Rendite – nur heute!“", en: "“Guaranteed returns—today only!”" } },
        { id: "C", text: { de: "„Nutze offizielle Quellen“", en: "“Use official sources”" } },
        { id: "D", text: { de: "„Trenne Hot und Cold“", en: "“Separate hot and cold”" } }
      ],
      correctId: "B",
      explanation: {
        de: "Garantierte Renditen und Zeitdruck sind typische Scam-Strategien.",
        en: "Guaranteed returns and urgency pressure are classic scam tactics."
      }
    },
    {
      question: { de: "Was ist eine gute Praxis beim Senden?", en: "What is good practice when sending?" },
      options: [
        { id: "A", text: { de: "Adresse nicht prüfen", en: "Don’t verify the address" } },
        { id: "B", text: { de: "Adresse/Betrag sorgfältig prüfen", en: "Carefully verify address/amount" } },
        { id: "C", text: { de: "Seed Phrase eingeben", en: "Enter your seed phrase" } },
        { id: "D", text: { de: "Nur per DM schicken", en: "Only send via DM" } }
      ],
      correctId: "B",
      explanation: {
        de: "Bitcoin ist irreversibel – Prüfen schützt vor teuren Fehlern.",
        en: "Bitcoin is irreversible—verification prevents costly mistakes."
      }
    }
  ]
},
{
  id: 29,
  title: {
    de: "Bitcoin in 5 Schritten: Vom Einstieg bis zur Self-Custody",
    en: "Bitcoin in 5 steps: From first buy to self-custody"
  },
  explanation: {
    de:
      "Hier ist ein pragmatischer Ablauf für Einsteiger – ohne unnötige Komplexität:\n\n" +
      "1) Grundwissen: Verstehe Keys, Seed Phrase, Irreversibilität\n" +
      "2) Kleine Beträge: Starte mit einem Betrag, der „nicht wehtut“\n" +
      "3) Wallet einrichten: Non-Custodial Wallet + Seed Phrase offline sichern\n" +
      "4) Test senden: Sende eine kleine Testmenge auf deine eigene Wallet\n" +
      "5) Sicherheit skalieren: Für größere Beträge → Hardware Wallet + Hot/Cold Trennung\n\n" +
      "Wichtig: In deinem Tempo. Sicherheit geht vor Geschwindigkeit.",
    en:
      "Here’s a pragmatic beginner path—without unnecessary complexity:\n\n" +
      "1) Fundamentals: understand keys, seed phrase, irreversibility\n" +
      "2) Small amounts: start with a “won’t hurt” amount\n" +
      "3) Set up a wallet: non-custodial wallet + store seed phrase offline\n" +
      "4) Test transfer: send a small test amount to your own wallet\n" +
      "5) Scale security: for larger amounts → hardware wallet + hot/cold separation\n\n" +
      "Important: go at your own pace. Security before speed."
  },
  whyImportant: {
    de:
      "Viele Anfänger machen alles auf einmal und überfordern sich. Dieser Ablauf reduziert Fehler und baut Vertrauen auf.",
    en:
      "Many beginners try to do everything at once and get overwhelmed. This sequence reduces mistakes and builds confidence."
  },
  summary: {
    de: "Starte klein, lerne Basics, sichere Seed offline, teste Transfers, skaliere Sicherheit (Hardware + Hot/Cold).",
    en: "Start small, learn basics, store seed offline, test transfers, then scale security (hardware + hot/cold)."
  },
  quiz: [
    {
      question: { de: "Warum sollte man klein anfangen?", en: "Why should you start small?" },
      options: [
        { id: "A", text: { de: "Weil große Beträge verboten sind", en: "Because large amounts are forbidden" } },
        { id: "B", text: { de: "Weil man Abläufe testen kann und Fehler weniger kosten", en: "Because you can test workflows and mistakes cost less" } },
        { id: "C", text: { de: "Weil Fees dann immer null sind", en: "Because fees are always zero" } },
        { id: "D", text: { de: "Weil das Mining sonst stoppt", en: "Because mining would stop" } }
      ],
      correctId: "B",
      explanation: {
        de: "Kleine Beträge erlauben sichere Tests ohne großes Risiko.",
        en: "Small amounts let you test safely with minimal risk."
      }
    },
    {
      question: { de: "Was ist Schritt 3 im empfohlenen Ablauf?", en: "What is step 3 in the suggested path?" },
      options: [
        { id: "A", text: { de: "Große Beträge kaufen", en: "Buy large amounts" } },
        { id: "B", text: { de: "Wallet einrichten und Seed offline sichern", en: "Set up a wallet and store the seed offline" } },
        { id: "C", text: { de: "Coins an Support schicken", en: "Send coins to support" } },
        { id: "D", text: { de: "Blockchain löschen", en: "Delete the blockchain" } }
      ],
      correctId: "B",
      explanation: {
        de: "Wallet + Seed-Backup sind die Grundlage für Self-Custody.",
        en: "Wallet + seed backup are the foundation of self-custody."
      }
    },
    {
      question: { de: "Warum sind Test-Transfers empfohlen?", en: "Why are test transfers recommended?" },
      options: [
        { id: "A", text: { de: "Weil sie den Kurs erhöhen", en: "Because they raise the price" } },
        { id: "B", text: { de: "Weil sie bestätigen, dass Adresse und Prozess stimmen", en: "Because they confirm the address and process are correct" } },
        { id: "C", text: { de: "Weil sie Gebühren entfernen", en: "Because they remove fees" } },
        { id: "D", text: { de: "Weil sie Wallets anonym machen", en: "Because they make wallets anonymous" } }
      ],
      correctId: "B",
      explanation: {
        de: "Ein kleiner Test vermeidet teure Fehler bei großen Beträgen.",
        en: "A small test prevents costly mistakes with larger amounts."
      }
    },
    {
      question: { de: "Wofür ist eine Hardware Wallet typischerweise sinnvoll?", en: "What is a hardware wallet typically useful for?" },
      options: [
        { id: "A", text: { de: "Für tägliche Mini-Zahlungen", en: "For daily tiny payments" } },
        { id: "B", text: { de: "Für langfristige Aufbewahrung größerer Beträge", en: "For long-term storage of larger amounts" } },
        { id: "C", text: { de: "Zum Mining", en: "For mining" } },
        { id: "D", text: { de: "Um Seed Phrase zu teilen", en: "To share your seed phrase" } }
      ],
      correctId: "B",
      explanation: {
        de: "Hardware Wallets sind ideal für Savings und reduzieren Online-Angriffsfläche.",
        en: "Hardware wallets are ideal for savings and reduce online attack surface."
      }
    }
  ]
},
{
  id: 30,
  title: {
    de: "Abschluss: Was du jetzt kannst (und was als Nächstes kommt)",
    en: "Final lesson: What you can do now (and what’s next)"
  },
  explanation: {
    de:
      "Glückwunsch – du hast die Grundlagen verstanden.\n\n" +
      "Du weißt jetzt:\n" +
      "• was Bitcoin und Blockchain sind (und was nicht)\n" +
      "• warum Proof of Work Sicherheit schafft\n" +
      "• wie Transaktionen, Mempool und Confirmations funktionieren\n" +
      "• wie Wallets, Keys und Seed Phrases zusammenhängen\n" +
      "• wie du dich vor Scams schützt\n\n" +
      "Nächste sinnvolle Schritte:\n" +
      "• übe mit kleinen Beträgen (Test-Transaktionen)\n" +
      "• lerne, wie du Gebühren sinnvoll wählst\n" +
      "• richte bei Bedarf Hardware Wallet + Cold Storage ein\n" +
      "• vertiefe Lightning für Alltag\n\n" +
      "Wichtig: Wissen + gute Gewohnheiten = Sicherheit.\n\n" +
      "Wenn du den Kurs bestanden hast, kannst du jetzt dein Zertifikat erstellen.",
    en:
      "Congrats—you now understand the fundamentals.\n\n" +
      "You now know:\n" +
      "• what Bitcoin and blockchain are (and what they aren’t)\n" +
      "• why Proof of Work creates security\n" +
      "• how transactions, mempool and confirmations work\n" +
      "• how wallets, keys and seed phrases fit together\n" +
      "• how to protect yourself from scams\n\n" +
      "Good next steps:\n" +
      "• practice with small amounts (test transfers)\n" +
      "• learn how to choose fees sensibly\n" +
      "• if needed: set up a hardware wallet + cold storage\n" +
      "• dive deeper into Lightning for everyday use\n\n" +
      "Remember: knowledge + good habits = security.\n\n" +
      "If you’ve passed, you can now generate your certificate."
  },
  whyImportant: {
    de:
      "Ein Kurs ist nur dann wertvoll, wenn er zu sicherem Handeln führt. Diese Zusammenfassung hilft dir, das Gelernte in der Praxis umzusetzen.",
    en:
      "A course is only valuable if it leads to safer action. This wrap-up helps you apply what you learned in real life."
  },
  summary: {
    de: "Du kennst die Basics, kannst Risiken einschätzen und hast einen klaren nächsten Schritt: üben, sichern, klein starten, dann skalieren.",
    en: "You know the basics, can assess risks, and have a clear next path: practice, secure, start small, then scale."
  },
  quiz: [
    {
      question: { de: "Was ist ein Kernprinzip von Bitcoin-Sicherheit?", en: "What is a core principle of Bitcoin security?" },
      options: [
        { id: "A", text: { de: "Seed Phrase teilen, damit Support hilft", en: "Share your seed phrase so support can help" } },
        { id: "B", text: { de: "Gute Gewohnheiten und sorgfältiges Prüfen", en: "Good habits and careful verification" } },
        { id: "C", text: { de: "Nur auf den Preis schauen", en: "Only watch the price" } },
        { id: "D", text: { de: "Alles in eine Hot Wallet legen", en: "Put everything in one hot wallet" } }
      ],
      correctId: "B",
      explanation: {
        de: "Sicherheit entsteht aus richtigen Prozessen: Backup, Prüfung, Skepsis, Trennung.",
        en: "Security comes from good processes: backups, verification, skepticism, separation."
      }
    },
    {
      question: { de: "Welcher nächste Schritt ist sinnvoll nach dem Kurs?", en: "What is a sensible next step after the course?" },
      options: [
        { id: "A", text: { de: "Große Beträge ohne Tests senden", en: "Send large amounts without tests" } },
        { id: "B", text: { de: "Mit kleinen Beträgen üben und Test-Transaktionen machen", en: "Practice with small amounts and do test transfers" } },
        { id: "C", text: { de: "Seed Phrase in die Cloud laden", en: "Upload seed phrase to the cloud" } },
        { id: "D", text: { de: "Links aus DMs anklicken", en: "Click links from DMs" } }
      ],
      correctId: "B",
      explanation: {
        de: "Üben mit kleinen Beträgen reduziert Risiko und festigt Abläufe.",
        en: "Practicing with small amounts reduces risk and builds confidence."
      }
    },
    {
      question: { de: "Welche Aussage ist korrekt?", en: "Which statement is correct?" },
      options: [
        { id: "A", text: { de: "Bitcoin ist wie eine Banküberweisung mit Rückbuchung", en: "Bitcoin is like a bank transfer with chargebacks" } },
        { id: "B", text: { de: "Wer den Private Key/Seed hat, kontrolliert die Coins", en: "Whoever has the private key/seed controls the coins" } },
        { id: "C", text: { de: "Scams sind selten", en: "Scams are rare" } },
        { id: "D", text: { de: "Confirmations sind unwichtig", en: "Confirmations don’t matter" } }
      ],
      correctId: "B",
      explanation: {
        de: "Kontrolle folgt dem privaten Schlüssel bzw. der Seed Phrase.",
        en: "Control follows the private key / seed phrase."
      }
    },
    {
      question: { de: "Wofür ist Lightning besonders geeignet?", en: "What is Lightning especially suitable for?" },
      options: [
        { id: "A", text: { de: "Schnelle, günstige Alltagstransaktionen", en: "Fast, low-cost everyday transactions" } },
        { id: "B", text: { de: "Das Ändern der 21-Mio-Grenze", en: "Changing the 21M cap" } },
        { id: "C", text: { de: "Das Drucken neuer Bitcoins", en: "Printing new bitcoins" } },
        { id: "D", text: { de: "Das Löschen des Mempools", en: "Deleting the mempool" } }
      ],
      correctId: "A",
      explanation: {
        de: "Lightning ist Layer 2 für schnelle Zahlungen mit niedrigen Gebühren.",
        en: "Lightning is a Layer 2 designed for fast payments with low fees."
      }
    }
  ]
}





];
