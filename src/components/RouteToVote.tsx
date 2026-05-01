"use client";

import { useState } from "react";
import { MapPin, Navigation, AlertTriangle, Clock, Search, Car, Info } from "lucide-react";
import { getCivicData } from "@/services/gemini";
import { getDistanceMatrix } from "@/services/maps";
import { mockAlerts } from "@/services/mockData";

export default function RouteToVote() {
  const [zip, setZip] = useState("");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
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

  return (
    <div className="bg-surface rounded-3xl p-6 md:p-8 shadow-sm border border-border">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-heading font-bold flex items-center gap-2">
            <Navigation className="text-brand-green" /> Route to Vote
          </h2>
          <p className="text-foreground/60 text-sm mt-1">Get intelligent directions to your exact polling location.</p>
        </div>
      </div>

      {!searched || (!data && !loading) ? (
        <form onSubmit={handleSearch} className="max-w-md mx-auto my-12 text-center">
          <div className="w-16 h-16 bg-brand-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <MapPin className="w-8 h-8 text-brand-green" />
          </div>
          <h3 className="text-xl font-bold mb-2">Find Your Polling Station</h3>
          <p className="text-foreground/60 mb-6">Enter your zip code to calculate the fastest route and view live queue times.</p>
          <div className="flex gap-2">
            <input 
              type="text" 
              value={zip} 
              onChange={(e) => setZip(e.target.value)} 
              placeholder="Enter Zip Code" 
              maxLength={5}
              className="flex-1 p-4 rounded-xl border border-border bg-background focus:ring-2 focus:ring-brand-green outline-none text-lg tracking-wider"
            />
            <button type="submit" className="px-6 bg-foreground text-background font-bold rounded-xl hover:bg-foreground/90 transition-colors">
              <Search className="w-6 h-6" />
            </button>
          </div>
        </form>
      ) : loading ? (
        <div className="py-24 flex flex-col items-center justify-center">
          <div className="w-12 h-12 border-4 border-brand-green/20 border-t-brand-green rounded-full animate-spin mb-4" />
          <p className="text-foreground/70 font-bold animate-pulse flex items-center gap-2">
            Calculating optimal routes...
          </p>
        </div>
      ) : data?.pollingLocations ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {mockAlerts.map((alert, idx) => (
              <div key={idx} className={`p-4 rounded-2xl flex items-start gap-3 text-sm font-bold border-2 ${alert.type === 'traffic' ? 'bg-brand-orange/10 border-brand-orange/30 text-brand-orange' : 'bg-brand-saffron/10 border-brand-saffron/30 text-brand-saffron'}`}>
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <p className="leading-tight pt-0.5">{alert.message}</p>
              </div>
            ))}
          </div>

          <div className="bg-background border border-border rounded-2xl p-6 flex flex-col md:flex-row gap-8 shadow-sm">
            {/* Mock Map View */}
            <div className="w-full md:w-1/2 h-64 bg-surface-hover rounded-xl flex items-center justify-center border border-border relative overflow-hidden group">
              <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(var(--brand-green) 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
              <div className="absolute w-32 h-32 border-4 border-dashed border-brand-green/30 rounded-full animate-[spin_10s_linear_infinite]" />
              <MapPin className="w-10 h-10 text-brand-green z-10 animate-bounce drop-shadow-xl" />
              <div className="absolute bottom-4 left-4 right-4 bg-background/80 backdrop-blur-md rounded-lg p-2 flex items-center justify-center gap-2 text-xs font-bold border border-border text-foreground">
                <Info className="w-4 h-4 text-brand-green" /> Tap to open in Google Maps
              </div>
            </div>

            <div className="flex-1 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-brand-green mb-2 block">Nearest Station</span>
                <h3 className="font-black text-2xl mb-2">{data.pollingLocations[0].address.locationName}</h3>
                <p className="text-foreground/70">{data.pollingLocations[0].address.line1}</p>
                <p className="text-foreground/70 mb-6">{data.pollingLocations[0].address.city}, {data.pollingLocations[0].address.state} {data.pollingLocations[0].address.zip}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-surface p-4 rounded-xl border border-border">
                    <span className="text-xs font-bold text-foreground/50 uppercase block mb-1">Travel Time</span>
                    <div className="flex items-center gap-2 text-foreground font-bold">
                      <Car className="w-4 h-4 text-brand-orange" /> {data.pollingLocations[0].travelTime}
                    </div>
                  </div>
                  <div className="bg-surface p-4 rounded-xl border border-border">
                    <span className="text-xs font-bold text-foreground/50 uppercase block mb-1">Distance</span>
                    <div className="flex items-center gap-2 text-foreground font-bold">
                      <Navigation className="w-4 h-4 text-brand-green" /> {data.pollingLocations[0].distance}
                    </div>
                  </div>
                </div>
              </div>

              <button className="w-full py-4 bg-brand-green hover:bg-brand-green/90 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-xl shadow-brand-green/20">
                <Navigation className="w-5 h-5" /> Start Navigation
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-12 text-red-500 font-bold">Failed to load route data.</div>
      )}
    </div>
  );
}
