"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ShieldCheck, MapPin, Bot, LayoutDashboard, Accessibility, Globe, Fingerprint, Lock } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col overflow-x-hidden">
      <Navbar />

      <main className="flex-1 flex flex-col">
        {/* HERO SECTION - Saffron/White/Green gradients */}
        <section className="relative pt-24 pb-32 px-4 overflow-hidden">
          {/* Background Gradients (Indian Flag Vibe) */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-20 dark:opacity-10 blur-[100px] pointer-events-none z-0">
            <div className="absolute top-0 left-0 w-1/2 h-full bg-brand-orange rounded-full" />
            <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-green rounded-full" />
          </div>

          <div className="max-w-5xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-sm font-bold mb-6 border border-brand-orange/20">
                <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
                The Future of Digital Democracy
              </div>
              <h1 className="text-5xl md:text-7xl font-heading font-black tracking-tight mb-6">
                Go from <span className="text-foreground/50">Confused Citizen</span> to <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-orange to-brand-green">Ready Voter</span> in Minutes.
              </h1>
              <p className="text-xl text-foreground/70 mb-10 max-w-2xl mx-auto">
                Check EPIC readiness, find polling booths, compare candidates, get reminders, and become vote-ready in under 3 minutes.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/dashboard" className="w-full sm:w-auto px-8 py-4 bg-brand-orange hover:bg-brand-orange/90 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-xl shadow-brand-orange/20">
                  Check Readiness <ArrowRight className="w-5 h-5" />
                </Link>
                <button className="w-full sm:w-auto px-8 py-4 bg-surface hover:bg-surface-hover text-foreground border border-border rounded-2xl font-bold transition-transform active:scale-95">
                  View Demo
                </button>
              </div>

              {/* Trust Badges */}
              <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm font-bold text-foreground/60">
                <div className="flex items-center gap-2"><Lock className="w-4 h-4 text-brand-orange" /> Privacy First</div>
                <div className="flex items-center gap-2"><Globe className="w-4 h-4 text-brand-green" /> Multilingual by Default</div>
                <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-brand-saffron" /> India Scale Ready</div>
                <div className="flex items-center gap-2"><Accessibility className="w-4 h-4 text-brand-orange" /> Accessibility Enabled</div>
              </div>
            </motion.div>

            {/* Dashboard Preview Animation */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-16 relative max-w-4xl mx-auto"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
              <div className="rounded-t-3xl border-t border-x border-border bg-surface shadow-2xl p-6 overflow-hidden">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-brand-green/50" />
                  </div>
                </div>
                
                {/* Mock Ashoka Chakra / Radial Progress */}
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="relative w-48 h-48 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="40" fill="transparent" stroke="var(--color-border)" strokeWidth="4" />
                      {/* Spoked styling for Indian theme */}
                      <circle cx="50" cy="50" r="40" fill="transparent" stroke="var(--brand-orange)" strokeWidth="8" strokeDasharray="251.2" strokeDashoffset="0" className="opacity-20" />
                      <motion.circle
                        cx="50" cy="50" r="40" fill="transparent" stroke="var(--brand-green)" strokeWidth="8"
                        strokeDasharray={251.2}
                        initial={{ strokeDashoffset: 251.2 }}
                        animate={{ strokeDashoffset: 0 }}
                        transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute flex flex-col items-center">
                      <span className="text-4xl font-bold font-heading">100%</span>
                      <span className="text-xs font-bold text-foreground/50 tracking-widest uppercase">Ready</span>
                    </div>
                  </div>
                  
                  <div className="flex-1 w-full space-y-4">
                    <div className="h-12 bg-background rounded-xl border border-border flex items-center px-4 w-full"><div className="w-1/2 h-2 rounded-full bg-brand-orange/20" /></div>
                    <div className="h-12 bg-background rounded-xl border border-border flex items-center px-4 w-full"><div className="w-3/4 h-2 rounded-full bg-brand-green/20" /></div>
                    <div className="h-12 bg-background rounded-xl border border-border flex items-center px-4 w-full"><div className="w-1/3 h-2 rounded-full bg-brand-saffron/20" /></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FEATURES BENTO GRID */}
        <section className="py-24 bg-surface px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading font-black mb-12 text-center">Engineered for Democracy</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 bg-background p-8 rounded-3xl border border-border shadow-sm hover:shadow-lg transition-shadow">
                <Fingerprint className="w-10 h-10 text-brand-orange mb-4" />
                <h3 className="text-2xl font-bold mb-2">Aadhaar-Grade Security</h3>
                <p className="text-foreground/70">Your data stays on your device. We verify your EPIC eligibility securely without ever storing your Personally Identifiable Information (PII) on our servers.</p>
              </div>
              
              <div className="bg-background p-8 rounded-3xl border border-border shadow-sm hover:shadow-lg transition-shadow">
                <Bot className="w-10 h-10 text-brand-green mb-4" />
                <h3 className="text-2xl font-bold mb-2">CiviBot AI</h3>
                <p className="text-foreground/70">Confused about a candidate's affidavit? Our Gemini-powered AI explains complex measures in simple terms.</p>
              </div>

              <div className="bg-background p-8 rounded-3xl border border-border shadow-sm hover:shadow-lg transition-shadow">
                <LayoutDashboard className="w-10 h-10 text-brand-saffron mb-4" />
                <h3 className="text-2xl font-bold mb-2">Candidate Lens</h3>
                <p className="text-foreground/70">We summarize candidate affidavits, criminal records, and key issues using AI.</p>
              </div>

              <div className="md:col-span-2 bg-background p-8 rounded-3xl border border-border shadow-sm overflow-hidden relative hover:shadow-lg transition-shadow">
                <MapPin className="w-10 h-10 text-brand-orange mb-4 relative z-10" />
                <h3 className="text-2xl font-bold mb-2 relative z-10">Intelligent Logistics (Booth Seva)</h3>
                <p className="text-foreground/70 relative z-10 max-w-md">We map the fastest route to your polling booth and provide hyperlocal alerts for traffic delays or long queues.</p>
                <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4">
                  <MapPin className="w-64 h-64" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ACCESSIBILITY TRUST SECTION */}
        <section className="py-24 px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="w-16 h-16 bg-brand-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Globe className="w-8 h-8 text-brand-green" />
            </div>
            <h2 className="text-3xl md:text-4xl font-heading font-black mb-6">Built for Every Citizen of Bharat</h2>
            <p className="text-xl text-foreground/70 mb-8 max-w-2xl mx-auto">
              Available in 12+ Indian languages. CivicOS includes built-in high-contrast themes, dyslexia-friendly fonts, and keyboard navigation support out of the box. 
            </p>
            <Link href="/dashboard" className="inline-flex items-center gap-2 px-8 py-4 bg-foreground hover:bg-foreground/90 text-background rounded-2xl font-bold transition-transform active:scale-95 shadow-xl">
              Experience the platform <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-12 px-4 bg-surface text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-brand-orange via-white to-brand-green border border-border flex items-center justify-center">
            <div className="w-2 h-2 bg-brand-black rounded-full" />
          </div>
          <span className="font-heading font-black text-lg">CivicOS India</span>
        </div>
        <p className="text-sm text-foreground/50">Built for the Google Antigravity Hackathon.</p>
      </footer>
    </div>
  );
}

