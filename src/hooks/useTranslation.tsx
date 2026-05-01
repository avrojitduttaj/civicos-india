"use client";

import { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "hi" | "mr" | "bn" | "ta" | "te" | "kn" | "gu" | "ml" | "pa" | "ur" | "or";

interface TranslationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

// A simple dictionary for critical UI elements to avoid network calls for everything
const dictionary: Record<string, Record<Language, string>> = {
  "ReadyCheck": {
    en: "ReadyCheck Bharat", hi: "रेडचेक भारत", mr: "रेडचेक भारत", bn: "রেডচেক ভারত", ta: "ரெடிசெக் பாரத்", te: "రెడీచెక్ భారత్", kn: "ರೆಡಿಚೆಕ್ ಭಾರತ್", gu: "રેડીચેક ભારત", ml: "റെഡിചെക്ക് ഭാരത്", pa: "ਰੈਡੀਚੈਕ ਭਾਰਤ", ur: "ریڈی چیک بھارت", or: "ରେଡିଚେକ୍ ଭାରତ"
  },
  "Command Center": {
    en: "Bharat Command Center", hi: "भारत कमांड सेंटर", mr: "भारत कमांड सेंटर", bn: "ভারত কমান্ড সেন্টার", ta: "பாரத் கட்டளை மையம்", te: "భారత్ కమాండ్ సెంటర్", kn: "ಭಾರತ್ ಕಮಾಂಡ್ ಸೆಂಟರ್", gu: "ભારત કમાન્ડ સેન્ટર", ml: "ഭാരത് കമാൻഡ് സെന്റർ", pa: "ਭਾਰਤ ਕਮਾਂਡ ਸੈਂਟਰ", ur: "بھارت کمانڈ سینٹر", or: "ଭାରତ କମାଣ୍ଡ ସେଣ୍ଟର"
  }
};

export function TranslationProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const saved = localStorage.getItem("civicos-lang") as Language;
    if (saved) setLanguageState(saved);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("civicos-lang", lang);
  };

  const t = (text: string) => {
    if (language === "en") return text;
    // Fast path: dictionary lookup
    if (dictionary[text] && dictionary[text][language]) {
      return dictionary[text][language];
    }
    // Fallback if not in dictionary (real implementation would call translate API via SWR or Server Action)
    return `[${language}] ${text}`;
  };

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </TranslationContext.Provider>
  );
}

export const useTranslation = () => {
  const context = useContext(TranslationContext);
  if (!context) throw new Error("useTranslation must be used within a TranslationProvider");
  return context;
};
