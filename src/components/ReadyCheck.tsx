"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, ArrowRight, ShieldCheck, User, Globe, MapPin, Calendar, HandHeart, Flag } from "lucide-react";
import rulesData from "@/lib/ElectionRules.json";

export default function ReadyCheck({ onComplete }: { onComplete: (score: number) => void }) {
  const [step, setStep] = useState(0);
  const totalSteps = 6;
  
  // Form State
  const [age, setAge] = useState<number | "">("");
  const [citizen, setCitizen] = useState<boolean | null>(null);
  const [zip, setZip] = useState("");
  const [state, setState] = useState("");
  const [firstTime, setFirstTime] = useState<boolean | null>(null);
  const [needsA11y, setNeedsA11y] = useState<boolean | null>(null);
  
  const [error, setError] = useState("");
  const [actions, setActions] = useState<string[]>([]);
  
  const handleNext = () => {
    setError("");
    
    // Validation per step
    if (step === 0 && (age === "" || age < 1)) { setError("Please enter your age."); return; }
    if (step === 1 && citizen === null) { setError("Please select an option."); return; }
    if (step === 2 && zip.length !== 5) { setError("Please enter a valid 5-digit zip code."); return; }
    if (step === 3 && !state) { setError("Please select your state."); return; }
    if (step === 4 && firstTime === null) { setError("Please select an option."); return; }
    if (step === 5 && needsA11y === null) { setError("Please select an option."); return; }

    if (step < totalSteps - 1) {
      // Auto-fill state from zip if moving from step 2 to 3
      if (step === 2) {
        const stateCode = (rulesData.zipMap as Record<string, string>)[zip];
        if (stateCode) setState(stateCode);
      }
      setStep(step + 1);
    } else {
      // Finalize and calculate score
      if (typeof age === "string" || age < 18 || !citizen) {
        setStep(100); // Ineligible state
        return;
      }
      
      let finalScore = 50;
      let nextActions = ["Verify your registration status immediately."];
      
      if (firstTime) {
        nextActions.push("Register to vote before the deadline in " + state + ".");
      } else {
        nextActions.push("Check if your polling location in " + zip + " has changed.");
      }
      
      if (needsA11y) {
        nextActions.push("Request an accessible mail-in ballot or check early voting options.");
      }
      
      setActions(nextActions);
      setStep(totalSteps); // Success state
      setTimeout(() => onComplete(finalScore), 1500); // Trigger dashboard unlock
    }
  };

  const progress = (step / totalSteps) * 100;

  return (
    <div className="bg-surface rounded-3xl p-6 md:p-8 shadow-sm border border-border overflow-hidden relative min-h-[400px] flex flex-col">
      {step < totalSteps && step !== 100 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-heading font-bold flex items-center gap-2 text-foreground">
              <ShieldCheck className="text-brand-orange" /> ReadyCheck
            </h2>
            <span className="text-sm font-bold text-foreground/50">Step {step + 1} of {totalSteps}</span>
          </div>
          <div className="h-2 w-full bg-background rounded-full overflow-hidden border border-border">
            <motion.div 
              className="h-full bg-gradient-to-r from-brand-orange to-brand-green"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      )}
      
      <div className="flex-1 relative flex flex-col justify-center">
        <AnimatePresence mode="wait">
          
          {/* STEP 1: AGE */}
          {step === 0 && (
            <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="flex items-center gap-3 text-brand-orange mb-2"><User className="w-8 h-8" /></div>
              <h3 className="text-2xl font-bold">What is your age?</h3>
              <p className="text-foreground/70">You must be at least 18 years old on Election Day to vote.</p>
              <input type="number" value={age} onChange={(e) => setAge(parseInt(e.target.value) || "")} placeholder="Enter age" className="w-full p-4 rounded-xl border border-border bg-background focus:ring-2 focus:ring-brand-orange outline-none text-xl" />
            </motion.div>
          )}

          {/* STEP 2: CITIZENSHIP */}
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="flex items-center gap-3 text-brand-green mb-2"><Globe className="w-8 h-8" /></div>
              <h3 className="text-2xl font-bold">Are you a US Citizen?</h3>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setCitizen(true)} className={`p-6 rounded-2xl border-2 transition-all ${citizen === true ? 'border-brand-green bg-brand-green/10 text-brand-green' : 'border-border bg-background hover:border-brand-green/50 text-foreground/70'}`}><span className="text-xl font-bold">Yes</span></button>
                <button onClick={() => setCitizen(false)} className={`p-6 rounded-2xl border-2 transition-all ${citizen === false ? 'border-red-500 bg-red-500/10 text-red-500' : 'border-border bg-background hover:border-red-500/50 text-foreground/70'}`}><span className="text-xl font-bold">No</span></button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: RESIDENCY (ZIP) */}
          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="flex items-center gap-3 text-brand-saffron mb-2"><MapPin className="w-8 h-8" /></div>
              <h3 className="text-2xl font-bold">What is your Zip Code?</h3>
              <p className="text-foreground/70">We use this to find your hyper-local ballot and polling station.</p>
              <input type="text" value={zip} onChange={(e) => setZip(e.target.value)} placeholder="e.g. 90210" maxLength={5} className="w-full p-4 rounded-xl border border-border bg-background focus:ring-2 focus:ring-brand-saffron outline-none text-xl tracking-widest font-mono" />
            </motion.div>
          )}

          {/* STEP 4: STATE */}
          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="flex items-center gap-3 text-brand-orange mb-2"><Flag className="w-8 h-8" /></div>
              <h3 className="text-2xl font-bold">Confirm your State</h3>
              <p className="text-foreground/70">Voting laws vary heavily by state.</p>
              <select value={state} onChange={(e) => setState(e.target.value)} className="w-full p-4 rounded-xl border border-border bg-background focus:ring-2 focus:ring-brand-orange outline-none text-xl appearance-none cursor-pointer">
                <option value="" disabled>Select State</option>
                {Object.entries(rulesData.states).map(([code, data]) => (
                  <option key={code} value={code}>{(data as any).name}</option>
                ))}
                <option value="OTHER">Other / Not Listed</option>
              </select>
            </motion.div>
          )}

          {/* STEP 5: FIRST TIME */}
          {step === 4 && (
            <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="flex items-center gap-3 text-brand-green mb-2"><Calendar className="w-8 h-8" /></div>
              <h3 className="text-2xl font-bold">Is this your first time voting?</h3>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setFirstTime(true)} className={`p-4 rounded-2xl border-2 transition-all ${firstTime === true ? 'border-brand-green bg-brand-green/10 text-brand-green font-bold' : 'border-border bg-background text-foreground/70'}`}>Yes</button>
                <button onClick={() => setFirstTime(false)} className={`p-4 rounded-2xl border-2 transition-all ${firstTime === false ? 'border-brand-green bg-brand-green/10 text-brand-green font-bold' : 'border-border bg-background text-foreground/70'}`}>No</button>
              </div>
            </motion.div>
          )}

          {/* STEP 6: ACCESSIBILITY */}
          {step === 5 && (
            <motion.div key="step5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="flex items-center gap-3 text-brand-saffron mb-2"><HandHeart className="w-8 h-8" /></div>
              <h3 className="text-2xl font-bold">Do you need accessibility accommodations?</h3>
              <p className="text-foreground/70">Such as wheelchair access or voting from home.</p>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setNeedsA11y(true)} className={`p-4 rounded-2xl border-2 transition-all ${needsA11y === true ? 'border-brand-saffron bg-brand-saffron/10 text-brand-saffron font-bold' : 'border-border bg-background text-foreground/70'}`}>Yes</button>
                <button onClick={() => setNeedsA11y(false)} className={`p-4 rounded-2xl border-2 transition-all ${needsA11y === false ? 'border-brand-saffron bg-brand-saffron/10 text-brand-saffron font-bold' : 'border-border bg-background text-foreground/70'}`}>No</button>
              </div>
            </motion.div>
          )}

          {/* SUCCESS STATE */}
          {step === totalSteps && (
            <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6 py-4">
              <CheckCircle className="w-20 h-20 text-brand-green mb-4" />
              <h3 className="text-3xl font-bold">You're Eligible!</h3>
              <div className="bg-background border border-border rounded-2xl p-6 space-y-4">
                <h4 className="font-bold text-sm uppercase tracking-widest text-foreground/50">Personalized Action Plan</h4>
                <ul className="space-y-3">
                  {actions.map((action, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <div className="w-5 h-5 rounded-full bg-brand-orange/20 text-brand-orange flex items-center justify-center text-xs font-bold mt-0.5 shrink-0">{idx + 1}</div>
                      <span className="text-foreground/80 leading-tight">{action}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}

          {/* INELIGIBLE STATE */}
          {step === 100 && (
            <motion.div key="ineligible" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6 text-center py-4">
              <ShieldCheck className="w-16 h-16 text-red-500 mx-auto mb-2 opacity-50" />
              <h3 className="text-2xl font-bold">Not Eligible Yet</h3>
              <p className="text-foreground/70">Based on your answers, you are currently not eligible to vote in federal elections. You must be a US Citizen and at least 18 years old.</p>
              <button onClick={() => setStep(0)} className="text-brand-orange font-bold hover:underline">Restart</button>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {error && <p className="text-red-500 text-sm mt-4 font-bold animate-pulse">{error}</p>}

      {step < totalSteps && step !== 100 && (
        <button
          onClick={handleNext}
          className="mt-8 w-full py-4 bg-foreground hover:bg-foreground/90 text-background rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-xl"
        >
          {step === totalSteps - 1 ? "Get My Plan" : "Continue"} <ArrowRight className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
