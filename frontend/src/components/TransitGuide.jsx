import React, { useState } from 'react';
import { useTrip } from '../context/TripContext';
import { Train, Bus, Bike, Calculator, DollarSign, ArrowRight, Info, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const getTransitData = (destination, duration) => {
  const dest = (destination || '').toLowerCase();
  const days = duration || 3;

  if (dest.includes('goa')) {
    return {
      modes: [
        { type: 'Scooter Rental', icon: Bike, cost: '₹350 - ₹500/day', route: 'Best for beach hopping and local markets', tip: 'Always wear a helmet and carry a valid license to avoid fines.' },
        { type: 'GoaMiles Cab', icon: Compass, cost: '₹300 - ₹1,200', route: 'App-based taxi booking for safe travel', tip: 'Cheaper than local spot-cabs. Prefixed rates.' },
        { type: 'Local KTC Bus', icon: Bus, cost: '₹15 - ₹50/ride', route: 'Connects Panaji, Margao, Mapusa hubs', tip: 'Economical but slower. Frequencies vary.' }
      ],
      recommendation: {
        passName: 'Scooter Rental Package',
        estimatedCost: `₹${days * 400}`,
        savings: '₹2,500 compared to spot cabs',
        description: `Renting a scooter for ${days} days is the most convenient way to explore Goa's beaches at your own pace.`
      }
    };
  }

  if (dest.includes('paris') || dest.includes('france')) {
    return {
      modes: [
        { type: 'Paris Metro', icon: Train, cost: '€2.15 (Single T+)', route: '16 lines linking all major tourist landmarks', tip: 'Buy a pack of 10 digital tickets (carnet) on phone to save money.' },
        { type: 'RER Express', icon: Train, cost: '€5.00 - €11.80', route: 'Connects central zones to CDG Airport & Disneyland', tip: 'Keep your ticket until you exit; barriers require it.' },
        { type: 'Vélib\' Bikes', icon: Bike, cost: '€3.00 (24h pass)', route: 'Scenic bike trails along the Seine river banks', tip: 'First 30 minutes of every ride is completely free.' }
      ],
      recommendation: {
        passName: 'Navigo Easy / Paris Visite',
        estimatedCost: `€${(days * 7.80).toFixed(2)}`,
        savings: `€${(days * 4.20).toFixed(2)} compared to single tickets`,
        description: `Get a Navigo Easy card loaded with a 10-ticket package or day passes for unlimited zone 1-2 transits.`
      }
    };
  }

  if (dest.includes('tokyo') || dest.includes('japan') || dest.includes('kyoto')) {
    return {
      modes: [
        { type: 'Tokyo Subway', icon: Train, cost: '¥180 - ¥330/ride', route: 'Subway grid linking Shibuya, Shinjuku, Ginza', tip: 'Use Apple Wallet to add a digital Suica/Pasmo card instantly.' },
        { type: 'JR Yamanote Line', icon: Train, cost: '¥150 - ¥200/ride', route: 'Circular loop line around central Tokyo hubs', tip: 'Highly frequent (every 2 minutes) and covers main tourist stations.' },
        { type: 'Bullet Train', icon: Compass, cost: '¥14,000+', route: 'High-speed transit to Kyoto, Osaka & Hiroshima', tip: 'Book Shinkansen seats in advance if traveling during peak holidays.' }
      ],
      recommendation: {
        passName: 'Tokyo Subway 72-Hour Pass',
        estimatedCost: '¥1,500',
        savings: '¥1,200 compared to individual rides',
        description: `A 3-day unlimited subway card is perfect for tourists and can be purchased at Haneda/Narita airport counters.`
      }
    };
  }

  if (dest.includes('swiss') || dest.includes('switzerland') || dest.includes('zurich')) {
    return {
      modes: [
        { type: 'SBB Trains', icon: Train, cost: 'CHF 5.00 - CHF 40.00', route: 'Inter-city rail connecting all alpine regions', tip: 'Download SBB Mobile app to find Half-Fare tourist deals.' },
        { type: 'PostBus (Car Postal)', icon: Bus, cost: 'CHF 3.00 - CHF 15.00', route: 'Yellow alpine buses going up mountain peaks', tip: 'Fully covered by Swiss Travel Pass packages.' },
        { type: 'Cable Cars / Gondolas', icon: Compass, cost: 'CHF 20.00 - CHF 80.00', route: 'High altitude mountain viewpoints', tip: 'Swiss Travel Pass holders get 50% discount on most lifts.' }
      ],
      recommendation: {
        passName: 'Swiss Travel Pass (Flex)',
        estimatedCost: `CHF ${days === 3 ? '244' : '389'}`,
        savings: 'Includes free entry to 500+ museums',
        description: `Provides unlimited consecutive travel by train, bus, and boat across the entire Swiss travel network.`
      }
    };
  }

  // Default fallback
  return {
    modes: [
      { type: 'City Subway', icon: Train, cost: '$2.00 - $3.50', route: 'Rapid subway linking central metropolitan zones', tip: 'Look for 24-hour tourist cards for unlimited rides.' },
      { type: 'Public Bus Route', icon: Bus, cost: '$1.50 - $2.50', route: 'Wide coverage connecting suburbs & sights', tip: 'Exact change or contact-less card tap is usually required.' },
      { type: 'Bicycle Hire', icon: Bike, cost: '$5.00/day', route: 'Docking stations located next to major public squares', tip: 'Always lock the bike securely in designated docks.' }
    ],
    recommendation: {
      passName: 'Unlimited Day Transit Pass',
      estimatedCost: `$${(days * 6.50).toFixed(2)}`,
      savings: `$${(days * 3.00).toFixed(2)} over individual fares`,
      description: `Allows unlimited riding across all city trains and buses for the entire duration of your stay.`
    }
  };
};

export default function TransitGuide() {
  const { currentItinerary } = useTrip();
  const [showCalculator, setShowCalculator] = useState(false);

  if (!currentItinerary) return null;

  const days = currentItinerary.duration || 3;
  const data = getTransitData(currentItinerary.destination, days);

  return (
    <div className="glass-premium p-6 rounded-[24px] space-y-4.5 shadow-sm">
      {/* Title */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Train className="h-5 w-5 text-indigo-500 shrink-0" />
            Local Transit & Metro Guide
          </h3>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-wider mt-0.5">Commute smartly in {currentItinerary.destination}</p>
        </div>
      </div>

      {/* Modes list */}
      <div className="space-y-3">
        {data.modes.map((mode, idx) => {
          const Icon = mode.icon;
          return (
            <div key={idx} className="flex gap-3 bg-white/40 dark:bg-slate-950/20 border border-slate-150/30 dark:border-slate-850/60 p-3 rounded-2xl">
              <div className="h-8.5 w-8.5 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 shrink-0">
                <Icon className="h-4.5 w-4.5" />
              </div>
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex justify-between items-start gap-2">
                  <span className="text-xs font-black text-slate-900 dark:text-white truncate">{mode.type}</span>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-500/10 px-1.5 py-0.2 rounded-md shrink-0">{mode.cost}</span>
                </div>
                <p className="text-[10.5px] text-slate-500 dark:text-slate-400 font-semibold leading-normal">{mode.route}</p>
                <p className="text-[9.5px] text-slate-400 dark:text-slate-500 italic leading-normal flex items-start gap-1 pt-0.5">
                  <span className="font-bold text-indigo-500">Tip:</span> {mode.tip}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Calculator Accordion Button */}
      <button
        onClick={() => setShowCalculator(!showCalculator)}
        className="w-full py-2.5 px-4 bg-indigo-50 dark:bg-slate-905 border border-indigo-100/50 dark:border-slate-850 text-indigo-650 dark:text-indigo-400 hover:bg-indigo-100/20 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-all"
      >
        <Calculator className="h-4 w-4" />
        {showCalculator ? 'Hide Pass Calculator' : 'Transit Card Pass Calculator'}
      </button>

      {/* Pass Calculator Content */}
      <AnimatePresence>
        {showCalculator && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden space-y-3"
          >
            <div className="p-4 bg-indigo-500/5 dark:bg-indigo-950/10 border border-indigo-500/10 dark:border-indigo-900/10 rounded-2xl space-y-3 mt-1.5 text-xs">
              <div className="flex justify-between items-center border-b border-indigo-500/10 pb-2">
                <span className="font-black text-slate-900 dark:text-white uppercase tracking-wider text-[9.5px]">Recommended Pass ({days} Days)</span>
                <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">{data.recommendation.passName}</span>
              </div>
              
              <div className="grid grid-cols-2 gap-3 leading-normal">
                <div>
                  <span className="text-[8.5px] text-slate-400 block uppercase font-bold">Estimated Cost</span>
                  <span className="text-xs font-black text-slate-900 dark:text-white">{data.recommendation.estimatedCost}</span>
                </div>
                <div>
                  <span className="text-[8.5px] text-slate-400 block uppercase font-bold">Projected Savings</span>
                  <span className="text-xs font-black text-emerald-600">{data.recommendation.savings}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-indigo-500/10 leading-relaxed text-slate-500 dark:text-slate-400 font-semibold text-[10.5px]">
                {data.recommendation.description}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
