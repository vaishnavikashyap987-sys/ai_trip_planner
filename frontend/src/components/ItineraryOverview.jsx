import React from 'react';
import { useTrip } from '../context/TripContext';
import { Compass, Calendar, DollarSign, Tag, Briefcase, Info, CheckSquare } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ItineraryOverview() {
  const { currentItinerary, getProgress } = useTrip();

  if (!currentItinerary) return null;

  const {
    destination,
    duration,
    estimatedBudget,
    tripType,
    summary,
    bestSeason,
    packingChecklist = [],
    travelTips = [],
    totalCost
  } = currentItinerary;

  const progress = getProgress();

  // Budget Level formatting helper
  const renderBudgetBadge = (budgetStr) => {
    if (!budgetStr) return 'N/A';
    const cleanStr = budgetStr.replace(/[₹$,]/g, '').trim();
    const digit = parseInt(cleanStr);
    
    if (!isNaN(digit) && digit <= 5 && cleanStr.length === 1) {
      const tiers = {
        1: { name: 'Budget', icon: '₹' },
        2: { name: 'Economy', icon: '₹₹' },
        3: { name: 'Moderate', icon: '₹₹₹' },
        4: { name: 'Premium', icon: '₹₹₹₹' },
        5: { name: 'Luxury', icon: '₹₹₹₹₹' }
      };
      const tier = tiers[digit] || { name: 'Custom', icon: '₹' };
      return (
        <div className="glass px-3.5 py-1.5 rounded-xl border border-white/25 text-right">
          <span className="block text-[8px] text-indigo-100 uppercase font-bold tracking-wider leading-none">{tier.name}</span>
          <span className="text-xs font-black font-mono tracking-widest text-white block mt-0.5">{tier.icon}</span>
        </div>
      );
    }
    
    return (
      <div className="glass px-3.5 py-1.5 rounded-xl border border-white/25 text-right">
        <span className="block text-[8px] text-indigo-100 uppercase font-bold tracking-wider leading-none">Budget Level</span>
        <span className="text-xs font-extrabold text-white block mt-1">{budgetStr}</span>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Premium Gradient Header Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-6 text-white shadow-xl dark:shadow-indigo-950/20">
        {/* Decorative Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />
        
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-indigo-100 text-xs font-semibold uppercase tracking-wider">
                <Compass className="h-4.5 w-4.5 animate-spin-slow" />
                <span>AI-Generated Plan</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight mt-1">{destination}</h2>
              <p className="text-indigo-100 text-sm mt-1">{duration} Days &bull; {tripType}</p>
            </div>
            
            {renderBudgetBadge(estimatedBudget)}
          </div>

          <p className="text-indigo-50/90 text-sm leading-relaxed max-w-2xl border-l-2 border-white/20 pl-3">
            {summary}
          </p>

          {/* Real-time Progress Bar */}
          <div className="space-y-2 pt-2">
            <div className="flex justify-between text-xs font-medium text-indigo-100">
              <span>Trip Progress</span>
              <span>{progress}% Completed</span>
            </div>
            <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-white rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Metadata & Quick Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Season & Cost Details */}
        <div className="glass p-6 rounded-[30px] border border-slate-200/40 dark:border-slate-800/50 space-y-5 shadow-lg relative overflow-hidden group">
          {/* Top border decoration */}
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500" />
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-100/20 shadow-inner">
              <Calendar className="h-5 w-5" />
            </div>
            <h3 className="font-extrabold text-slate-900 dark:text-white tracking-tight">Key Information</h3>
          </div>
          
          <div className="space-y-4 text-sm">
            <div className="flex items-start space-x-3.5 bg-white/40 dark:bg-slate-900/45 p-3 rounded-2xl border border-slate-200/25 dark:border-slate-800/30">
              <Compass className="h-5 w-5 text-indigo-500 mt-0.5 shrink-0" />
              <div>
                <span className="font-bold text-slate-400 dark:text-slate-500 block text-[10px] uppercase tracking-wider">Best Time to Visit</span>
                <span className="text-slate-800 dark:text-slate-200 font-semibold">{bestSeason}</span>
              </div>
            </div>
            
            <div className="flex items-start space-x-3.5 bg-white/40 dark:bg-slate-900/45 p-3 rounded-2xl border border-slate-200/25 dark:border-slate-800/30">
              <DollarSign className="h-5 w-5 text-emerald-500 mt-0.5 shrink-0" />
              <div>
                <span className="font-bold text-slate-400 dark:text-slate-500 block text-[10px] uppercase tracking-wider">Estimated Total Cost</span>
                <span className="text-slate-800 dark:text-slate-200 font-semibold">{totalCost || 'Based on local averages'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Travel Packing Checklist */}
        <div className="glass p-6 rounded-[30px] border border-slate-200/40 dark:border-slate-800/50 space-y-5 shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500" />
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 flex items-center justify-center border border-purple-100/20 shadow-inner">
              <Briefcase className="h-5 w-5" />
            </div>
            <h3 className="font-extrabold text-slate-900 dark:text-white tracking-tight">Packing Checklist</h3>
          </div>

          <div className="max-h-[145px] overflow-y-auto pr-1">
            {packingChecklist.length > 0 ? (
              <div className="grid grid-cols-1 gap-2">
                {packingChecklist.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 bg-white/40 dark:bg-slate-900/45 px-3 py-2 rounded-xl border border-slate-200/25 dark:border-slate-800/30">
                    <div className="h-4.5 w-4.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20 shrink-0">
                      <CheckSquare className="h-3 w-3 text-emerald-500" />
                    </div>
                    <span className="text-xs text-slate-700 dark:text-slate-300 font-semibold">{item}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400">No specific packing list needed.</p>
            )}
          </div>
        </div>
      </div>

      {/* Expert Local Tips */}
      {travelTips.length > 0 && (
        <div className="glass p-6 rounded-[30px] border border-slate-200/40 dark:border-slate-800/50 space-y-5 shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-pink-500 to-orange-400" />
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-pink-50 dark:bg-pink-950/40 text-pink-600 dark:text-pink-400 flex items-center justify-center border border-pink-100/20 shadow-inner">
              <Info className="h-5 w-5" />
            </div>
            <h3 className="font-extrabold text-slate-900 dark:text-white tracking-tight">Local Tips & Insights</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {travelTips.map((tip, idx) => (
              <div key={idx} className="bg-white/45 dark:bg-slate-900/45 p-4.5 rounded-2xl border border-slate-200/20 dark:border-slate-800/30 flex gap-3">
                <span className="flex items-center justify-center h-6.5 w-6.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-650 dark:text-indigo-400 font-black text-xs shrink-0 shadow-sm border border-indigo-100/20 mt-0.5">
                  {idx + 1}
                </span>
                <p className="text-xs text-slate-650 dark:text-slate-350 leading-relaxed font-semibold">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
