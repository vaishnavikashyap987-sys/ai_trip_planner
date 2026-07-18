import React, { useState } from 'react';
import { Star, MapPin, Calendar, Users } from 'lucide-react';

export default function HotelRecommendations({ hotels, destination, travelDate, guestCount }) {
  if (!hotels || !hotels.length) return null;

  const [checkinDate, setCheckinDate] = useState(() => {
    if (travelDate) return travelDate;
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 15);
    return tomorrow.toISOString().split('T')[0];
  });
  const [guests, setGuests] = useState(guestCount || 2);

  const handleBookHotel = (hotelName) => {
    const checkin = checkinDate;
    const checkoutDate = new Date(checkin);
    checkoutDate.setDate(checkoutDate.getDate() + 5); // Default 5 nights
    const checkout = checkoutDate.toISOString().split('T')[0];

    const query = encodeURIComponent(`${hotelName} ${destination || ''}`);
    const bookingUrl = `https://www.booking.com/searchresults.html?ss=${query}&checkin=${checkin}&checkout=${checkout}&group_adults=${guests}`;
    window.open(bookingUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="glass-premium p-6 rounded-[24px] space-y-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white tracking-tight">Hotel Recommendations</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500">Handpicked stays based on your destination and budget</p>
        </div>

        {/* Dynamic Hotel Check-in Date & Guest Selector */}
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <Calendar className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-indigo-500 pointer-events-none" />
            <input
              type="date"
              value={checkinDate}
              onChange={(e) => setCheckinDate(e.target.value)}
              className="pl-8 pr-2.5 py-1.5 bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl text-[11px] font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1.5 focus:ring-indigo-500"
            />
          </div>
          <div className="relative">
            <Users className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-indigo-500 pointer-events-none" />
            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="pl-8 pr-6 py-1.5 bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl text-[11px] font-semibold text-slate-800 dark:text-slate-205 focus:outline-none focus:ring-1.5 focus:ring-indigo-500 appearance-none cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {hotels.map((hotel, index) => (
          <div key={index} className="group flex flex-col bg-white/40 dark:bg-slate-900/50 rounded-[20px] overflow-hidden border border-white/40 dark:border-slate-850 shadow-sm hover-lift">
            {/* Image Banner */}
            <div className="h-32 w-full overflow-hidden relative">
              <img
                src={hotel.image}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80';
                }}
                alt={hotel.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-2.5 right-2.5 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-2 py-0.5 rounded-lg text-[10px] font-black text-slate-800 dark:text-white flex items-center gap-1 shadow-sm">
                <Star className="h-3 w-3 text-amber-500 fill-amber-400" />
                {hotel.rating}
              </div>
            </div>

            {/* Hotel Meta */}
            <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2">
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {hotel.name}
                </h4>
                <div className="flex items-center gap-1 text-[10px] text-slate-450 mt-1">
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span className="truncate">{hotel.distance}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100/55 dark:border-slate-800/40">
                <div>
                  <span className="text-[9px] text-slate-400 block uppercase leading-none">Per Night</span>
                  <span className="text-xs sm:text-sm font-black text-slate-800 dark:text-slate-200">{hotel.price}</span>
                </div>
                
                <button
                  type="button"
                  onClick={() => handleBookHotel(hotel.name)}
                  className="px-2.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[10px] font-bold shadow-sm transition-all cursor-pointer"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
