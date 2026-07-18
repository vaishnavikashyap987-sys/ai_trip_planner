import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

const TripContext = createContext();

export const useTrip = () => useContext(TripContext);

export const TripProvider = ({ children }) => {
  const [currentItinerary, setCurrentItinerary] = useState(null);

  // User Auth states
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('aventra_user');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error(e);
    }
    return null;
  });
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [savedItineraries, setSavedItineraries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refineLoading, setRefineLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeDay, setActiveDay] = useState(1);
  const [selectedActivity, setSelectedActivity] = useState(null);

  // Persistence: Completed, favorites, notes, custom ordering
  const [completedActivities, setCompletedActivities] = useState({});
  const [favorites, setFavorites] = useState({});
  const [activityNotes, setActivityNotes] = useState({});

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  // Abort controller reference to cancel stale requests
  const abortControllerRef = useRef(null);

  // Load saved trips on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('ai_trip_planner_saved_trips');
      if (stored) {
        setSavedItineraries(JSON.parse(stored));
      }
    } catch (err) {
      console.error('Failed to load saved trips:', err);
    }
  }, []);

  // Save trips to local storage
  const saveSavedTripsToStorage = (updatedList) => {
    setSavedItineraries(updatedList);
    try {
      localStorage.setItem('ai_trip_planner_saved_trips', JSON.stringify(updatedList));
    } catch (err) {
      console.error('Failed to sync saved trips:', err);
    }
  };

  // Helper to construct unique activity key
  const getActivityKey = (dayNum, actIdx) => {
    if (!currentItinerary) return '';
    // Use destination and duration in key to avoid collision across different trips
    const tripId = currentItinerary.id || `${currentItinerary.destination}-${currentItinerary.duration}`;
    return `${tripId}-day${dayNum}-act${actIdx}`;
  };

  // Generate Itinerary
  const generateTrip = async (prompt) => {
    // Cancel any ongoing trip generation requests
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoading(true);
    setError(null);
    setSelectedActivity(null);
    setActiveDay(1);

    try {
      const response = await fetch('http://localhost:5000/api/generate-trip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
        signal: controller.signal
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Server returned an error generating your trip.');
      }

      const data = await response.json();
      
      // Inject unique ID to this trip
      data.id = `trip-${Date.now()}`;
      
      setCurrentItinerary(data);
      
      // Reset tracking states for new trip
      setCompletedActivities({});
      setFavorites({});
      setActivityNotes({});
      
      // Try to select the first activity on the map
      if (data.itinerary?.[0]?.activities?.[0]) {
        setSelectedActivity(data.itinerary[0].activities[0]);
      }
    } catch (err) {
      if (err.name === 'AbortError') {
        console.log('Generate request aborted.');
        return;
      }
      console.error('Error generating trip:', err);
      setError(err.message || 'Network error occurred. Please try again.');
    } finally {
      if (abortControllerRef.current === controller) {
        setLoading(false);
      }
    }
  };

  // Refine Itinerary
  const refineTrip = async (refinementPrompt) => {
    if (!currentItinerary) return;

    setRefineLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:5000/api/refine-trip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itinerary: currentItinerary,
          prompt: refinementPrompt
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Server error refining your itinerary.');
      }

      const data = await response.json();
      
      // Maintain the trip ID to preserve notes/completed/favorites where keys align
      data.id = currentItinerary.id;
      
      setCurrentItinerary(data);

      // Select first activity from updated day
      if (data.itinerary?.[activeDay - 1]?.activities?.[0]) {
        setSelectedActivity(data.itinerary[activeDay - 1].activities[0]);
      } else if (data.itinerary?.[0]?.activities?.[0]) {
        setSelectedActivity(data.itinerary[0].activities[0]);
      }
    } catch (err) {
      console.error('Error refining trip:', err);
      setError(err.message || 'Failed to refine trip.');
    } finally {
      setRefineLoading(false);
    }
  };

  // Save current trip to Saved List
  const saveTrip = (customName = null) => {
    if (!currentItinerary) return;
    
    // Check if trip already saved to update it, else create new
    const existingIndex = savedItineraries.findIndex(t => t.id === currentItinerary.id);
    const tripToSave = {
      ...currentItinerary,
      savedAt: new Date().toISOString(),
      customName: customName || currentItinerary.customName || `Trip to ${currentItinerary.destination}`
    };

    let updated;
    if (existingIndex > -1) {
      updated = [...savedItineraries];
      updated[existingIndex] = tripToSave;
    } else {
      updated = [tripToSave, ...savedItineraries];
    }
    
    // Also save corresponding state data (notes, completion, favorites) into the saved list
    tripToSave.meta = {
      completed: completedActivities,
      favorites,
      notes: activityNotes
    };

    saveSavedTripsToStorage(updated);
  };

  // Load a Saved Trip
  const loadSavedTrip = (trip) => {
    setCurrentItinerary(trip);
    if (trip.meta) {
      setCompletedActivities(trip.meta.completed || {});
      setFavorites(trip.meta.favorites || {});
      setActivityNotes(trip.meta.notes || {});
    } else {
      setCompletedActivities({});
      setFavorites({});
      setActivityNotes({});
    }
    setActiveDay(1);
    if (trip.itinerary?.[0]?.activities?.[0]) {
      setSelectedActivity(trip.itinerary[0].activities[0]);
    }
    setError(null);
  };

  // Delete a Saved Trip
  const deleteSavedTrip = (tripId) => {
    const updated = savedItineraries.filter(t => t.id !== tripId);
    saveSavedTripsToStorage(updated);
    if (currentItinerary && currentItinerary.id === tripId) {
      setCurrentItinerary(null);
    }
  };

  // Rename Saved Trip
  const renameSavedTrip = (tripId, newName) => {
    const updated = savedItineraries.map(t => {
      if (t.id === tripId) {
        return { ...t, customName: newName };
      }
      return t;
    });
    saveSavedTripsToStorage(updated);
    if (currentItinerary && currentItinerary.id === tripId) {
      setCurrentItinerary(prev => ({ ...prev, customName: newName }));
    }
  };

  // Duplicate Saved Trip
  const duplicateSavedTrip = (tripId) => {
    const trip = savedItineraries.find(t => t.id === tripId);
    if (!trip) return;

    const duplicated = {
      ...JSON.parse(JSON.stringify(trip)),
      id: `trip-${Date.now()}`,
      customName: `${trip.customName || `Trip to ${trip.destination}`} (Copy)`,
      savedAt: new Date().toISOString()
    };

    const updated = [duplicated, ...savedItineraries];
    saveSavedTripsToStorage(updated);
  };

  // -------------------------------------------------------------
  // Interactive Itinerary State Operations
  // -------------------------------------------------------------
  const toggleCompleted = (dayNum, actIdx) => {
    const key = getActivityKey(dayNum, actIdx);
    setCompletedActivities(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const toggleFavorite = (dayNum, actIdx) => {
    const key = getActivityKey(dayNum, actIdx);
    setFavorites(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const updateNotes = (dayNum, actIdx, notes) => {
    const key = getActivityKey(dayNum, actIdx);
    setActivityNotes(prev => ({
      ...prev,
      [key]: notes
    }));
  };

  // Delete Activity
  const deleteActivity = (dayNum, actIdx) => {
    if (!currentItinerary) return;

    const updated = { ...currentItinerary };
    const day = updated.itinerary.find(d => d.dayNumber === dayNum);
    if (!day) return;

    day.activities.splice(actIdx, 1);
    setCurrentItinerary(updated);
    
    // Clear selected if deleted
    setSelectedActivity(null);
  };

  // Duplicate Activity
  const duplicateActivity = (dayNum, actIdx) => {
    if (!currentItinerary) return;

    const updated = { ...currentItinerary };
    const day = updated.itinerary.find(d => d.dayNumber === dayNum);
    if (!day) return;

    const source = day.activities[actIdx];
    const clone = {
      ...JSON.parse(JSON.stringify(source)),
      time: 'Flexible'
    };
    
    day.activities.splice(actIdx + 1, 0, clone);
    setCurrentItinerary(updated);
  };

  // Move Activity Up/Down
  const moveActivity = (dayNum, actIdx, direction) => {
    if (!currentItinerary) return;

    const updated = { ...currentItinerary };
    const day = updated.itinerary.find(d => d.dayNumber === dayNum);
    if (!day) return;

    const newIdx = direction === 'up' ? actIdx - 1 : actIdx + 1;
    if (newIdx < 0 || newIdx >= day.activities.length) return;

    // Swap
    const temp = day.activities[actIdx];
    day.activities[actIdx] = day.activities[newIdx];
    day.activities[newIdx] = temp;

    setCurrentItinerary(updated);
  };

  // Reorder Activities (General Drag & Drop style fallback index set)
  const reorderActivities = (dayNum, startIndex, endIndex) => {
    if (!currentItinerary) return;

    const updated = { ...currentItinerary };
    const day = updated.itinerary.find(d => d.dayNumber === dayNum);
    if (!day) return;

    const [removed] = day.activities.splice(startIndex, 1);
    day.activities.splice(endIndex, 0, removed);

    setCurrentItinerary(updated);
  };

  // Update Activity Details
  const updateActivityDetails = (dayNum, actIdx, updatedDetails) => {
    if (!currentItinerary) return;

    const updated = { ...currentItinerary };
    const day = updated.itinerary.find(d => d.dayNumber === dayNum);
    if (!day) return;

    day.activities[actIdx] = {
      ...day.activities[actIdx],
      ...updatedDetails
    };

    setCurrentItinerary(updated);
  };

  // Progress Metric (Calculate ratio of completed activities)
  const getProgress = () => {
    if (!currentItinerary || !currentItinerary.itinerary) return 0;
    let total = 0;
    let completed = 0;

    currentItinerary.itinerary.forEach(day => {
      day.activities.forEach((act, idx) => {
        total++;
        const key = getActivityKey(day.dayNumber, idx);
        if (completedActivities[key]) {
          completed++;
        }
      });
    });

    return total === 0 ? 0 : Math.round((completed / total) * 100);
  };

  return (
    <TripContext.Provider value={{
      currentItinerary,
      setCurrentItinerary,
      savedItineraries,
      loading,
      refineLoading,
      error,
      setError,
      activeDay,
      setActiveDay,
      selectedActivity,
      setSelectedActivity,
      completedActivities,
      favorites,
      activityNotes,
      searchQuery,
      setSearchQuery,
      categoryFilter,
      setCategoryFilter,
      generateTrip,
      refineTrip,
      saveTrip,
      loadSavedTrip,
      deleteSavedTrip,
      renameSavedTrip,
      duplicateSavedTrip,
      toggleCompleted,
      toggleFavorite,
      updateNotes,
      deleteActivity,
      duplicateActivity,
      moveActivity,
      reorderActivities,
      updateActivityDetails,
      getProgress,
      getActivityKey,
      user,
      setUser,
      showAuthModal,
      setShowAuthModal
    }}>
      {children}
    </TripContext.Provider>
  );
};
