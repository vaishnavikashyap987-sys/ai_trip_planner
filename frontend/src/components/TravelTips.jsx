import React from 'react';
import { useTrip } from '../context/TripContext';
import { AlertOctagon, HeartPulse, Info, Landmark, ShieldAlert, PhoneCall } from 'lucide-react';

const getTravelTipsData = (destination) => {
  const dest = (destination || '').toLowerCase();
  
  if (dest.includes('goa')) {
    return {
      emergency: { police: '100', ambulance: '108', medical: '112' },
      hospital: 'Goa Medical College & Hospital, Bambolim',
      tips: [
        'Hire self-drive vehicles only from registered white-and-yellow plate dealers.',
        'Bargain with local taxi operators or use GoaMiles app for fixed rates.',
        'Avoid swimming in the sea during red-flag warnings or after sunset.',
        'Carry light cotton outfits and keep hydrated due to coastal humidity.'
      ],
      culture: 'Dress modestly when visiting temples, churches, or sacred sites.'
    };
  }
  
  if (dest.includes('paris') || dest.includes('france')) {
    return {
      emergency: { police: '17', ambulance: '15', medical: '112' },
      hospital: 'American Hospital of Paris, Neuilly-sur-Seine',
      tips: [
        'Watch out for pickpockets in crowded tourist spots like Eiffel Tower and Metro lines.',
        'Validate your Metro tickets instantly at the barriers to avoid sudden penalty fines.',
        'Drink tap water from clean public fountains (Wallace Fountains) - it is safe and free.',
        'Download the Citymapper or Bonjour RATP app for accurate subway routing.'
      ],
      culture: 'Always greet shopkeepers with "Bonjour" (Hello) or "Bonsoir" (Good evening).'
    };
  }

  if (dest.includes('tokyo') || dest.includes('japan') || dest.includes('kyoto')) {
    return {
      emergency: { police: '110', ambulance: '119', medical: '119' },
      hospital: 'Tokyo Metropolitan Hiroo Hospital, Shibuya',
      tips: [
        'Keep your trash with you; there are almost no public garbage bins in Tokyo.',
        'Purchase a digital Suica or Pasmo card on your phone for easy train transits.',
        'Stand on the left side of the escalator and leave the right side free for walkers.',
        'Tattoos might restrict your entry to public onsens (hot springs).'
      ],
      culture: 'Tipping is strictly not customary in Japan and might cause confusion.'
    };
  }

  if (dest.includes('swiss') || dest.includes('switzerland') || dest.includes('zurich')) {
    return {
      emergency: { police: '117', ambulance: '144', medical: '112' },
      hospital: 'University Hospital Zurich (USZ)',
      tips: [
        'Buy a Swiss Travel Pass if you plan to travel extensively by public trains.',
        'Always validate your local rail tickets before boarding to avoid heavy fines.',
        'Tap water is crystal clean and drinkable from almost every street fountain.',
        'Mountain weather changes rapidly; always pack layered clothing.'
      ],
      culture: 'Shops are strictly closed on Sundays. Plan your grocery shopping accordingly.'
    };
  }

  // Default Fallback
  return {
    emergency: { police: '112', ambulance: '112', medical: '112' },
    hospital: 'Nearest City Central Hospital / Clinic',
    tips: [
      'Carry a printed physical copy of your ID and hotel reservation tickets.',
      'Check local taxi fare rates or use ride-hailing apps to prevent overcharging.',
      'Always purchase travel insurance that covers emergency medical evacuations.',
      'Keep emergency phone contact numbers written down offline.'
    ],
    culture: 'Respect local traditions, dress modestly in holy locations, and ask before taking photos.'
  };
};

export default function TravelTips() {
  const { currentItinerary } = useTrip();

  if (!currentItinerary) return null;

  const data = getTravelTipsData(currentItinerary.destination);

  return (
    <div className="glass-premium p-6 rounded-[24px] space-y-4.5 shadow-sm">
      {/* Title */}
      <div>
        <h3 className="font-bold text-base text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-indigo-500 shrink-0" />
          Safety & Local Guidelines
        </h3>
        <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-wider mt-0.5">Emergency tips for {currentItinerary.destination}</p>
      </div>

      {/* Emergency Helpline Numbers */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-slate-50/50 dark:bg-slate-950/40 p-2 rounded-xl border border-slate-100 dark:border-slate-850/60 text-center">
          <span className="text-[8px] text-slate-400 block uppercase font-bold">Police</span>
          <span className="text-xs font-black text-rose-500 block mt-0.5">{data.emergency.police}</span>
        </div>
        <div className="bg-slate-50/50 dark:bg-slate-950/40 p-2 rounded-xl border border-slate-100 dark:border-slate-850/60 text-center">
          <span className="text-[8px] text-slate-400 block uppercase font-bold">Ambulance</span>
          <span className="text-xs font-black text-rose-500 block mt-0.5">{data.emergency.ambulance}</span>
        </div>
        <div className="bg-slate-50/50 dark:bg-slate-950/40 p-2 rounded-xl border border-slate-100 dark:border-slate-850/60 text-center">
          <span className="text-[8px] text-slate-400 block uppercase font-bold">Medical Support</span>
          <span className="text-xs font-black text-rose-500 block mt-0.5">{data.emergency.medical}</span>
        </div>
      </div>

      {/* Hospital */}
      <div className="flex items-start gap-2.5 bg-rose-500/5 dark:bg-rose-950/10 border border-rose-500/10 dark:border-rose-900/10 p-3 rounded-xl">
        <HeartPulse className="h-4.5 w-4.5 text-rose-500 shrink-0 mt-0.5" />
        <div className="min-w-0">
          <span className="text-[9px] text-slate-400 block uppercase font-bold">Nearest Medical Center</span>
          <span className="text-slate-805 dark:text-slate-200 text-xs font-bold leading-snug">{data.hospital}</span>
        </div>
      </div>

      {/* Guidelines List */}
      <div className="space-y-3.5 border-t border-slate-100 dark:border-slate-800/80 pt-4">
        <div className="flex items-center gap-1.5 text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">
          <Info className="h-4 w-4 text-indigo-500" /> Essential Guidelines
        </div>
        <ul className="space-y-2">
          {data.tips.map((tip, idx) => (
            <li key={idx} className="text-xs text-slate-655 dark:text-slate-350 leading-relaxed pl-3.5 relative font-semibold">
              <span className="absolute left-0 top-1.5 h-1.5 w-1.5 bg-indigo-500 rounded-full" />
              {tip}
            </li>
          ))}
        </ul>
      </div>

      {/* Local Etiquette */}
      <div className="flex items-start gap-2.5 bg-indigo-500/5 dark:bg-indigo-950/10 border border-indigo-500/10 dark:border-indigo-900/10 p-3 rounded-xl text-xs">
        <Landmark className="h-4.5 w-4.5 text-indigo-500 shrink-0 mt-0.5" />
        <div className="min-w-0">
          <span className="text-[9px] text-slate-400 block uppercase font-bold">Local Etiquette</span>
          <span className="text-slate-700 dark:text-slate-300 font-semibold leading-relaxed block mt-0.5">{data.culture}</span>
        </div>
      </div>
    </div>
  );
}
