"use client";

import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import ReadyCheck from "@/components/ReadyCheck";
import CivicCommandCenter, { RoadmapTask } from "@/components/CivicCommandCenter";
import ChunavTimeline from "@/components/ChunavTimeline";
import CandidateLens from "@/components/CandidateLens";
import BoothSeva from "@/components/BoothSeva";
import CiviBot from "@/components/CiviBot";
import { useTranslation } from "@/hooks/useTranslation";
import { Lightbulb } from "lucide-react";
import { LiveBadge, EstimatedBadge, OfflineBadge } from "@/components/Badges";

export default function Dashboard() {
  const { t, language } = useTranslation();
  const [readyScore, setReadyScore] = useState<number>(0);
  const [eligibilityChecked, setEligibilityChecked] = useState(false);
  const [candidateViewed, setCandidateViewed] = useState(false);
  const [calendarAdded, setCalendarAdded] = useState(false);

  // Calculate score dynamically based on task completion
  const readinessScore = useMemo(() => {
    let score = readyScore; // Up to 75 from ReadyCheck
    if (candidateViewed) score += 15;
    if (language) score += 10; // Language selected gives 10 points
    return Math.min(score, 100);
  }, [readyScore, candidateViewed, language]);

  const tasks: RoadmapTask[] = [
    { id: "eligibility", label: t("Complete ReadyCheck Bharat"), isComplete: eligibilityChecked },
    { id: "ballot", label: t("Review Candidate Lens"), isComplete: candidateViewed },
    { id: "calendar", label: t("Add Elections to Calendar"), isComplete: calendarAdded },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8 relative">
        <header className="mb-8 flex flex-col md:flex-row justify-between items-center md:items-end gap-4 text-center md:text-left">
          <div>
            <h1 className="text-4xl md:text-5xl font-heading font-black mb-4 flex items-center justify-center md:justify-start gap-3">
              {t("Bharat Command Center")} 
            </h1>
            <p className="text-lg text-foreground/80 max-w-2xl">
              {t("Your intelligent voter lifecycle engine. Follow your personalized roadmap below to go from confusion to confident voting in under 3 minutes.")}
            </p>
          </div>
          <div className="flex gap-2">
            <LiveBadge />
            <EstimatedBadge />
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Left Column - Priority Actions */}
          <div className="md:col-span-5 space-y-8">
            <CivicCommandCenter score={readinessScore} tasks={tasks} />
            
            {/* Civic Tip of the Day */}
            <div className="bg-brand-saffron/10 border border-brand-saffron/30 rounded-2xl p-4 flex items-start gap-3 shadow-sm">
              <Lightbulb className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-brand-orange block mb-1">{t("Civic Tip")}</span>
                <p className="text-sm text-foreground/80 font-medium">
                  {t("Did you know? You can still vote if you have an Aadhaar card or Driving License, provided your name is on the electoral roll.")}
                </p>
              </div>
            </div>

            {!eligibilityChecked && (
              <div className="transition-all animate-in fade-in slide-in-from-bottom-4">
                <ReadyCheck onComplete={(score) => { setReadyScore(score); setEligibilityChecked(true); }} />
              </div>
            )}
            
            {eligibilityChecked && (
              <div className="transition-all animate-in fade-in slide-in-from-bottom-4 duration-500">
                <ChunavTimeline onCalendarAdd={() => setCalendarAdded(true)} />
              </div>
            )}
          </div>

          {/* Right Column - Secondary Data */}
          <div className="md:col-span-7 space-y-8">
            {eligibilityChecked ? (
              <div className="space-y-8 transition-all animate-in fade-in slide-in-from-bottom-4 duration-700">
                <BoothSeva />
                <CandidateLens onReview={() => setCandidateViewed(true)} />
              </div>
            ) : (
              <div className="h-full min-h-[300px] border-2 border-dashed border-border rounded-3xl flex flex-col items-center justify-center p-8 text-center bg-surface/50">
                <div className="w-16 h-16 bg-brand-orange/10 rounded-full flex items-center justify-center mb-4">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-orange to-brand-green opacity-50" />
                </div>
                <h3 className="font-bold text-xl mb-2 text-foreground/80">{t("More Features Locked")}</h3>
                <p className="text-foreground/60 max-w-sm">
                  {t("Complete your ReadyCheck Bharat verification to unlock your local candidates, timeline, and polling booths.")}
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
      <CiviBot />
    </div>
  );
}
