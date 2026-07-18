import React, { useEffect, useRef, useState } from 'react';
import { useTrip } from '../context/TripContext';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, ExternalLink, Navigation, Compass, Hotel, Utensils, Clock, Navigation2 } from 'lucide-react';

// Category colors for markers
const CATEGORY_COLORS = {
  Sightseeing: '#3b82f6',
  Food: '#f59e0b',
  Adventure: '#10b981',
  Relaxation: '#8b5cf6',
  Transit: '#6b7280',
  Shopping: '#ec4899',
  Default: '#ef4444'
};

// Destination coordinate lookup (expanded)
const DEST_COORDS = {
  'goa':         { lat: 15.2993, lng: 74.1240 },
  'kerala':      { lat: 10.8505, lng: 76.2711 },
  'delhi':       { lat: 28.7041, lng: 77.1025 },
  'mumbai':      { lat: 19.0760, lng: 72.8777 },
  'jaipur':      { lat: 26.9124, lng: 75.7873 },
  'agra':        { lat: 27.1767, lng: 78.0081 },
  'shimla':      { lat: 31.1048, lng: 77.1734 },
  'manali':      { lat: 32.2396, lng: 77.1887 },
  'kashmir':     { lat: 34.0837, lng: 74.7973 },
  'srinagar':    { lat: 34.0837, lng: 74.7973 },
  'udaipur':     { lat: 24.5854, lng: 73.7125 },
  'varanasi':    { lat: 25.3176, lng: 82.9739 },
  'kolkata':     { lat: 22.5726, lng: 88.3639 },
  'chennai':     { lat: 13.0827, lng: 80.2707 },
  'bangalore':   { lat: 12.9716, lng: 77.5946 },
  'hyderabad':   { lat: 17.3850, lng: 78.4867 },
  'pune':        { lat: 18.5204, lng: 73.8567 },
  'darjeeling':  { lat: 27.0410, lng: 88.2663 },
  'rishikesh':   { lat: 30.0869, lng: 78.2676 },
  'amritsar':    { lat: 31.6340, lng: 74.8723 },
  'ooty':        { lat: 11.4102, lng: 76.6950 },
  'coorg':       { lat: 12.3375, lng: 75.8069 },
  'bali':        { lat: -8.3405, lng: 115.0920 },
  'paris':       { lat: 48.8566, lng: 2.3522 },
  'london':      { lat: 51.5074, lng: -0.1278 },
  'tokyo':       { lat: 35.6762, lng: 139.6503 },
  'dubai':       { lat: 25.2048, lng: 55.2708 },
  'singapore':   { lat: 1.3521,  lng: 103.8198 },
  'bangkok':     { lat: 13.7563, lng: 100.5018 },
  'kyoto':       { lat: 35.0116, lng: 135.7681 },
  'new york':    { lat: 40.7128, lng: -74.0060 },
  'santorini':   { lat: 36.3932, lng: 25.4615 },
  'swiss':       { lat: 46.8182, lng: 8.2275 },
  'switzerland': { lat: 46.8182, lng: 8.2275 },
};

function getDestCoords(destination) {
  if (!destination) return { lat: 28.7041, lng: 77.1025 };
  const key = destination.toLowerCase().trim();
  for (const [name, coords] of Object.entries(DEST_COORDS)) {
    if (key.includes(name)) return coords;
  }
  return { lat: 28.7041, lng: 77.1025 }; // Delhi fallback
}

