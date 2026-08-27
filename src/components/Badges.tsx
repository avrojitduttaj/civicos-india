import { Wifi, WifiOff, Clock } from "lucide-react";

export function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1 bg-brand-green/10 text-brand-green text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest border border-brand-green/20">
      <Wifi className="w-3 h-3" /> Live Data
    </span>
  );
}

export function EstimatedBadge() {
  return (
    <span className="inline-flex items-center gap-1 bg-brand-saffron/10 text-brand-saffron text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest border border-brand-saffron/20">
      <Clock className="w-3 h-3" /> Estimated
    </span>
  );
}

export function OfflineBadge() {
  return (
    <span className="inline-flex items-center gap-1 bg-foreground/10 text-foreground/60 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest border border-foreground/20">
      <WifiOff className="w-3 h-3" /> Offline Data
    </span>
  );
}
