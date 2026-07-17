import React, { useState } from 'react';
import { useTrip } from '../context/TripContext';
import { 
  Clock, MapPin, Tag, Heart, CheckCircle2, Trash2, Copy, ArrowUp, ArrowDown, Edit3, 
  Save, X, ChevronDown, ChevronUp, Search, SlidersHorizontal, MessageSquare, Map
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ItineraryDay() {
  const { 
    currentItinerary, 
    activeDay, 
    setActiveDay, 
    selectedActivity, 
    setSelectedActivity,
    completedActivities,
    favorites,
    activityNotes,
    toggleCompleted,
    toggleFavorite,
    updateNotes,
    deleteActivity,
    duplicateActivity,
    moveActivity,
    updateActivityDetails,
    getActivityKey,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter
  } = useTrip();

  // Day accordion expand/collapse state (tracks open days)
  const [expandedDays, setExpandedDays] = useState({ [activeDay]: true });
  // Edit mode tracking: { 'day-actIndex': boolean }
  const [editingAct, setEditingAct] = useState(null);
  const [editForm, setEditForm] = useState({});
  // Notes visibility tracking: { 'day-actIndex': boolean }
  const [openNotes, setOpenNotes] = useState({});

  if (!currentItinerary || !currentItinerary.itinerary) return null;

  const toggleDayExpand = (dayNum) => {
    setExpandedDays(prev => ({
      ...prev,
      [dayNum]: !prev[dayNum]
    }));
    setActiveDay(dayNum);
  };

  const expandAllDays = () => {
    const all = {};
    currentItinerary.itinerary.forEach(d => {
      all[d.dayNumber] = true;
    });
    setExpandedDays(all);
  };

  const collapseAllDays = () => {
    setExpandedDays({});
  };

  // Start Editing Activity
  const startEdit = (dayNum, idx, act) => {
    const key = `${dayNum}-${idx}`;
    setEditingAct(key);
    setEditForm({
      place: act.place,
      description: act.description,
      time: act.time,
      cost: act.cost,
      duration: act.duration,
      category: act.category,
      lat: act.coordinates?.lat || '',
      lng: act.coordinates?.lng || ''
    });
  };

  // Save Edited Activity
  const saveEdit = (dayNum, idx) => {
    const updated = {
      place: editForm.place,
      description: editForm.description,
      time: editForm.time,
      cost: parseFloat(editForm.cost) || 0,
      duration: editForm.duration,
      category: editForm.category,
      coordinates: {
        lat: parseFloat(editForm.lat) || 0,
        lng: parseFloat(editForm.lng) || 0
      }
    };
    updateActivityDetails(dayNum, idx, updated);
    setEditingAct(null);
  };

  // Filter Activities based on Search and Category
  const getFilteredActivities = (activities, dayNum) => {
    return activities.filter((act, idx) => {
      // Search text match
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = query === '' || 
        act.place.toLowerCase().includes(query) || 
        act.description.toLowerCase().includes(query) ||
        (activityNotes[getActivityKey(dayNum, idx)] || '').toLowerCase().includes(query);
      
      // Category filter match
      const matchesCategory = categoryFilter === 'All' || act.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  };

  const categories = ['All', 'Sightseeing', 'Food', 'Adventure', 'Relaxation', 'Transit', 'Shopping'];

  return (
    <div className="space-y-6">
      {/* Search & Filter Header Bar */}
      <div className="glass-premium p-4 rounded-[20px] flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm">
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3 top-2.5 h-4.5 w-4.5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search activities or notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm bg-white/40 dark:bg-slate-900/50 border border-white/40 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800 dark:text-slate-200 placeholder-slate-400"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <SlidersHorizontal className="h-4.5 w-4.5 text-slate-400 shrink-0" />
          <div className="flex gap-1 overflow-x-auto no-scrollbar pb-1 md:pb-0 w-full md:w-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  categoryFilter === cat 
                    ? 'bg-indigo-650 text-white shadow-sm' 
                    : 'bg-white/30 dark:bg-slate-900/40 text-slate-650 dark:text-slate-400 hover:bg-white/60 dark:hover:bg-slate-800 border border-white/20 dark:border-slate-800/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Accordion Action buttons */}
      <div className="flex justify-between items-center px-1">
        <div className="flex gap-2">
          <button 
            onClick={expandAllDays}
            className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
          >
            Expand All Days
          </button>
          <span className="text-slate-300 dark:text-slate-700">|</span>
          <button 
            onClick={collapseAllDays}
            className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
          >
            Collapse All Days
          </button>
        </div>

        {/* Jump to Day Shortcuts */}
        <div className="flex items-center space-x-1.5">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Jump to:</span>
          {currentItinerary.itinerary.map(day => (
            <button
              key={day.dayNumber}
              onClick={() => {
                setActiveDay(day.dayNumber);
                setExpandedDays(prev => ({ ...prev, [day.dayNumber]: true }));
                const element = document.getElementById(`day-accordion-${day.dayNumber}`);
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
              }}
              className={`w-7 h-7 rounded-lg text-xs font-bold border transition-all ${
                activeDay === day.dayNumber
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300'
              }`}
            >
              D{day.dayNumber}
            </button>
          ))}
        </div>
      </div>

      {/* Accordion Days List */}
      <div className="space-y-4">
        {currentItinerary.itinerary.map((day) => {
          const isDayExpanded = expandedDays[day.dayNumber];
          const filteredActivities = getFilteredActivities(day.activities, day.dayNumber);

          return (
            <div 
              key={day.dayNumber} 
              id={`day-accordion-${day.dayNumber}`}
              className={`glass-premium rounded-[24px] border transition-all duration-350 overflow-hidden shadow-sm ${
                activeDay === day.dayNumber 
                  ? 'border-indigo-500/50 ring-4 ring-indigo-500/5' 
                  : 'border-white/20 dark:border-slate-800/40'
              }`}
            >
              {/* Accordion Header */}
              <div 
                onClick={() => toggleDayExpand(day.dayNumber)}
                className="p-5 flex items-center justify-between cursor-pointer bg-slate-50/50 dark:bg-slate-900/30 hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-all select-none"
              >
                <div className="flex items-center space-x-3.5">
                  <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-black text-sm border border-indigo-550/10">
                    D{day.dayNumber}
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-905 dark:text-slate-100 text-base">{day.theme}</h3>
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-wider">
                      {filteredActivities.length} {filteredActivities.length === 1 ? 'activity' : 'activities'}
                    </p>
                  </div>
                </div>

                <div>
                  {isDayExpanded ? (
                    <ChevronUp className="h-5 w-5 text-slate-400" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-slate-400" />
                  )}
                </div>
              </div>

              {/* Accordion Body */}
              <AnimatePresence initial={false}>
                {isDayExpanded && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                  >
                    <div className="p-6 border-t border-white/20 dark:border-slate-800/40 bg-white/10 dark:bg-slate-900/5 space-y-6 pl-8 relative">
                      {/* Vertical timeline line */}
                      <div className="absolute left-6.5 top-5 bottom-5 w-[1.5px] bg-slate-200 dark:bg-slate-800 pointer-events-none" />

                      {filteredActivities.length === 0 ? (
                        <div className="text-center py-6 text-slate-400 text-xs">
                          No activities match your filter.
                        </div>
                      ) : (
                        filteredActivities.map((act, index) => {
                          const actKey = getActivityKey(day.dayNumber, index);
                          const isCompleted = !!completedActivities[actKey];
                          const isFavorite = !!favorites[actKey];
                          const hasNotes = !!activityNotes[actKey];
                          const isSelected = selectedActivity && selectedActivity.place === act.place;
                          const editKey = `${day.dayNumber}-${index}`;
                          const isEditing = editingAct === editKey;
                          const showNotes = !!openNotes[editKey];

                           return (
                            <motion.div
                              key={act.place + index}
                              layout
                              onClick={() => setSelectedActivity(act)}
                              className={`relative group flex gap-4 p-4.5 rounded-xl border transition-all select-none cursor-pointer hover-lift ${
                                isSelected 
                                  ? 'bg-white/60 dark:bg-slate-900/50 border-indigo-500 dark:border-indigo-400 shadow-sm ring-1 ring-indigo-500/20' 
                                  : 'bg-white/30 dark:bg-slate-900/20 border-white/35 dark:border-slate-800/40 hover:bg-white/45 dark:hover:bg-slate-900/30'
                              } ${isCompleted ? 'opacity-65' : ''}`}
                            >
                              {/* Absolute Timeline Checkbox Dot */}
                              <div className="absolute left-[-29px] top-6.5 z-20 shrink-0">
                                <button 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleCompleted(day.dayNumber, index);
                                  }}
                                  className="focus:outline-none bg-white dark:bg-slate-900 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center p-0.5"
                                >
                                  <CheckCircle2 
                                    className={`h-4 w-4 transition-all ${
                                      isCompleted 
                                        ? 'text-emerald-500 fill-emerald-500/10' 
                                        : 'text-slate-300 dark:text-slate-700 hover:text-indigo-500'
                                    }`} 
                                  />
                                </button>
                              </div>

                              {/* Middle Activity Content */}
                              <div className="flex-1 min-w-0 space-y-2">
                                {isEditing ? (
                                  /* EDITING VIEW */
                                  <div className="space-y-3 p-1 text-slate-800 dark:text-slate-200" onClick={(e) => e.stopPropagation()}>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                                      <div>
                                        <label className="block text-[10px] text-slate-400 font-semibold mb-1 uppercase">Place Name</label>
                                        <input 
                                          type="text" 
                                          value={editForm.place}
                                          onChange={(e) => setEditForm({ ...editForm, place: e.target.value })}
                                          className="w-full text-xs p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-indigo-500"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-[10px] text-slate-400 font-semibold mb-1 uppercase">Time Slot</label>
                                        <input 
                                          type="text" 
                                          value={editForm.time}
                                          onChange={(e) => setEditForm({ ...editForm, time: e.target.value })}
                                          className="w-full text-xs p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-indigo-500"
                                        />
                                      </div>
                                    </div>

                                    <div>
                                      <label className="block text-[10px] text-slate-400 font-semibold mb-1 uppercase">Description</label>
                                      <textarea 
                                        value={editForm.description}
                                        onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                                        rows="2"
                                        className="w-full text-xs p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-indigo-500"
                                      />
                                    </div>

                                    <div className="grid grid-cols-3 gap-2.5">
                                      <div>
                                        <label className="block text-[10px] text-slate-400 font-semibold mb-1 uppercase">Cost (INR)</label>
                                        <input 
                                          type="number" 
                                          value={editForm.cost}
                                          onChange={(e) => setEditForm({ ...editForm, cost: e.target.value })}
                                          className="w-full text-xs p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-indigo-500"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-[10px] text-slate-400 font-semibold mb-1 uppercase">Duration</label>
                                        <input 
                                          type="text" 
                                          value={editForm.duration}
                                          onChange={(e) => setEditForm({ ...editForm, duration: e.target.value })}
                                          className="w-full text-xs p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-indigo-500"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-[10px] text-slate-400 font-semibold mb-1 uppercase">Category</label>
                                        <select 
                                          value={editForm.category}
                                          onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                                          className="w-full text-xs p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-indigo-500"
                                        >
                                          {categories.filter(c => c !== 'All').map(c => (
                                            <option key={c} value={c}>{c}</option>
                                          ))}
                                        </select>
                                      </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2.5">
                                      <div>
                                        <label className="block text-[10px] text-slate-400 font-semibold mb-1 uppercase">Latitude</label>
                                        <input 
                                          type="number" 
                                          step="0.0001"
                                          value={editForm.lat}
                                          onChange={(e) => setEditForm({ ...editForm, lat: e.target.value })}
                                          className="w-full text-xs p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-indigo-500"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-[10px] text-slate-400 font-semibold mb-1 uppercase">Longitude</label>
                                        <input 
                                          type="number" 
                                          step="0.0001"
                                          value={editForm.lng}
                                          onChange={(e) => setEditForm({ ...editForm, lng: e.target.value })}
                                          className="w-full text-xs p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-indigo-500"
                                        />
                                      </div>
                                    </div>

                                    <div className="flex justify-end space-x-2 pt-1">
                                      <button 
                                        onClick={() => setEditingAct(null)}
                                        className="px-3 py-1.5 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
                                      >
                                        Cancel
                                      </button>
                                      <button 
                                        onClick={() => saveEdit(day.dayNumber, index)}
                                        className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-semibold hover:bg-indigo-700 flex items-center gap-1 shadow-sm"
                                      >
                                        <Save className="h-3.5 w-3.5" /> Save Changes
                                      </button>
                                    </div>
                                  </div>
                                ) : (
                                  /* STANDARD RENDERING VIEW */
                                  <>
                                    <div className="flex items-center flex-wrap gap-2 text-xs text-slate-500 dark:text-slate-400">
                                      <span className="flex items-center gap-1 font-semibold text-indigo-600 dark:text-indigo-400">
                                        <Clock className="h-3.5 w-3.5 shrink-0" />
                                        {act.time}
                                      </span>
                                      <span>&bull;</span>
                                      <span>{act.duration}</span>
                                      <span>&bull;</span>
                                      <span className="flex items-center gap-1 capitalize px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px]">
                                        <Tag className="h-3 w-3 shrink-0" />
                                        {act.category}
                                      </span>
                                    </div>

                                    <h4 className={`font-bold text-base text-slate-900 dark:text-slate-100 ${isCompleted ? 'line-through text-slate-400' : ''}`}>
                                      {act.place}
                                    </h4>

                                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                                      {act.description}
                                    </p>

                                    <div className="flex items-center flex-wrap gap-x-4 gap-y-2 pt-1 text-xs text-slate-500">
                                      <span className="font-semibold text-slate-700 dark:text-slate-300">
                                        Cost: {act.cost === 0 ? 'Free' : `₹${act.cost}`}
                                      </span>

                                      {/* Lat Lng display */}
                                      {act.coordinates?.lat && (
                                        <span className="flex items-center gap-1 text-[10px] text-slate-400 shrink-0">
                                          <Map className="h-3 w-3" />
                                          {act.coordinates.lat.toFixed(3)}, {act.coordinates.lng.toFixed(3)}
                                        </span>
                                      )}
                                    </div>
                                  </>
                                )}

                                {/* User Notes Drawer */}
                                {showNotes && (
                                  <div className="mt-3 p-3 bg-indigo-50/40 dark:bg-indigo-950/20 rounded-xl border border-indigo-100/50 dark:border-indigo-900/50" onClick={(e) => e.stopPropagation()}>
                                    <label className="block text-[10px] text-indigo-700 dark:text-indigo-400 font-semibold mb-1 uppercase">My Personal Notes</label>
                                    <textarea
                                      rows="3"
                                      value={activityNotes[actKey] || ''}
                                      onChange={(e) => updateNotes(day.dayNumber, index, e.target.value)}
                                      placeholder="Add note details, booking confirmation numbers, timings..."
                                      className="w-full text-xs p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 focus:outline-indigo-500"
                                    />
                                    <div className="flex justify-end mt-1.5">
                                      <button 
                                        onClick={() => setOpenNotes(prev => ({ ...prev, [editKey]: false }))}
                                        className="text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
                                      >
                                        Close Notes
                                      </button>
                                    </div>
                                  </div>
                                )}

                                {/* Compact inline notes preview if closed but has content */}
                                {!showNotes && hasNotes && (
                                  <div className="mt-2 text-[11px] bg-slate-100 dark:bg-slate-900 p-2 rounded-lg border-l-2 border-indigo-500 max-w-lg text-slate-500 dark:text-slate-400 truncate">
                                    <span className="font-semibold text-indigo-600 dark:text-indigo-400">Note: </span>
                                    {activityNotes[actKey]}
                                  </div>
                                )}
                              </div>

                              {/* Right Interactive Controls */}
                              {!isEditing && (
                                <div className="flex flex-col items-center justify-between self-stretch pl-2 border-l border-slate-100 dark:border-slate-800 shrink-0 space-y-2">
                                  {/* Top Actions: completed + favorite */}
                                  <div className="flex items-center gap-1.5">
                                    <button 
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        toggleFavorite(day.dayNumber, index);
                                      }}
                                      className="p-1 rounded hover:bg-slate-200/50 dark:hover:bg-slate-800 transition-all text-slate-400 hover:text-rose-500"
                                    >
                                      <Heart className={`h-4.5 w-4.5 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
                                    </button>

                                    <button 
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setOpenNotes(prev => ({ ...prev, [editKey]: !prev[editKey] }));
                                      }}
                                      className={`p-1 rounded hover:bg-slate-200/50 dark:hover:bg-slate-800 transition-all ${hasNotes ? 'text-indigo-500' : 'text-slate-400 hover:text-indigo-500'}`}
                                    >
                                      <MessageSquare className="h-4.5 w-4.5" />
                                    </button>
                                  </div>

                                  {/* Reordering Up/Down */}
                                  <div className="flex flex-col gap-0.5 opacity-70 group-hover:opacity-100 transition-all duration-200">
                                    <button 
                                      disabled={index === 0}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        moveActivity(day.dayNumber, index, 'up');
                                      }}
                                      className="p-0.5 rounded hover:bg-slate-200/50 dark:hover:bg-slate-800 disabled:opacity-30 disabled:hover:bg-transparent text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                                    >
                                      <ArrowUp className="h-4 w-4" />
                                    </button>
                                    <button 
                                      disabled={index === day.activities.length - 1}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        moveActivity(day.dayNumber, index, 'down');
                                      }}
                                      className="p-0.5 rounded hover:bg-slate-200/50 dark:hover:bg-slate-800 disabled:opacity-30 disabled:hover:bg-transparent text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                                    >
                                      <ArrowDown className="h-4 w-4" />
                                    </button>
                                  </div>

                                  {/* CRUD utility options */}
                                  <div className="flex items-center gap-1 opacity-70 group-hover:opacity-100 transition-all duration-200">
                                    <button 
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        startEdit(day.dayNumber, index, act);
                                      }}
                                      title="Edit activity"
                                      className="p-1 rounded hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                                    >
                                      <Edit3 className="h-3.5 w-3.5" />
                                    </button>
                                    
                                    <button 
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        duplicateActivity(day.dayNumber, index);
                                      }}
                                      title="Duplicate activity"
                                      className="p-1 rounded hover:bg-slate-200/50 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                                    >
                                      <Copy className="h-3.5 w-3.5" />
                                    </button>
                                    
                                    <button 
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        if (confirm('Are you sure you want to delete this activity?')) {
                                          deleteActivity(day.dayNumber, index);
                                        }
                                      }}
                                      title="Delete activity"
                                      className="p-1 rounded hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                </div>
                              )}
                            </motion.div>
                          );
                        })
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
