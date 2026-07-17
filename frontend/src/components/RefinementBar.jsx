import React, { useState } from 'react';
import { useTrip } from '../context/TripContext';
import { Sparkles, ArrowRight, Loader2 } from 'lucide-react';

export default function RefinementBar() {
  const { currentItinerary, refineTrip, refineLoading } = useTrip();
  const [refinePrompt, setRefinePrompt] = useState('');

  if (!currentItinerary) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!refinePrompt.trim() || refineLoading) return;
    refineTrip(refinePrompt.trim());
    setRefinePrompt('');
  };

  const suggestions = [
    'Reduce budget to ₹15,000',
    'Make it family friendly',
    'Add adventure activities',
    'Replace museums with beaches',
    'Regenerate Day 2'
  ];

  return (
    <div className="glass-premium p-5 rounded-[24px] space-y-4 shadow-sm">
      <div className="flex items-center space-x-2 text-slate-900 dark:text-slate-100">
        <Sparkles className="h-5 w-5 text-indigo-500 shrink-0" />
        <h3 className="font-bold text-base">Refine This Itinerary</h3>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Modify your current plan using AI. Tell us what to change (e.g. "make it family friendly" or "swap dinner with sushi"). Your edits and notes will be preserved where possible.
      </p>

      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={refinePrompt}
          onChange={(e) => setRefinePrompt(e.target.value)}
          disabled={refineLoading}
          placeholder="Ask AI to update the budget, change activities, add a day..."
          className="w-full pl-4 pr-12 py-3 text-sm bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 dark:text-slate-200 placeholder-slate-400 disabled:opacity-70"
        />
        
        <button
          type="submit"
          disabled={!refinePrompt.trim() || refineLoading}
          className="absolute right-2 top-2 p-1.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 dark:disabled:bg-slate-800 text-white rounded-lg transition-all shadow-sm focus:outline-none"
        >
          {refineLoading ? (
            <Loader2 className="h-4.5 w-4.5 animate-spin" />
          ) : (
            <ArrowRight className="h-4.5 w-4.5" />
          )}
        </button>
      </form>

      {/* Suggestion tags */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[10px] text-slate-400 font-semibold uppercase mr-1">Suggestions:</span>
        {suggestions.map((sug, idx) => (
          <button
            key={idx}
            type="button"
            disabled={refineLoading}
            onClick={() => {
              setRefinePrompt(sug);
              refineTrip(sug);
            }}
            className="px-2.5 py-1 bg-white/40 dark:bg-slate-900/40 border border-white/50 dark:border-slate-800/50 text-slate-700 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-900/60 rounded-lg text-xs font-medium transition-all shadow-sm"
          >
            {sug}
          </button>
        ))}
      </div>
    </div>
  );
}
