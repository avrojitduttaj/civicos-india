"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslation } from "@/hooks/useTranslation";
import { Accessibility, Globe, Menu, X } from "lucide-react";

export default function Navbar() {
  const { language, setLanguage, t } = useTranslation();
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [isA11yMode, setIsA11yMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleA11y = () => {
    setIsA11yMode(!isA11yMode);
    document.documentElement.classList.toggle("a11y-mode");
  };

  const languages = [
    { code: "en", label: "English" },
    { code: "hi", label: "हिंदी" },
    { code: "mr", label: "मराठी" },
    { code: "bn", label: "বাংলা" },
    { code: "ta", label: "தமிழ்" },
    { code: "te", label: "తెలుగు" },
    { code: "kn", label: "ಕನ್ನಡ" },
    { code: "gu", label: "ગુજરાતી" },
    { code: "ml", label: "മലയാളം" },
    { code: "pa", label: "ਪੰਜਾਬੀ" },
    { code: "ur", label: "اردو" },
    { code: "or", label: "ଓଡ଼ିଆ" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-linear-to-br from-brand-orange via-white to-brand-green border border-border flex items-center justify-center shadow-sm">
            <div className="w-3 h-3 bg-brand-black rounded-full" />
          </div>
          <span className="font-heading font-black text-xl tracking-tight text-foreground group-hover:opacity-80 transition-opacity">
            CivicOS <span className="text-brand-orange">India</span>
          </span>
        </Link>

        {/* Desktop Controls */}
        <div className="hidden md:flex items-center gap-4">
          <div className="relative">
            <button 
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="flex items-center gap-2 text-sm font-bold text-foreground/80 hover:text-foreground px-3 py-2 rounded-lg hover:bg-surface transition-colors"
            >
              <Globe className="w-4 h-4" /> {languages.find(l => l.code === language)?.label || "Language"}
            </button>
            {langMenuOpen && (
              <div className="absolute top-full right-0 mt-2 w-48 bg-background border border-border rounded-xl shadow-lg overflow-hidden py-1">
                {languages.map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => { setLanguage(lang.code as any); setLangMenuOpen(false); }}
                    className={`w-full text-left px-4 py-2 text-sm font-medium hover:bg-surface ${language === lang.code ? 'text-brand-orange bg-brand-orange/5' : 'text-foreground'}`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          
          <button 
            onClick={toggleA11y}
            className={`p-2 rounded-lg transition-colors border ${isA11yMode ? 'bg-brand-orange text-white border-brand-orange' : 'bg-surface hover:bg-surface-hover border-border text-foreground'}`}
            title="Toggle Accessibility Mode"
          >
            <Accessibility className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden p-2 text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
    </nav>
  );
}
