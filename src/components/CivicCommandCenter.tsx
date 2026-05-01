"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Circle } from "lucide-react";

export interface RoadmapTask {
  id: string;
  label: string;
  isComplete: boolean;
}

export default function CivicCommandCenter({ score, tasks }: { score: number, tasks: RoadmapTask[] }) {
  return (
    <div className="bg-surface rounded-3xl p-6 md:p-8 shadow-sm border border-border">
      <h2 className="text-2xl font-heading font-bold mb-6">Civic Command Center</h2>
      
      <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
        <div className="relative w-32 h-32 flex items-center justify-center shrink-0">
          <svg className="w-full h-full transform -rotate-90 drop-shadow-md" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="transparent" stroke="var(--color-border)" strokeWidth="8" />
            <motion.circle
              cx="50" cy="50" r="40" fill="transparent" stroke="var(--brand-green)" strokeWidth="8"
              strokeDasharray={251.2}
              initial={{ strokeDashoffset: 251.2 }}
              animate={{ strokeDashoffset: 251.2 - (251.2 * score) / 100 }}
              transition={{ duration: 1.5, ease: "easeOut", type: "spring", bounce: 0.2 }}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <motion.span 
              key={score}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-3xl font-black font-heading"
            >
              {score}%
            </motion.span>
          </div>
        </div>
        
        <div className="text-center md:text-left">
          <h3 className="text-xl font-bold text-foreground mb-2">Readiness Score</h3>
          <p className="text-foreground/70 leading-relaxed">
            {score === 100 ? "Amazing! You're 100% ready to vote. Check your route below and you're good to go!" : "Complete the roadmap tasks below to reach 100% readiness before Election Day."}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="font-bold text-sm uppercase tracking-widest text-foreground/50 mb-4">Your Roadmap</h4>
        {tasks.map((task, index) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${task.isComplete ? 'bg-brand-green/10 border-brand-green/30' : 'bg-background border-border'}`}
          >
            {task.isComplete ? (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
                <CheckCircle2 className="text-brand-green w-6 h-6 flex-shrink-0" />
              </motion.div>
            ) : (
              <Circle className="text-foreground/20 w-6 h-6 flex-shrink-0" />
            )}
            <span className={`font-bold text-lg ${task.isComplete ? 'text-foreground' : 'text-foreground/60'}`}>
              {task.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
