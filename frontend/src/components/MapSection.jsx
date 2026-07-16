import React, { useEffect, useRef } from 'react';
import { useTrip } from '../context/TripContext';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Custom category colors for map markers
const CATEGORY_COLORS = {
  Sightseeing: '#3b82f6', // blue
  Food: '#f59e0b',        // amber
  Adventure: '#10b981',   // emerald
  Relaxation: '#8b5cf6',  // violet
  Transit: '#6b7280',     // gray
  Shopping: '#ec4899',    // pink
  Default: '#ef4444'      // red
};

export default function MapSection() {
  const { currentItinerary, activeDay, selectedActivity, setSelectedActivity } = useTrip();
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const routeLineRef = useRef(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Create Leaflet map instance
    const map = L.map(mapContainerRef.current, {
      zoomControl: true,
      attributionControl: false // keep it clean
    }).setView([15.2993, 74.1240], 10); // initial fallback to Goa

    // Standard OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update Markers when activeDay, itinerary or selectedActivity changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !currentItinerary || !currentItinerary.itinerary) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    // Clear polyline route
    if (routeLineRef.current) {
      routeLineRef.current.remove();
      routeLineRef.current = null;
    }

    const dayData = currentItinerary.itinerary.find(d => d.dayNumber === activeDay);
    if (!dayData || !dayData.activities || dayData.activities.length === 0) return;

    const coordinatesList = [];

    dayData.activities.forEach((act, index) => {
      // Skip if coordinates are missing or invalid
      if (!act.coordinates || typeof act.coordinates.lat !== 'number' || typeof act.coordinates.lng !== 'number') {
        return;
      }

      const { lat, lng } = act.coordinates;
      coordinatesList.push([lat, lng]);

      const isSelected = selectedActivity && selectedActivity.place === act.place;
      const color = CATEGORY_COLORS[act.category] || CATEGORY_COLORS.Default;

      // Premium DivIcon with category color and numbering
      const iconHtml = `
        <div class="flex items-center justify-center w-8 h-8 rounded-full border-2 border-white shadow-lg text-white font-semibold text-xs transition-all duration-300"
             style="background-color: ${color}; transform: ${isSelected ? 'scale(1.25)' : 'scale(1)'}; box-shadow: ${isSelected ? `0 0 12px 4px ${color}88` : '0 4px 6px rgba(0,0,0,0.2)'};">
          ${index + 1}
        </div>
      `;

      const customIcon = L.divIcon({
        html: iconHtml,
        className: 'custom-map-marker-container',
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      const marker = L.marker([lat, lng], { icon: customIcon })
        .addTo(map)
        .bindPopup(`
          <div class="p-1">
            <h4 class="font-bold text-gray-900 dark:text-gray-900">${act.place}</h4>
            <p class="text-xs text-gray-500 m-0">${act.time} &bull; ${act.category}</p>
            <p class="text-xs text-gray-700 mt-1 mb-0">${act.description.substring(0, 80)}...</p>
          </div>
        `);

      // Set click listener
      marker.on('click', () => {
        setSelectedActivity(act);
      });

      markersRef.current.push(marker);
    });

    // Draw route path between day's activities
    if (coordinatesList.length > 1) {
      const activeColor = CATEGORY_COLORS.Sightseeing;
      const routeLine = L.polyline(coordinatesList, {
        color: activeColor,
        weight: 3,
        opacity: 0.6,
        dashArray: '5, 10',
        lineJoin: 'round'
      }).addTo(map);

      routeLineRef.current = routeLine;
    }

    // Fit map bounds to show all markers
    if (coordinatesList.length > 0) {
      const bounds = L.latLngBounds(coordinatesList);
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
    }
  }, [currentItinerary, activeDay, selectedActivity]);

  // Center Map on Selected Activity
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !selectedActivity || !selectedActivity.coordinates) return;
    const { lat, lng } = selectedActivity.coordinates;
    if (typeof lat === 'number' && typeof lng === 'number') {
      map.setView([lat, lng], Math.max(map.getZoom(), 14), {
        animate: true,
        duration: 0.8
      });
    }
  }, [selectedActivity]);

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-md border border-slate-200/80 dark:border-slate-800/80">
      <div ref={mapContainerRef} className="w-full h-full" style={{ minHeight: '350px' }} />
      
      {/* Category Legend Overlay */}
      <div className="absolute bottom-4 left-4 z-[1000] glass px-3 py-2 rounded-xl text-xs space-y-1 shadow-md max-w-[200px] border border-slate-200/50 dark:border-slate-800/50 text-slate-800 dark:text-slate-200">
        <h4 className="font-semibold mb-1 text-slate-900 dark:text-slate-100">Categories</h4>
        <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[10px]">
          {Object.entries(CATEGORY_COLORS).map(([cat, col]) => (
            <div key={cat} className="flex items-center space-x-1">
              <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: col }} />
              <span className="truncate">{cat}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
