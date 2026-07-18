import React, { useState, useEffect } from 'react';
import { useTrip } from '../context/TripContext';
import { 
  Calendar, DollarSign, Tag, Briefcase, Info, CheckSquare, Sparkles, Star, Users, CloudSun,
  Plane, Clock, Car, Coins, Languages, CheckCircle2, Trash2, Plus, Cloud
} from 'lucide-react';
import { motion } from 'framer-motion';
import { getPremiumDetails } from '../utils/premiumDataGenerator';
import TravelQuiz from './TravelQuiz';

// Helper to generate dynamic packing items based on duration and weather condition
const generateDynamicPackingList = (duration, weatherCondition, aiChecklist = []) => {
  const items = new Set();
  
  // Add AI checklist items if they exist
  if (aiChecklist && aiChecklist.length > 0) {
    aiChecklist.forEach(i => items.add(i));
  }

  // Base mandatory items
  items.add("Passport & IDs");
  items.add("Travel tickets & booking copies");
  items.add("Phone charger & power bank");
  items.add("First-aid kit & personal medicines");

  // Duration items
  const days = parseInt(duration) || 3;
  items.add(`Pack ${days + 1} sets of outfits`);

  // Weather-dependent items
  const cond = (weatherCondition || '').toLowerCase();
  if (cond.includes('rain') || cond.includes('shower') || cond.includes('drizzle')) {
    items.add("Compact travel umbrella");
    items.add("Waterproof windbreaker");
  } else if (cond.includes('snow') || cond.includes('cold') || cond.includes('chilly') || cond.includes('crisp')) {
    items.add("Thermal innerwear layer");
    items.add("Warm jacket or woolen coat");
    items.add("Gloves and thermal socks");
  } else if (cond.includes('sunny') || cond.includes('clear') || cond.includes('humid') || cond.includes('dry')) {
    items.add("Sunglasses / Shades");
    items.add("Sunscreen (SPF 50+)");
    items.add("Comfortable cap or sunhat");
  }

  return Array.from(items).map(text => ({ text, checked: false }));
};

