"use client";

import { useState } from "react";
import { Calendar, CalendarPlus, CheckCircle2 } from "lucide-react";
import { mockTimeline } from "@/services/mockData";
import { useTranslation } from "@/hooks/useTranslation";
import { addEventToCalendar } from "@/services/calendar";

export default function ChunavTimeline({ onCalendarAdd }: { onCalendarAdd?: () => void }) {
  const { t } = useTranslation();
  const [added, setAdded] = useState<Record<number, boolean>>({});

  const handleAdd = async (item: any) => {
    setAdded(prev => ({ ...prev, [item.id]: true }));
    // Simulate API Call to Calendar
    await addEventToCalendar(item.title, item.date);
    if (onCalendarAdd) onCalendarAdd();
  };

  return (
    <div className="bg-surface rounded-3xl p-6 md:p-8 shadow-sm border border-border">
      <h2 className="text-2xl font-heading font-bold mb-6 flex items-center gap-2">
        <Calendar className="text-brand-orange" /> {t("Chunav Timeline")}
      </h2>

      <div className="relative border-l-2 border-border ml-3 space-y-8">
        {mockTimeline.map((item) => (
          <div key={item.id} className="relative pl-6">
            <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 bg-background ${item.isPast ? 'border-foreground/30' : 'border-brand-orange'}`}>
              {(item.completed || added[item.id]) && <CheckCircle2 className="absolute -left-[2px] -top-[2px] w-4 h-4 text-brand-green bg-background rounded-full" />}
            </div>
            
            <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${item.isPast ? 'opacity-60' : ''}`}>
              <div>
                <h3 className={`font-bold ${item.isPast ? 'text-foreground/70 line-through' : 'text-foreground'}`}>{t(item.title)}</h3>
                <p className="text-sm text-foreground/60 font-medium">{new Date(item.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</p>
              </div>
              
              {!item.isPast && !added[item.id] && (
                <button onClick={() => handleAdd(item)} className="flex items-center justify-center gap-1 text-xs font-bold px-3 py-2 bg-background hover:bg-surface-hover border border-border rounded-lg transition-colors text-foreground">
                  <CalendarPlus className="w-3 h-3" /> {t("Add to Calendar")}
                </button>
              )}
              {added[item.id] && (
                <span className="flex items-center justify-center gap-1 text-xs font-bold px-3 py-2 text-brand-green bg-brand-green/10 rounded-lg">
                  <CheckCircle2 className="w-3 h-3" /> {t("Added")}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
