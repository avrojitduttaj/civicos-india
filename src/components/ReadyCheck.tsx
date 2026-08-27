"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, ArrowRight, ShieldCheck, User, Globe, MapPin, Calendar, HandHeart, Flag, CreditCard, Bell, Truck } from "lucide-react";
import rulesData from "@/lib/ElectionRules.json";
import { useTranslation } from "@/hooks/useTranslation";

export default function ReadyCheck({ onComplete }: { onComplete: (score: number) => void }) {
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  const totalSteps = 8;
  
  // Form State
  const [isAdult, setIsAdult] = useState<boolean | null>(null);
  const [hasEpic, setHasEpic] = useState<boolean | null>(null);
  const [state, setState] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [moved, setMoved] = useState<boolean | null>(null);
  const [firstTime, setFirstTime] = useState<boolean | null>(null);
  const [needsA11y, setNeedsA11y] = useState<boolean | null>(null);
  const [reminders, setReminders] = useState<boolean | null>(null);
  
  const [error, setError] = useState("");
  const [actions, setActions] = useState<string[]>([]);
  
  const handleNext = () => {
    setError("");
    
    // Validation per step
    if (step === 0 && isAdult === null) { setError(t("Please select an option.")); return; }
    if (step === 1 && hasEpic === null) { setError(t("Please select an option.")); return; }
    if (step === 2 && !state) { setError(t("Please select your state.")); return; }
    if (step === 3 && pinCode.length !== 6) { setError(t("Please enter a valid 6-digit PIN code.")); return; }
    if (step === 4 && moved === null) { setError(t("Please select an option.")); return; }
    if (step === 5 && firstTime === null) { setError(t("Please select an option.")); return; }
    if (step === 6 && needsA11y === null) { setError(t("Please select an option.")); return; }
    if (step === 7 && reminders === null) { setError(t("Please select an option.")); return; }

    if (step < totalSteps - 1) {
      setStep(step + 1);
    } else {
      // Finalize and calculate score
      if (!isAdult) {
        setStep(100); // Ineligible state
        return;
      }
      
      let finalScore = 0;
      if (isAdult) finalScore += 20;
      if (hasEpic) finalScore += 25;
      if (state && pinCode) finalScore += 15;
      if (reminders) finalScore += 10;
      if (needsA11y !== null) finalScore += 5;
      
      let nextActions = [];
      
      if (!hasEpic) {
        nextActions.push(t("Apply for a new EPIC/Voter ID via the NVSP portal."));
      } else if (moved) {
        nextActions.push(t("Update your address in the electoral roll via Form 8."));
      } else {
        nextActions.push(t("Verify your name on the electoral roll."));
      }
      
      if (firstTime) {
        nextActions.push(t("Learn how to use EVM & VVPAT before Chunav Day."));
      }
      
      if (needsA11y) {
        nextActions.push(t("Request wheelchair assistance or postal ballot options."));
      }
      
      setActions(nextActions);
      setStep(totalSteps); // Success state
      setTimeout(() => onComplete(finalScore), 1500); // Trigger dashboard unlock
    }
  };

  const progress = (step / totalSteps) * 100;

  return (
    <div className="bg-surface rounded-3xl p-6 md:p-8 shadow-sm border border-border overflow-hidden relative min-h-[400px] flex flex-col hover:shadow-lg transition-shadow">
      {step < totalSteps && step !== 100 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-heading font-bold flex items-center gap-2 text-foreground">
              <ShieldCheck className="text-brand-orange" /> {t("ReadyCheck Bharat")}
            </h2>
            <span className="text-sm font-bold text-foreground/50">{t("Step")} {step + 1} {t("of")} {totalSteps}</span>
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
              <h3 className="text-2xl font-bold">{t("Are you 18 or above?")}</h3>
              <p className="text-foreground/70">{t("You must be at least 18 years old to vote in India.")}</p>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setIsAdult(true)} className={`p-6 rounded-2xl border-2 transition-all ${isAdult === true ? 'border-brand-orange bg-brand-orange/10 text-brand-orange' : 'border-border bg-background hover:border-brand-orange/50 text-foreground/70'}`}><span className="text-xl font-bold">{t("Yes")}</span></button>
                <button onClick={() => setIsAdult(false)} className={`p-6 rounded-2xl border-2 transition-all ${isAdult === false ? 'border-red-500 bg-red-500/10 text-red-500' : 'border-border bg-background hover:border-red-500/50 text-foreground/70'}`}><span className="text-xl font-bold">{t("No")}</span></button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: EPIC */}
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="flex items-center gap-3 text-brand-green mb-2"><CreditCard className="w-8 h-8" /></div>
              <h3 className="text-2xl font-bold">{t("Do you have an EPIC / Voter ID?")}</h3>
              <p className="text-foreground/70">{t("If no, we will guide you on how to apply.")}</p>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setHasEpic(true)} className={`p-6 rounded-2xl border-2 transition-all ${hasEpic === true ? 'border-brand-green bg-brand-green/10 text-brand-green' : 'border-border bg-background hover:border-brand-green/50 text-foreground/70'}`}><span className="text-xl font-bold">{t("Yes")}</span></button>
                <button onClick={() => setHasEpic(false)} className={`p-6 rounded-2xl border-2 transition-all ${hasEpic === false ? 'border-brand-green bg-brand-green/10 text-brand-green' : 'border-border bg-background hover:border-brand-green/50 text-foreground/70'}`}><span className="text-xl font-bold">{t("No")}</span></button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: STATE */}
          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="flex items-center gap-3 text-brand-saffron mb-2"><Flag className="w-8 h-8" /></div>
              <h3 className="text-2xl font-bold">{t("Which state are you voting in?")}</h3>
              <select value={state} onChange={(e) => setState(e.target.value)} className="w-full p-4 rounded-xl border border-border bg-background focus:ring-2 focus:ring-brand-saffron outline-none text-xl appearance-none cursor-pointer">
                <option value="" disabled>{t("Select State")}</option>
                {Object.entries(rulesData.states).map(([code, data]) => (
                  <option key={code} value={code}>{(data as any).name}</option>
                ))}
                <option value="OTHER">{t("Other / Not Listed")}</option>
              </select>
            </motion.div>
          )}

          {/* STEP 4: PIN CODE */}
          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="flex items-center gap-3 text-brand-orange mb-2"><MapPin className="w-8 h-8" /></div>
              <h3 className="text-2xl font-bold">{t("Which city or PIN code?")}</h3>
              <p className="text-foreground/70">{t("We use this to find your hyper-local polling booth.")}</p>
              <input type="text" value={pinCode} onChange={(e) => setPinCode(e.target.value)} placeholder="e.g. 400001" maxLength={6} className="w-full p-4 rounded-xl border border-border bg-background focus:ring-2 focus:ring-brand-orange outline-none text-xl tracking-widest font-mono" />
            </motion.div>
          )}

          {/* STEP 5: MOVED RECENTLY */}
          {step === 4 && (
            <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="flex items-center gap-3 text-brand-green mb-2"><Truck className="w-8 h-8" /></div>
              <h3 className="text-2xl font-bold">{t("Have you moved recently?")}</h3>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setMoved(true)} className={`p-4 rounded-2xl border-2 transition-all ${moved === true ? 'border-brand-green bg-brand-green/10 text-brand-green font-bold' : 'border-border bg-background text-foreground/70'}`}>{t("Yes")}</button>
                <button onClick={() => setMoved(false)} className={`p-4 rounded-2xl border-2 transition-all ${moved === false ? 'border-brand-green bg-brand-green/10 text-brand-green font-bold' : 'border-border bg-background text-foreground/70'}`}>{t("No")}</button>
              </div>
            </motion.div>
          )}

          {/* STEP 6: FIRST TIME */}
          {step === 5 && (
            <motion.div key="step5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="flex items-center gap-3 text-brand-saffron mb-2"><Calendar className="w-8 h-8" /></div>
              <h3 className="text-2xl font-bold">{t("Is this your first time voting?")}</h3>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setFirstTime(true)} className={`p-4 rounded-2xl border-2 transition-all ${firstTime === true ? 'border-brand-saffron bg-brand-saffron/10 text-brand-saffron font-bold' : 'border-border bg-background text-foreground/70'}`}>{t("Yes")}</button>
                <button onClick={() => setFirstTime(false)} className={`p-4 rounded-2xl border-2 transition-all ${firstTime === false ? 'border-brand-saffron bg-brand-saffron/10 text-brand-saffron font-bold' : 'border-border bg-background text-foreground/70'}`}>{t("No")}</button>
              </div>
            </motion.div>
          )}

          {/* STEP 7: ACCESSIBILITY */}
          {step === 6 && (
            <motion.div key="step6" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="flex items-center gap-3 text-brand-orange mb-2"><HandHeart className="w-8 h-8" /></div>
              <h3 className="text-2xl font-bold">{t("Need accessibility support?")}</h3>
              <p className="text-foreground/70">{t("Such as wheelchair access at the booth.")}</p>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setNeedsA11y(true)} className={`p-4 rounded-2xl border-2 transition-all ${needsA11y === true ? 'border-brand-orange bg-brand-orange/10 text-brand-orange font-bold' : 'border-border bg-background text-foreground/70'}`}>{t("Yes")}</button>
                <button onClick={() => setNeedsA11y(false)} className={`p-4 rounded-2xl border-2 transition-all ${needsA11y === false ? 'border-brand-orange bg-brand-orange/10 text-brand-orange font-bold' : 'border-border bg-background text-foreground/70'}`}>{t("No")}</button>
              </div>
            </motion.div>
          )}

          {/* STEP 8: REMINDERS */}
          {step === 7 && (
            <motion.div key="step7" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <div className="flex items-center gap-3 text-brand-green mb-2"><Bell className="w-8 h-8" /></div>
              <h3 className="text-2xl font-bold">{t("Want election reminders?")}</h3>
              <p className="text-foreground/70">{t("Get notified on WhatsApp or Email.")}</p>
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setReminders(true)} className={`p-4 rounded-2xl border-2 transition-all ${reminders === true ? 'border-brand-green bg-brand-green/10 text-brand-green font-bold' : 'border-border bg-background text-foreground/70'}`}>{t("Yes")}</button>
                <button onClick={() => setReminders(false)} className={`p-4 rounded-2xl border-2 transition-all ${reminders === false ? 'border-brand-green bg-brand-green/10 text-brand-green font-bold' : 'border-border bg-background text-foreground/70'}`}>{t("No")}</button>
              </div>
            </motion.div>
          )}

          {/* SUCCESS STATE */}
          {step === totalSteps && (
            <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6 py-4">
              <CheckCircle className="w-20 h-20 text-brand-green mb-4" />
              <h3 className="text-3xl font-bold">{t("Readiness Assessed!")}</h3>
              <div className="bg-background border border-border rounded-2xl p-6 space-y-4 shadow-sm">
                <h4 className="font-bold text-sm uppercase tracking-widest text-foreground/50">{t("Personalized Action Plan")}</h4>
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
              <h3 className="text-2xl font-bold">{t("Not Eligible")}</h3>
              <p className="text-foreground/70">{t("Based on your answers, you must be 18 or above to vote.")}</p>
              <button onClick={() => setStep(0)} className="text-brand-orange font-bold hover:underline">{t("Restart")}</button>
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
          {step === totalSteps - 1 ? t("Get My Plan") : t("Continue")} <ArrowRight className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