export default function MapSection() {
  const { currentItinerary, activeDay, selectedActivity, setSelectedActivity } = useTrip();
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const routeLineRef = useRef(null);

  // Live driving route statistics overlay state
  const [routeStats, setRouteStats] = useState(null);
  const [routingLoading, setRoutingLoading] = useState(false);

  // Initialize map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    const initialCenter = getDestCoords(currentItinerary?.destination);

    const map = L.map(mapContainerRef.current, {
      zoomControl: false, // Turn off default zoom control for premium floating feel
      attributionControl: false,
    }).setView([initialCenter.lat, initialCenter.lng], 12);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
    }).addTo(map);

    // Add clean custom zoom control at the bottom right
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Center map on destination (with Nominatim Geocoding fallback)
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !currentItinerary?.destination) return;
    
    const dest = currentItinerary.destination;
    const key = dest.toLowerCase().trim();
    let coords = null;
    
    for (const [name, c] of Object.entries(DEST_COORDS)) {
      if (key.includes(name)) {
        coords = c;
        break;
      }
    }
    
    if (coords) {
      map.setView([coords.lat, coords.lng], 12, { animate: true });
    } else {
      // Dynamic OSM Nominatim lookup
      fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(dest)}&limit=1`)
        .then(res => res.json())
        .then(data => {
          if (data && data[0]) {
            const lat = parseFloat(data[0].lat);
            const lng = parseFloat(data[0].lon);
            map.setView([lat, lng], 12, { animate: true });
          }
        })
        .catch(err => {
          console.error('OSM Nominatim Geocoding failed, falling back to Delhi:', err);
          map.setView([28.7041, 77.1025], 12, { animate: true });
        });
    }
  }, [currentItinerary?.destination]);

  // Update markers and request OSRM live routing path
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !currentItinerary?.itinerary) return;

    // Clear old elements
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];
    if (routeLineRef.current) { routeLineRef.current.remove(); routeLineRef.current = null; }
    setRouteStats(null);

    const dayData = currentItinerary.itinerary.find(d => d.dayNumber === activeDay);
    if (!dayData?.activities?.length) return;

    const coords = [];

    dayData.activities.forEach((act, idx) => {
      // If coordinates are missing, compute dummy coordinates around destination center
      let { lat, lng } = act.coordinates || {};
      if (typeof lat !== 'number' || lat === 0 || isNaN(lat)) {
        const center = getDestCoords(currentItinerary?.destination);
        const offsetLat = ((act.place.length % 7) - 3) * 0.006;
        const offsetLng = ((act.place.length % 5) - 2) * 0.006;
        lat = center.lat + offsetLat;
        lng = center.lng + offsetLng;
        act.coordinates = { lat, lng }; // Sync back
      }

      coords.push([lat, lng]);

      const isSelected = selectedActivity?.place === act.place;
      const color = CATEGORY_COLORS[act.category] || CATEGORY_COLORS.Default;
      const size = isSelected ? 38 : 28;

      const iconHtml = `
        <div style="
          width:${size}px;height:${size}px;border-radius:50%;
          background:${color};border:2px solid white;
          display:flex;align-items:center;justify-content:center;
          box-shadow:0 4px 12px rgba(0,0,0,0.15)${isSelected ? `,0 0 0 5px ${color}33` : ''};
          transition:all .25s ease;font-weight:900;color:white;font-size:${isSelected ? 13 : 10}px;
          font-family:system-ui,sans-serif;
        ">${idx + 1}</div>`;

      const icon = L.divIcon({
        html: iconHtml,
        className: '',
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
      });

      const marker = L.marker([lat, lng], { icon })
        .addTo(map)
        .bindPopup(`
          <div style="padding:6px 2px;max-width:210px;font-family:system-ui,sans-serif;">
            <div style="font-weight:700;font-size:12px;color:#0f172a;margin-bottom:2px;">${act.place}</div>
            <div style="font-size:9px;color:#64748b;margin-bottom:4px;">${act.time || ''} &bull; ${act.category}</div>
            <div style="font-size:10px;color:#475569;line-height:1.4;">${(act.description || '').substring(0, 80)}...</div>
          </div>
        `, { maxWidth: 230 });

      marker.on('click', () => setSelectedActivity(act));
      markersRef.current.push(marker);
    });

    const validCoords = coords.filter(c => c && typeof c[0] === 'number' && typeof c[1] === 'number' && !isNaN(c[0]) && !isNaN(c[1]));

    // OSRM Driving Route Engine Request
    if (validCoords.length > 1) {
      setRoutingLoading(true);
      const osrmQuery = validCoords.map(c => `${c[1]},${c[0]}`).join(';');
      const url = `https://router.project-osrm.org/route/v1/driving/${osrmQuery}?overview=full&geometries=geojson`;

      fetch(url)
        .then(res => res.json())
        .then(data => {
          if (data.routes && data.routes[0]) {
            const route = data.routes[0];
            const routeCoords = route.geometry.coordinates.map(c => [c[1], c[0]]);

            // Render high-fidelity premium routing line
            routeLineRef.current = L.polyline(routeCoords, {
              color: '#6366f1',
              weight: 3.5,
              opacity: 0.85,
              lineCap: 'round',
              lineJoin: 'round',
            }).addTo(map);

            // Compute driving distance and duration
            setRouteStats({
              distance: `${(route.distance / 1000).toFixed(1)} km`,
              duration: `${Math.round(route.duration / 60)} mins`
            });
          } else {
            throw new Error("No OSRM route path found");
          }
        })
        .catch(err => {
          console.warn("OSM OSRM Routing failed, falling back to straight polyline:", err);
          // Fallback to straight dotted line if OSRM endpoint fails
          routeLineRef.current = L.polyline(validCoords, {
            color: '#6366f1',
            weight: 2.5,
            opacity: 0.6,
            dashArray: '6 8',
            lineJoin: 'round',
          }).addTo(map);
        })
        .finally(() => {
          setRoutingLoading(false);
        });
    }

    // Fit bounds of activities
    if (validCoords.length > 0) {
      map.fitBounds(L.latLngBounds(validCoords), { padding: [40, 40], maxZoom: 14 });
    }
  }, [currentItinerary, activeDay, selectedActivity]);

  // Center/Pan selection
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !selectedActivity?.coordinates) return;
    const { lat, lng } = selectedActivity.coordinates;
    if (typeof lat === 'number') {
      map.setView([lat, lng], Math.max(map.getZoom(), 14), { animate: true, duration: 0.6 });
    }
  }, [selectedActivity]);

  const dest = currentItinerary?.destination;
  const mapsUrl = dest
    ? `https://www.google.com/maps/search/${encodeURIComponent(dest)}`
    : 'https://maps.google.com';

  return (
    <div className="relative w-full h-full rounded-[24px] overflow-hidden border border-white/20 dark:border-slate-800/40 shadow-sm group">
      {/* Clean Floating Google Maps link at top right */}
      <div className="absolute top-3 right-3 z-[1000] flex items-center gap-2">
        {/* Driving Stats Badge */}
        {routeStats && (
          <div className="flex items-center gap-2 px-3 py-2 bg-emerald-500/90 text-white rounded-xl text-[10px] font-black uppercase tracking-wider shadow-sm backdrop-blur-md">
            <Navigation2 className="h-3 w-3 rotate-90" />
            <span>{routeStats.distance} • {routeStats.duration} driving</span>
          </div>
        )}

        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 px-3 py-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-white/45 dark:border-slate-800/60 text-slate-855 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-900 rounded-xl text-[10px] font-black uppercase tracking-wider shadow-sm transition-all"
        >
          <ExternalLink className="h-3.5 w-3.5 text-indigo-500" />
          <span>Google Maps</span>
        </a>
      </div>

      <div ref={mapContainerRef} className="w-full h-full" style={{ minHeight: '380px' }} />

      {/* Dynamic Destination Pin Badge at bottom right */}
      {dest && (
        <div className="absolute bottom-4 left-4 z-[1000] bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/45 dark:border-slate-800/40 shadow-sm flex items-center gap-1.5 pointer-events-none">
          <MapPin className="h-3.5 w-3.5 text-indigo-500" />
          <span className="text-[10px] font-black text-slate-800 dark:text-slate-205 uppercase tracking-wider">{dest}</span>
          {routingLoading && <span className="h-2 w-2 bg-indigo-500 rounded-full animate-ping" />}
        </div>
      )}
    </div>
  );
}
