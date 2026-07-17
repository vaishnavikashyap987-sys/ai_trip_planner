import React, { useState } from 'react';
import { Plane, Calendar, Check, Users } from 'lucide-react';

export default function FlightInformation({ flights, destination, travelDate, guestCount }) {
  if (!flights || !flights.length) return null;

  const [flightDate, setFlightDate] = useState(() => {
    if (travelDate) return travelDate;
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 15);
    return tomorrow.toISOString().split('T')[0];
  });
  const [passengers, setPassengers] = useState(guestCount || 2);

  const handleBookFlight = () => {
    const query = encodeURIComponent(`Flights to ${destination || ''} on ${flightDate} for ${passengers} passengers`);
    window.open(`https://www.google.com/search?q=${query}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="glass-premium p-6 rounded-[24px] space-y-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white tracking-tight">Available Flights</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500">Real-time roundtrip flight estimates from New Delhi (DEL)</p>
        </div>

        {/* Dynamic Flight Date & Pax Selector */}
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <Calendar className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-indigo-500 pointer-events-none" />
            <input
              type="date"
              value={flightDate}
              onChange={(e) => setFlightDate(e.target.value)}
              className="pl-8 pr-2.5 py-1.5 bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl text-[11px] font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1.5 focus:ring-indigo-500"
            />
          </div>
          <div className="relative">
            <Users className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-indigo-500 pointer-events-none" />
            <select
              value={passengers}
              onChange={(e) => setPassengers(Number(e.target.value))}
              className="pl-8 pr-6 py-1.5 bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl text-[11px] font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1.5 focus:ring-indigo-500 appearance-none cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                <option key={n} value={n}>{n} {n === 1 ? 'Pax' : 'Pax'}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-3.5">
        {flights.map((flight, idx) => (
          <div key={idx} className="relative group bg-white/40 dark:bg-slate-900/50 rounded-2xl border border-white/40 dark:border-slate-850 p-4.5 flex flex-col md:flex-row items-center justify-between gap-5 hover-lift">
            
            {/* Airline Info */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="h-10 w-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-extrabold flex items-center justify-center border border-indigo-500/10 shrink-0 text-sm">
                {flight.logo}
              </div>
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white leading-none">{flight.airline}</h4>
                <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> Non-stop flight
                </p>
              </div>
            </div>

            {/* Flight Path / Timing */}
            <div className="flex items-center gap-5 sm:gap-8 justify-center w-full md:w-auto">
              <div className="text-center sm:text-right">
                <span className="block font-black text-xs sm:text-sm text-slate-800 dark:text-slate-200">{flight.departure}</span>
                <span className="text-[9px] font-bold text-slate-400 uppercase">DEL</span>
              </div>

              <div className="flex flex-col items-center min-w-[70px] sm:min-w-[100px] relative">
                <span className="text-[8px] text-slate-400 font-semibold mb-0.5">{flight.duration}</span>
                <div className="w-full flex items-center justify-between">
                  <div className="h-1.5 w-1.5 rounded-full bg-slate-300 dark:bg-slate-700 shrink-0" />
                  <div className="w-full h-0.5 border-t border-dashed border-slate-305 dark:border-slate-800" />
                  <Plane className="h-3 w-3 text-indigo-500 rotate-45 shrink-0" />
                  <div className="w-full h-0.5 border-t border-dashed border-slate-305 dark:border-slate-800" />
                  <div className="h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0" />
                </div>
              </div>

              <div className="text-center sm:text-left">
                <span className="block font-black text-xs sm:text-sm text-slate-800 dark:text-slate-200">{flight.arrival}</span>
                <span className="text-[9px] font-bold text-slate-400 uppercase truncate">
                  {destination ? destination.substring(0, 3).toUpperCase() : 'DST'}
                </span>
              </div>
            </div>

            {/* Status & Price Booking */}
            <div className="flex items-center justify-between sm:justify-end gap-5 w-full md:w-auto border-t md:border-t-0 border-slate-100 dark:border-slate-800/40 pt-3 md:pt-0">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] text-slate-500 font-bold">{flight.status}</span>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <span className="text-[8px] text-slate-400 block uppercase leading-none">Best price</span>
                  <span className="text-xs sm:text-sm font-black text-slate-850 dark:text-slate-200">{flight.price}</span>
                </div>
                <button
                  type="button"
                  onClick={handleBookFlight}
                  className="px-3.5 py-1.8 bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-slate-950 rounded-lg text-[10px] font-bold shadow-sm transition-all cursor-pointer"
                >
                  Book Seat
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