export default function ItineraryOverview() {
  const { currentItinerary, getProgress, user } = useTrip();
  const [newItem, setNewItem] = useState('');

  if (!currentItinerary) return null;

  const {
    destination,
    duration,
    estimatedBudget,
    tripType,
    summary,
    bestSeason,
    packingChecklist = [],
    totalCost
  } = currentItinerary;

  const progress = getProgress();
  const details = getPremiumDetails(destination);

  // Interactive Checklist State
  const tripId = currentItinerary.id || 'default';
  const localStorageKey = `aventra_packing_${tripId}`;
  const [checklistItems, setChecklistItems] = useState([]);

  // Load packing list on mount and trip change
  useEffect(() => {
    try {
      const stored = localStorage.getItem(localStorageKey);
      if (stored) {
        setChecklistItems(JSON.parse(stored));
      } else {
        const initial = generateDynamicPackingList(
          duration,
          details.weatherToday?.condition,
          packingChecklist
        );
        setChecklistItems(initial);
        localStorage.setItem(localStorageKey, JSON.stringify(initial));
      }
    } catch (e) {
      console.error(e);
    }
  }, [tripId, duration, details.weatherToday?.condition, packingChecklist]);

  const syncChecklist = (updated) => {
    setChecklistItems(updated);
    localStorage.setItem(localStorageKey, JSON.stringify(updated));
  };

  const toggleItemChecked = (index) => {
    const updated = [...checklistItems];
    updated[index].checked = !updated[index].checked;
    syncChecklist(updated);
  };

  const deleteItem = (index) => {
    const updated = checklistItems.filter((_, idx) => idx !== index);
    syncChecklist(updated);
  };

  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItem.trim()) return;
    const updated = [...checklistItems, { text: newItem.trim(), checked: false }];
    syncChecklist(updated);
    setNewItem('');
  };

  const getGuestsCount = () => {
    const type = tripType?.toLowerCase() || '';
    if (type.includes('solo')) return '1 Guest';
    if (type.includes('romantic') || type.includes('couple') || type.includes('honeymoon')) return '2 Guests';
    if (type.includes('family') || type.includes('friends') || type.includes('group')) return '4 Guests';
    return '2 Guests';
  };

  const getDynamicRating = () => {
    if (!destination) return '9.6';
    const sum = destination.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const ratingVal = 9.2 + (sum % 8) * 0.1;
    return ratingVal.toFixed(1);
  };

  const totalItems = checklistItems.length;
  const checkedItems = checklistItems.filter(i => i.checked).length;
  const checklistPct = totalItems > 0 ? Math.round((checkedItems / totalItems) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Hero Summary Card */}
      <div className="relative overflow-hidden rounded-[28px] glass-premium p-6 shadow-sm space-y-4">
        {/* Top Badges & Flags */}
        <div className="flex items-center gap-2">
          <span className="bg-indigo-500/10 dark:bg-indigo-500/10 text-indigo-650 dark:text-indigo-400 text-[9px] font-black px-2.5 py-1 rounded-lg uppercase tracking-wider flex items-center gap-1 border border-indigo-500/20 shadow-sm">
            <Sparkles className="h-3 w-3" /> AI Generated
          </span>
          {user && (
            <span className="bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 text-[9px] font-black px-2.5 py-1 rounded-lg uppercase tracking-wider flex items-center gap-1 shadow-sm">
              <Cloud className="h-3 w-3 animate-pulse" /> Cloud Synced
            </span>
          )}
          <span className="bg-white/60 dark:bg-slate-900/60 px-2.5 py-0.5 rounded-lg text-xs border border-white/40 dark:border-slate-800/40 shadow-sm flex items-center justify-center">
            {details.flag}
          </span>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              {destination}
            </h2>
            <p className="text-slate-500 dark:text-slate-455 text-xs sm:text-sm mt-1 font-bold">
              {duration} Days &bull; {tripType}
            </p>
          </div>
          
          {/* Horizontal Row of Premium Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Score */}
            <div className="bg-white/60 dark:bg-slate-900/60 px-3 py-1.5 rounded-xl border border-white/50 dark:border-slate-800/40 text-center shadow-sm flex items-center gap-1.5">
              <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-400" />
              <span className="text-xs font-black text-slate-850 dark:text-slate-205">{getDynamicRating()}</span>
            </div>

            {/* Travelers */}
            <div className="bg-white/60 dark:bg-slate-900/60 px-3 py-1.5 rounded-xl border border-white/50 dark:border-slate-800/40 text-center shadow-sm flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-indigo-500" />
              <span className="text-xs font-black text-slate-855 dark:text-slate-200">{getGuestsCount()}</span>
            </div>

            {/* Weather Chip */}
            <div className="bg-white/60 dark:bg-slate-900/60 px-3 py-1.5 rounded-xl border border-white/50 dark:border-slate-800/40 text-center shadow-sm flex items-center gap-1.5">
              <CloudSun className="h-3.5 w-3.5 text-amber-500" />
              <span className="text-xs font-black text-slate-850 dark:text-slate-205">{details.weatherToday?.temp}</span>
            </div>

            {/* Budget Badge */}
            <div className="bg-indigo-500/10 px-3 py-1.5 rounded-xl border border-indigo-500/20 text-center shadow-sm">
              <span className="text-xs font-black text-indigo-650 dark:text-indigo-400">{estimatedBudget}</span>
            </div>
          </div>
        </div>

        <p className="text-slate-655 dark:text-slate-350 text-xs sm:text-sm leading-relaxed max-w-2xl border-l-2 border-indigo-400 pl-3 font-semibold">
          {summary}
        </p>

        {/* Real-time Progress Bar */}
        <div className="space-y-2 pt-2">
          <div className="flex justify-between text-xs font-bold text-slate-550 dark:text-slate-400">
            <span>Trip Progress</span>
            <span>{progress}% Completed</span>
          </div>
          <div className="h-2 w-full bg-slate-100/50 dark:bg-slate-800/40 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>

      {/* Grid of Key Info & Checklist */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Compact Key Information (7 Cols) */}
        <div className="md:col-span-7 glass-premium p-6 rounded-[24px] space-y-4 shadow-sm">
          <div className="flex items-center gap-2">
            <Info className="h-4.5 w-4.5 text-indigo-500" />
            <h3 className="font-bold text-base text-slate-900 dark:text-white tracking-tight">Key Information</h3>
          </div>

          <div className="grid grid-cols-2 gap-3.5 text-xs">
            {/* Season */}
            <div className="flex items-center gap-2.5 bg-white/30 dark:bg-slate-900/40 p-2.5 rounded-xl border border-white/40 dark:border-slate-850">
              <Calendar className="h-4 w-4 text-indigo-500 shrink-0" />
              <div className="min-w-0">
                <span className="text-[9px] text-slate-400 block uppercase font-bold">Best Season</span>
                <span className="text-slate-800 dark:text-slate-200 font-semibold truncate block">{bestSeason}</span>
              </div>
            </div>

            {/* Weather */}
            <div className="flex items-center gap-2.5 bg-white/30 dark:bg-slate-900/40 p-2.5 rounded-xl border border-white/40 dark:border-slate-850">
              <CloudSun className="h-4 w-4 text-amber-500 shrink-0" />
              <div className="min-w-0">
                <span className="text-[9px] text-slate-400 block uppercase font-bold">Weather Outlook</span>
                <span className="text-slate-800 dark:text-slate-200 font-semibold truncate block">{details.weatherToday?.condition}</span>
              </div>
            </div>

            {/* Estimated Cost */}
            <div className="flex items-center gap-2.5 bg-white/30 dark:bg-slate-900/40 p-2.5 rounded-xl border border-white/40 dark:border-slate-850">
              <DollarSign className="h-4 w-4 text-emerald-500 shrink-0" />
              <div className="min-w-0">
                <span className="text-[9px] text-slate-400 block uppercase font-bold">Estimated Cost</span>
                <span className="text-slate-800 dark:text-slate-200 font-semibold truncate block">{totalCost || 'Based on local averages'}</span>
              </div>
            </div>

            {/* Visa */}
            <div className="flex items-center gap-2.5 bg-white/30 dark:bg-slate-900/40 p-2.5 rounded-xl border border-white/40 dark:border-slate-850">
              <Plane className="h-4 w-4 text-indigo-500 shrink-0" />
              <div className="min-w-0">
                <span className="text-[9px] text-slate-400 block uppercase font-bold">Visa Required</span>
                <span className="text-slate-800 dark:text-slate-200 font-semibold truncate block" title={details.visa}>{details.visa}</span>
              </div>
            </div>

            {/* Timezone */}
            <div className="flex items-center gap-2.5 bg-white/30 dark:bg-slate-900/40 p-2.5 rounded-xl border border-white/40 dark:border-slate-850">
              <Clock className="h-4 w-4 text-blue-505 shrink-0" />
              <div className="min-w-0">
                <span className="text-[9px] text-slate-400 block uppercase font-bold">Time Zone</span>
                <span className="text-slate-800 dark:text-slate-200 font-semibold truncate block">{details.timezone}</span>
              </div>
            </div>

            {/* Local Transport */}
            <div className="flex items-center gap-2.5 bg-white/30 dark:bg-slate-900/40 p-2.5 rounded-xl border border-white/40 dark:border-slate-850">
              <Car className="h-4 w-4 text-slate-500 shrink-0" />
              <div className="min-w-0">
                <span className="text-[9px] text-slate-400 block uppercase font-bold">Local Transport</span>
                <span className="text-slate-800 dark:text-slate-200 font-semibold truncate block">Metro, Cab, Rentals</span>
              </div>
            </div>

            {/* Currency */}
            <div className="flex items-center gap-2.5 bg-white/30 dark:bg-slate-900/40 p-2.5 rounded-xl border border-white/40 dark:border-slate-850">
              <Coins className="h-4 w-4 text-amber-500 shrink-0" />
              <div className="min-w-0">
                <span className="text-[9px] text-slate-400 block uppercase font-bold">Currency</span>
                <span className="text-slate-800 dark:text-slate-200 font-semibold truncate block">{details.currency}</span>
              </div>
            </div>

            {/* Language */}
            <div className="flex items-center gap-2.5 bg-white/30 dark:bg-slate-900/40 p-2.5 rounded-xl border border-white/40 dark:border-slate-850">
              <Languages className="h-4 w-4 text-purple-550 shrink-0" />
              <div className="min-w-0">
                <span className="text-[9px] text-slate-400 block uppercase font-bold">Language</span>
                <span className="text-slate-800 dark:text-slate-200 font-semibold truncate block">{details.language}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Travel Packing Checklist (5 Cols) */}
        <div className="md:col-span-5 glass-premium p-6 rounded-[24px] space-y-4 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Briefcase className="h-4.5 w-4.5 text-purple-500" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white tracking-tight">Interactive Packing</h3>
              </div>
              <span className="text-[9px] bg-indigo-500/10 text-indigo-650 dark:text-indigo-400 px-2 py-0.5 rounded-md font-bold uppercase tracking-wider">
                {checkedItems}/{totalItems} Items
              </span>
            </div>

            {/* Add Custom Item form */}
            <form onSubmit={handleAddItem} className="flex gap-2">
              <input
                type="text"
                placeholder="Log packing item..."
                value={newItem}
                onChange={(e) => setNewItem(e.target.value)}
                className="flex-1 px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1.5 focus:ring-indigo-500 text-slate-900 dark:text-white"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white transition-all cursor-pointer active:scale-95"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </form>

            <div className="max-h-[150px] overflow-y-auto pr-1 space-y-2">
              {totalItems > 0 ? (
                checklistItems.map((item, idx) => {
                  return (
                    <div 
                      key={idx} 
                      className="group/item flex items-center justify-between bg-white/30 dark:bg-slate-900/40 px-3 py-2 rounded-xl border border-white/40 dark:border-slate-850 hover:bg-white/45 transition-colors"
                    >
                      <label 
                        className="flex items-center gap-2.5 cursor-pointer min-w-0 flex-1"
                        onClick={() => toggleItemChecked(idx)}
                      >
                        <div className={`h-4.5 w-4.5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${item.checked ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-350 dark:border-slate-700'}`}>
                          {item.checked && <span className="text-[8px] font-black">✓</span>}
                        </div>
                        <span className={`text-xs font-semibold truncate ${item.checked ? 'line-through text-slate-400 dark:text-slate-550' : 'text-slate-700 dark:text-slate-300'}`}>
                          {item.text}
                        </span>
                      </label>
                      
                      <button
                        onClick={() => deleteItem(idx)}
                        className="p-0.5 text-slate-400 hover:text-rose-500 transition-colors rounded-lg cursor-pointer md:opacity-0 group-hover/item:opacity-100"
                        title="Delete item"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })
              ) : (
                <p className="text-xs text-slate-455 italic text-center py-4">Checklist is empty. Add items above!</p>
              )}
            </div>
          </div>

          {/* Checklist Footer Score */}
          {totalItems > 0 && (
            <div className="pt-3 border-t border-slate-100/55 dark:border-slate-800/40 flex flex-col gap-1.5">
              <div className="flex justify-between text-[11px] font-bold text-slate-455">
                <span>Items Packed</span>
                <span>{checklistPct}% Packed</span>
              </div>
              <div className="h-1.5 w-full bg-slate-150/40 dark:bg-slate-800/40 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full transition-all duration-300"
                  style={{ width: `${checklistPct}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Travel Trivia & Fun Facts */}
      <TravelQuiz />
    </div>
  );
}
