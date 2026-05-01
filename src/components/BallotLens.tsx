"use client";

import { useState } from "react";
import { Sparkles, CheckCircle2, Search, MapPin, Scale } from "lucide-react";
import { getCivicData } from "@/services/gemini";

export default function BallotLens({ onReview }: { onReview?: () => void }) {
  const [zip, setZip] = useState("");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [reviewed, setReviewed] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!zip || zip.length < 5) return;
    
    setLoading(true);
    setSearched(true);
    const res = await getCivicData(zip);
    setData(res.data);
    setLoading(false);
  };

  const handleReview = () => {
    setReviewed(true);
    if (onReview) onReview();
  };

  return (
    <div className="bg-surface rounded-3xl p-6 md:p-8 shadow-sm border border-border">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-heading font-bold flex items-center gap-2">
            <Scale className="text-brand-orange" /> Ballot Lens
          </h2>
          <p className="text-foreground/60 text-sm mt-1">Review AI summaries of your local candidates and measures.</p>
        </div>
        <span className="bg-brand-saffron/20 text-brand-saffron text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1 w-fit">
          <Sparkles className="w-3 h-3" /> AI Summarized
        </span>
      </div>

      {!searched || (!data && !loading) ? (
        <form onSubmit={handleSearch} className="max-w-md mx-auto my-12 text-center">
          <div className="w-16 h-16 bg-brand-orange/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <MapPin className="w-8 h-8 text-brand-orange" />
          </div>
          <h3 className="text-xl font-bold mb-2">Find Your Local Ballot</h3>
          <p className="text-foreground/60 mb-6">Enter your zip code to preview the exact ballot you'll see on Election Day.</p>
          <div className="flex gap-2">
            <input 
              type="text" 
              value={zip} 
              onChange={(e) => setZip(e.target.value)} 
              placeholder="Enter Zip Code" 
              maxLength={5}
              className="flex-1 p-4 rounded-xl border border-border bg-background focus:ring-2 focus:ring-brand-orange outline-none text-lg tracking-wider"
            />
            <button type="submit" className="px-6 bg-foreground text-background font-bold rounded-xl hover:bg-foreground/90 transition-colors">
              <Search className="w-6 h-6" />
            </button>
          </div>
        </form>
      ) : loading ? (
        <div className="py-24 flex flex-col items-center justify-center">
          <div className="w-12 h-12 border-4 border-brand-orange/20 border-t-brand-orange rounded-full animate-spin mb-4" />
          <p className="text-foreground/70 font-bold animate-pulse flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-orange" /> Analyzing local measures...
          </p>
        </div>
      ) : data?.contests ? (
        <div className="space-y-10">
          {data.contests.map((contest: any, idx: number) => (
            <div key={idx}>
              <div className="mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">{contest.type}</span>
                <h3 className="text-xl font-bold">{contest.office}</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {contest.candidates.map((candidate: any, cIdx: number) => (
                  <div key={cIdx} className="bg-background border border-border rounded-2xl p-5 hover:border-foreground/30 transition-colors relative overflow-hidden group shadow-sm flex flex-col">
                    <div className={`absolute top-0 left-0 w-full h-1 ${candidate.color || 'bg-gray-400'}`} />
                    <div className="flex justify-between items-start mb-4 mt-1">
                      <div>
                        <h4 className="font-black text-xl">{candidate.name}</h4>
                        <span className="text-xs font-bold px-2 py-1 bg-surface rounded-md border border-border text-foreground/70 inline-block mt-1">
                          {candidate.party}
                        </span>
                      </div>
                    </div>
                    
                    <div className="bg-surface rounded-xl p-3 mb-4 text-sm grid grid-cols-2 gap-2">
                      <div>
                        <span className="text-xs font-bold text-foreground/50 uppercase block">Education</span>
                        <span className="font-medium text-foreground">{candidate.education || 'N/A'}</span>
                      </div>
                      <div>
                        <span className="text-xs font-bold text-foreground/50 uppercase block">Profession</span>
                        <span className="font-medium text-foreground">{candidate.profession || 'N/A'}</span>
                      </div>
                      <div>
                        <span className="text-xs font-bold text-foreground/50 uppercase block">Declared Assets</span>
                        <span className="font-medium text-foreground">{candidate.assets || 'N/A'}</span>
                      </div>
                      <div>
                        <span className="text-xs font-bold text-foreground/50 uppercase block">Criminal Cases</span>
                        <span className={`font-medium ${candidate.criminalCases !== '0' ? 'text-red-500 font-bold' : 'text-brand-green'}`}>{candidate.criminalCases || '0'}</span>
                      </div>
                    </div>

                    <div className="mt-auto">
                      <span className="text-xs font-bold text-brand-orange uppercase block mb-1">Key Issues</span>
                      <p className="text-sm text-foreground/80 leading-relaxed min-h-[60px]">
                        {candidate.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="mt-12 pt-8 border-t border-border flex flex-col items-center justify-center text-center">
            {!reviewed ? (
              <>
                <p className="text-foreground/70 mb-4 max-w-md">Once you've reviewed the candidates and measures, mark this task as complete on your roadmap.</p>
                <button 
                  onClick={handleReview}
                  className="px-8 py-4 bg-brand-orange hover:bg-brand-orange/90 text-white font-bold rounded-2xl transition-all active:scale-95 shadow-xl shadow-brand-orange/20 flex items-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5" /> Mark as Reviewed
                </button>
              </>
            ) : (
              <span className="flex items-center gap-2 text-brand-green font-bold bg-brand-green/10 px-8 py-4 rounded-2xl border border-brand-green/20">
                <CheckCircle2 className="w-6 h-6" /> Ballot Reviewed
              </span>
            )}
          </div>
        </div>
      ) : (
        <div className="text-center py-12 text-red-500 font-bold">Failed to load ballot data.</div>
      )}
    </div>
  );
}
