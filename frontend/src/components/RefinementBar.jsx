import React, { useState } from 'react';
import { useTrip } from '../context/TripContext';
import { Sparkles, ArrowRight, Loader2, Mic } from 'lucide-react';

const getContextSuggestions = (destination) => {
  const dest = (destination || '').toLowerCase();
  if (dest.includes('goa')) {
    return [
      'Replace Baga beach with spice plantation',
      'Make it more couples friendly',
      'Add romantic seafood dinner spots',
      'Reduce budget to ₹12,000'
    ];
  }
  if (dest.includes('paris')) {
    return [
      'Add romantic Seine river cruise',
      'Make it budget backpacking friendly',
      'Replace Louvre with bakeries & cafes',
      'Include Eiffel Tower at night'
    ];
  }
  if (dest.includes('tokyo') || dest.includes('japan')) {
    return [
      'Add anime shopping spots in Akihabara',
      'Make it sushi & dining heavy',
      'Include a day trip to Mt. Fuji',
      'Add historic shrines in Kyoto'
    ];
  }
  return [
    'Reduce budget to ₹15,000',
    'Make it family friendly',
    'Add adventure activities',
    'Regenerate Day 2'
  ];
};

export default function RefinementBar() {
  const { currentItinerary, refineTrip, refineLoading } = useTrip();
  const [refinePrompt, setRefinePrompt] = useState('');
  const [isListening, setIsListening] = useState(false);

  if (!currentItinerary) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!refinePrompt.trim() || refineLoading) return;
    refineTrip(refinePrompt.trim());
    setRefinePrompt('');
  };

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser. Please try Google Chrome or MS Edge!");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-US';
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const speechToText = event.results[0][0].transcript;
      setRefinePrompt(speechToText);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const suggestions = getContextSuggestions(currentItinerary.destination);

  return (
    <div className="glass-premium p-5 rounded-[24px] space-y-4 shadow-sm">
      <div className="flex items-center space-x-2 text-slate-900 dark:text-slate-100">
        <Sparkles className="h-5 w-5 text-indigo-500 shrink-0 animate-pulse" />
        <h3 className="font-bold text-base">Refine This Itinerary</h3>
      </div>
      <p className="text-xs text-slate-550 dark:text-slate-400">
        Modify your current plan using AI. Speak or type what to change (e.g. "make it family friendly" or "swap dinner with sushi").
      </p>

      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={refinePrompt}
          onChange={(e) => setRefinePrompt(e.target.value)}
          disabled={refineLoading}
          placeholder="Speak or type budget changes, custom activities..."
          className="w-full pl-4 pr-24 py-3 text-sm bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 dark:text-slate-202 placeholder-slate-400 disabled:opacity-70"
        />
        
        <div className="absolute right-2 top-2 flex items-center gap-1.5">
          {/* Speech Recognition Mic trigger */}
          <button
            type="button"
            onClick={startListening}
            disabled={refineLoading}
            className={`p-1.5 rounded-lg transition-all focus:outline-none cursor-pointer ${isListening ? 'bg-rose-500 text-white animate-pulse' : 'bg-slate-100 dark:bg-slate-800 text-slate-450 hover:bg-slate-200 hover:text-slate-650'}`}
            title="Speak your refinement prompt"
          >
            <Mic className="h-4.5 w-4.5" />
          </button>

          <button
            type="submit"
            disabled={!refinePrompt.trim() || refineLoading}
            className="p-1.5 bg-indigo-650 hover:bg-indigo-700 disabled:bg-slate-200 dark:disabled:bg-slate-800 text-white rounded-lg transition-all shadow-sm focus:outline-none cursor-pointer"
          >
            {refineLoading ? (
              <Loader2 className="h-4.5 w-4.5 animate-spin" />
            ) : (
              <ArrowRight className="h-4.5 w-4.5" />
            )}
          </button>
        </div>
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
            className="px-2.5 py-1 bg-white/40 dark:bg-slate-900/40 border border-white/50 dark:border-slate-800/50 text-slate-707 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-900/60 rounded-lg text-xs font-medium transition-all shadow-sm cursor-pointer"
          >
            {sug}
          </button>
        ))}
      </div>
    </div>
  );
}
