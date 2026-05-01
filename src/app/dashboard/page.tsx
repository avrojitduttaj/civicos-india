"use client";

import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import ReadyCheck from "@/components/ReadyCheck";
import CivicCommandCenter, { RoadmapTask } from "@/components/CivicCommandCenter";
import DemocracyTimeline from "@/components/DemocracyTimeline";
import BallotLens from "@/components/BallotLens";
import RouteToVote from "@/components/RouteToVote";
import CiviBot from "@/components/CiviBot";
import { useTranslation } from "@/hooks/useTranslation";

export default function Dashboard() {
  const { t } = useTranslation();
  const [eligibilityChecked, setEligibilityChecked] = useState(false);
  const [ballotReviewed, setBallotReviewed] = useState(false);
  const [calendarAdded, setCalendarAdded] = useState(false);

  // Calculate score dynamically based on task completion
  const readinessScore = useMemo(() => {
    let score = 0;
    if (eligibilityChecked) score += 50;
    if (ballotReviewed) score += 25;
    if (calendarAdded) score += 25;
    return score;
  }, [eligibilityChecked, ballotReviewed, calendarAdded]);

  const tasks: RoadmapTask[] = [
    { id: "eligibility", label: "Verify EPIC / Voter ID", isComplete: eligibilityChecked },
    { id: "ballot", label: "Learn About Candidates", isComplete: ballotReviewed },
    { id: "calendar", label: "Add Elections to Calendar", isComplete: calendarAdded },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8 relative">
        <header className="mb-8 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-heading font-black mb-4">
            Welcome to <span className="text-brand-orange">CivicOS India</span>
          </h1>
          <p className="text-lg text-foreground/80 max-w-2xl">
            {t("Your intelligent voter lifecycle engine. Follow your personalized roadmap below to go from confusion to confident voting in under 3 minutes.")}
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Left Column - Priority Actions */}
          <div className="md:col-span-5 space-y-8">
            <CivicCommandCenter score={readinessScore} tasks={tasks} />
            
            {!eligibilityChecked && (
              <div className="transition-all animate-in fade-in slide-in-from-bottom-4">
                <ReadyCheck onComplete={() => setEligibilityChecked(true)} />
              </div>
            )}
            
            {eligibilityChecked && (
              <div className="transition-all animate-in fade-in slide-in-from-bottom-4 duration-500">
                <DemocracyTimeline onCalendarAdd={() => setCalendarAdded(true)} />
              </div>
            )}
          </div>

          {/* Right Column - Secondary Data */}
          <div className="md:col-span-7 space-y-8">
            {eligibilityChecked ? (
              <div className="space-y-8 transition-all animate-in fade-in slide-in-from-bottom-4 duration-700">
                <RouteToVote />
                <BallotLens onReview={() => setBallotReviewed(true)} />
              </div>
            ) : (
              <div className="h-full min-h-[300px] border-2 border-dashed border-border rounded-3xl flex flex-col items-center justify-center p-8 text-center bg-surface/50">
                <div className="w-16 h-16 bg-brand-orange/10 rounded-full flex items-center justify-center mb-4">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-orange to-brand-green opacity-50" />
                </div>
                <h3 className="font-bold text-xl mb-2 text-foreground/80">More Features Locked</h3>
                <p className="text-foreground/60 max-w-sm">
                  Complete your ReadyCheck Bharat verification to unlock your local candidates, timeline, and polling booths.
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
