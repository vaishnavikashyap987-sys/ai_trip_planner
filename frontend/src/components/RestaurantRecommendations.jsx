import React, { useState } from 'react';
import { useTrip } from '../context/TripContext';
import { Utensils, Star, DollarSign, Calendar, MapPin, CheckCircle, Check, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const RESTAURANT_DATA = {
  goa: [
    { name: "Mum's Kitchen", cuisine: "Local Special", rating: "4.8", price: "₹₹", famous: "Goan Fish Curry & Cashew Sansrival", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80", tag: "Local Specialties" },
    { name: "Gunpowder", cuisine: "Coastal South Indian", rating: "4.7", price: "₹₹", famous: "Malabar Parotta & Beef Fry", image: "https://images.unsplash.com/photo-1613292443284-8d10ef9383fe?auto=format&fit=crop&w=600&q=80", tag: "Local Specialties" },
    { name: "Thalassa", cuisine: "Greek & Mediterranean", rating: "4.6", price: "₹₹₹", famous: "Souvlaki & Sunset Views", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80", tag: "Fine Dining" },
    { name: "Curlies Beach Shack", cuisine: "Seafood & Beach eats", rating: "4.2", price: "₹", famous: "Goan Vindaloo & Cocktails", image: "https://images.unsplash.com/photo-1512132411229-c30391241dd8?auto=format&fit=crop&w=600&q=80", tag: "Budget Eats" }
  ],
  paris: [
    { name: "Le Jules Verne", cuisine: "Classic French Gastronomy", rating: "4.9", price: "€€€€", famous: "Pressed Duck & Wine Pairing", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80", tag: "Fine Dining" },
    { name: "Angelina Paris", cuisine: "Parisian Tea Room", rating: "4.7", price: "€€", famous: "L'Africain Hot Chocolate & Mont-Blanc", image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80", tag: "Local Specialties" },
    { name: "Bouillon Chartier", cuisine: "Traditional French Bistro", rating: "4.4", price: "€", famous: "Escargots & Confit de Canard", image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80", tag: "Budget Eats" },
    { name: "L'As du Fallafel", cuisine: "Middle Eastern", rating: "4.8", price: "€", famous: "Special Falafel pita wraps", image: "https://images.unsplash.com/photo-1547058881-aa0edd92aab3?auto=format&fit=crop&w=600&q=80", tag: "Budget Eats" }
  ],
  tokyo: [
    { name: "Ichiran Ramen", cuisine: "Tonkotsu Ramen", rating: "4.8", price: "¥", famous: "Classic Pork-bone Ramen broth", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80", tag: "Budget Eats" },
    { name: "New York Grill", cuisine: "Fine Dining & Steaks", rating: "4.9", price: "¥¥¥¥", famous: "A5 Kobe Beef Sirloin", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80", tag: "Fine Dining" },
    { name: "Sushizanmai", cuisine: "Traditional Sushi", rating: "4.6", price: "¥¥", famous: "Bluefin Tuna Assortments", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80", tag: "Local Specialties" },
    { name: "Harajuku Gyoza Lou", cuisine: "Dumplings Bistro", rating: "4.5", price: "¥", famous: "Pan-fried Gyoza Dumplings", image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80", tag: "Budget Eats" }
  ],
  swiss: [
    { name: "Chez Vrony", cuisine: "Swiss Alpine Grill", rating: "4.9", price: "CHF€€", famous: "Mountain Cheese Fondue & Swiss Burgers", image: "https://images.unsplash.com/photo-1574085733277-851d9d856a3a?auto=format&fit=crop&w=600&q=80", tag: "Local Specialties" },
    { name: "Zeughauskeller", cuisine: "Traditional Zurich Tavern", rating: "4.6", price: "CHF€", famous: "Geschnetzeltes Veal Strips", image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=600&q=80", tag: "Local Specialties" },
    { name: "Le Caveau Geneva", cuisine: "Fondue & Raclette House", rating: "4.7", price: "CHF€€", famous: "Truffle Raclette grill sets", image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80", tag: "Fine Dining" }
  ],
  switzerland: [
    { name: "Chez Vrony", cuisine: "Swiss Alpine Grill", rating: "4.9", price: "CHF€€", famous: "Mountain Cheese Fondue & Swiss Burgers", image: "https://images.unsplash.com/photo-1574085733277-851d9d856a3a?auto=format&fit=crop&w=600&q=80", tag: "Local Specialties" },
    { name: "Zeughauskeller", cuisine: "Traditional Zurich Tavern", rating: "4.6", price: "CHF€", famous: "Geschnetzeltes Veal Strips", image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=600&q=80", tag: "Local Specialties" },
    { name: "Le Caveau Geneva", cuisine: "Fondue & Raclette House", rating: "4.7", price: "CHF€€", famous: "Truffle Raclette grill sets", image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80", tag: "Fine Dining" }
  ]
};

const DEFAULT_RESTAURANTS = [
  { name: "The Grand Dining Room", cuisine: "Global Fusion", rating: "4.7", price: "₹₹", famous: "Signature Oven Roast Lamb chops", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80", tag: "Fine Dining" },
  { name: "Local Spices Tavern", cuisine: "Local Comfort Food", rating: "4.4", price: "₹", famous: "Crispy Grilled Wraps & Street Platter", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80", tag: "Local Specialties" },
  { name: "Riverview Pizzeria", cuisine: "Woodfired Italian Cafe", rating: "4.5", price: "₹₹", famous: "Artisanal Thin Crust Pizzas", image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80", tag: "Budget Eats" }
];

export default function RestaurantRecommendations({ showToast }) {
  const { currentItinerary } = useTrip();
  const [filter, setFilter] = useState('All');
  const [bookingRest, setBookingRest] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingGuests, setBookingGuests] = useState(2);

  if (!currentItinerary) return null;

  const destName = currentItinerary.destination.toLowerCase();
  let rawList = DEFAULT_RESTAURANTS;

  for (const [key, value] of Object.entries(RESTAURANT_DATA)) {
    if (destName.includes(key)) {
      rawList = value;
      break;
    }
  }

  // Tags filter list
  const tags = ['All', 'Local Specialties', 'Fine Dining', 'Budget Eats'];
  const filteredList = filter === 'All' ? rawList : rawList.filter(r => r.tag === filter);

  const handleBookTable = (rest) => {
    setBookingRest(rest);
    setBookingGuests(2);
  };

  const confirmBooking = () => {
    setBookingLoading(true);
    setTimeout(() => {
      setBookingLoading(false);
      
      const query = encodeURIComponent(`${bookingRest.name} ${currentItinerary.destination}`);
      const searchUrl = `https://www.tripadvisor.com/Search?q=${query}`;
      window.open(searchUrl, '_blank', 'noopener,noreferrer');
      
      if (showToast) {
        showToast(`Redirecting to TripAdvisor to book a table for ${bookingGuests} guests at ${bookingRest.name}!`, "success");
      }
      setBookingRest(null);
    }, 1200);
  };

  return (
    <div className="glass-premium p-6 rounded-[28px] space-y-5 shadow-sm border border-white/20 dark:border-slate-800/40">
      {/* Title */}
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 pb-3">
        <div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Utensils className="h-5 w-5 text-indigo-500 shrink-0" />
            Gastronomy & Dining Guide
          </h3>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-wider mt-0.5">Top culinary picks in {currentItinerary.destination}</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-1.5 pt-0.5">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setFilter(tag)}
            className={`px-3 py-1.2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${filter === tag ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-650/10' : 'bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-850 text-slate-450 dark:text-slate-400'}`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Restaurant List Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredList.map((rest, index) => (
          <div key={index} className="flex flex-col bg-white/35 dark:bg-slate-950/20 border border-slate-150/40 dark:border-slate-850 rounded-[20px] overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            {/* Image */}
            <div className="h-[120px] w-full relative">
              <img 
                src={rest.image} 
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80';
                }}
                alt={rest.name} 
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-2.5 left-2.5 bg-slate-950/70 text-white px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-wider backdrop-blur-sm">
                {rest.cuisine}
              </span>
            </div>

            {/* Content */}
            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between items-start gap-2">
                  <h4 className="text-xs font-black text-slate-900 dark:text-white leading-normal truncate flex-1">{rest.name}</h4>
                  <div className="flex items-center gap-1 shrink-0 bg-amber-500/10 text-amber-600 dark:text-amber-400 px-1.5 py-0.2 rounded-md text-[9px] font-bold">
                    <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                    <span>{rest.rating}</span>
                  </div>
                </div>
                <p className="text-[10px] text-slate-450 dark:text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1.5">
                  Price: <span className="text-slate-700 dark:text-slate-350">{rest.price}</span> &bull; Rating: {rest.cuisine}
                </p>
                <p className="text-[10.5px] text-slate-655 dark:text-slate-350 leading-relaxed font-semibold">
                  <span className="text-indigo-500 font-black">Specialty:</span> {rest.famous}
                </p>
              </div>

              {/* Book button */}
              <button
                onClick={() => handleBookTable(rest)}
                className="w-full py-1.8 bg-indigo-50/50 hover:bg-indigo-50 dark:bg-slate-900/40 dark:hover:bg-slate-900 border border-indigo-100/40 dark:border-slate-800 text-indigo-650 dark:text-indigo-400 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all active:scale-97 cursor-pointer"
              >
                Book Table
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Dialog Modal overlay */}
      <AnimatePresence>
        {bookingRest && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setBookingRest(null)}
              className="absolute inset-0 bg-slate-950/40 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-sm bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-white/60 dark:border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4.5 z-10 text-center"
            >
              <div className="mx-auto h-9 w-9 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-indigo-500" />
              </div>

              <div className="space-y-1">
                <h4 className="text-sm font-black text-slate-900 dark:text-white tracking-tight">Confirm Reservation</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">Book table at {bookingRest.name} for dinner tonight?</p>
              </div>

              <div className="bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 p-3.5 rounded-2xl text-[10px] text-slate-500 dark:text-slate-450 font-bold space-y-2.5 leading-normal text-left">
                <p className="flex justify-between"><span>Cuisine:</span> <span className="text-slate-800 dark:text-slate-200 font-extrabold">{bookingRest.cuisine}</span></p>
                <p className="flex justify-between"><span>Price Level:</span> <span className="text-slate-850 dark:text-slate-200 font-extrabold">{bookingRest.price}</span></p>
                <div className="flex justify-between items-center pt-1 border-t border-slate-150/40 dark:border-slate-850">
                  <span>Number of Guests:</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setBookingGuests(prev => Math.max(1, prev - 1))}
                      className="h-5.5 w-5.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-white flex items-center justify-center font-black text-xs cursor-pointer select-none"
                    >
                      -
                    </button>
                    <span className="text-slate-900 dark:text-white font-extrabold w-4 text-center">{bookingGuests}</span>
                    <button
                      type="button"
                      onClick={() => setBookingGuests(prev => Math.min(15, prev + 1))}
                      className="h-5.5 w-5.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-white flex items-center justify-center font-black text-xs cursor-pointer select-none"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setBookingRest(null)}
                  disabled={bookingLoading}
                  className="flex-1 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={confirmBooking}
                  disabled={bookingLoading}
                  className="flex-1 py-2 rounded-xl bg-indigo-650 hover:bg-indigo-700 disabled:bg-slate-200 text-white text-[10px] font-black uppercase tracking-wider shadow-md shadow-indigo-650/10 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {bookingLoading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <>
                      <Check className="h-3.5 w-3.5" /> Book Now
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
