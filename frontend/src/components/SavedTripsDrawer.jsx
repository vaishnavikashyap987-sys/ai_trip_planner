import React, { useState } from 'react';
import { useTrip } from '../context/TripContext';
import { Bookmark, Trash2, Edit3, Copy, FolderOpen, Save, Check } from 'lucide-react';

export default function SavedTripsDrawer() {
  const { 
    currentItinerary, 
    savedItineraries, 
    saveTrip, 
    loadSavedTrip, 
    deleteSavedTrip, 
    renameSavedTrip, 
    duplicateSavedTrip 
  } = useTrip();

  const [renamingId, setRenamingId] = useState(null);
  const [renameValue, setRenameValue] = useState('');
  const [saveName, setSaveName] = useState('');

  const handleSaveCurrent = (e) => {
    e.preventDefault();
    if (!currentItinerary) return;
    const name = saveName.trim() || `Trip to ${currentItinerary.destination}`;
    saveTrip(name);
    setSaveName('');
  };

  const startRename = (trip) => {
    setRenamingId(trip.id);
    setRenameValue(trip.customName || `Trip to ${trip.destination}`);
  };

  const saveRename = (id) => {
    if (!renameValue.trim()) return;
    renameSavedTrip(id, renameValue.trim());
    setRenamingId(null);
  };

  return (
    <div className="glass p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 space-y-5 text-slate-800 dark:text-slate-200">
      <div className="flex items-center space-x-2 text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800/80 pb-3">
        <Bookmark className="h-5 w-5 text-indigo-500 shrink-0" />
        <h3 className="font-bold text-base">My Saved Trips</h3>
      </div>

      {/* Save current trip form */}
      {currentItinerary && (
        <form onSubmit={handleSaveCurrent} className="space-y-2 bg-slate-50 dark:bg-slate-900/40 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
          <label className="block text-[10px] text-slate-500 font-semibold uppercase">Save Current Trip</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={saveName}
              onChange={(e) => setSaveName(e.target.value)}
              placeholder="e.g. Goa Budget Trip 2026"
              className="flex-1 text-xs px-2.5 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-slate-200"
            />
            <button
              type="submit"
              className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1 shadow-sm transition-all"
            >
              <Save className="h-3.5 w-3.5" /> Save
            </button>
          </div>
        </form>
      )}

      {/* Saved list */}
      <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
        {savedItineraries.length === 0 ? (
          <div className="text-center py-6 text-slate-400 text-xs">
            No saved trips yet. Generate a trip and save it to view here!
          </div>
        ) : (
          savedItineraries.map((trip) => {
            const isCurrentlyActive = currentItinerary && currentItinerary.id === trip.id;
            const isRenaming = renamingId === trip.id;

            return (
              <div 
                key={trip.id} 
                className={`p-3 rounded-xl border flex flex-col gap-2.5 transition-all select-none ${
                  isCurrentlyActive 
                    ? 'bg-indigo-50/40 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-800/80 shadow-sm'
                    : 'bg-white/40 dark:bg-slate-900/10 border-slate-100 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-900/30'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  {isRenaming ? (
                    <div className="flex-1 flex gap-1.5" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="text"
                        value={renameValue}
                        onChange={(e) => setRenameValue(e.target.value)}
                        className="flex-1 text-xs px-2 py-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded focus:outline-indigo-500 text-slate-800 dark:text-slate-200"
                      />
                      <button
                        onClick={() => saveRename(trip.id)}
                        className="p-1 bg-emerald-500 text-white rounded hover:bg-emerald-600"
                      >
                        <Check className="h-3 w-3" />
                      </button>
                    </div>
                  ) : (
                    <div 
                      onClick={() => loadSavedTrip(trip)}
                      className="flex-1 cursor-pointer min-w-0"
                    >
                      <h4 className="font-bold text-xs text-slate-800 dark:text-slate-200 truncate hover:text-indigo-600 dark:hover:text-indigo-400">
                        {trip.customName || `Trip to ${trip.destination}`}
                      </h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">
                        {trip.duration} Days &bull; {trip.tripType} &bull; {new Date(trip.savedAt).toLocaleDateString()}
                      </p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => startRename(trip)}
                      title="Rename"
                      className="p-1 rounded hover:bg-slate-200/50 dark:hover:bg-slate-800 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => duplicateSavedTrip(trip.id)}
                      title="Duplicate"
                      className="p-1 rounded hover:bg-slate-200/50 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm('Are you sure you want to delete this trip?')) {
                          deleteSavedTrip(trip.id);
                        }
                      }}
                      title="Delete"
                      className="p-1 rounded hover:bg-rose-50 dark:hover:bg-rose-950/40 text-slate-400 hover:text-rose-600 dark:hover:text-rose-450"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {!isCurrentlyActive && (
                  <button
                    onClick={() => loadSavedTrip(trip)}
                    className="w-full py-1 text-center bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-900/60 dark:hover:bg-slate-800 rounded-lg text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 flex items-center justify-center gap-1 border border-slate-200/30 dark:border-slate-800/30"
                  >
                    <FolderOpen className="h-3 w-3" /> Load Itinerary
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
