import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Compass, Star } from 'lucide-react';

const TRENDING_TRIPS = [
  {
    title: "Kyoto Golden Temple Journey",
    destination: "Kyoto, Japan",
    duration: "5 Days",
    rating: "4.95",
    image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=600&q=80",
    style: "Cultural Exploration",
    prompt: "Plan a 5-day Kyoto cultural itinerary visiting temples, tea ceremonies, and local dining."
  },
  {
    title: "Amalfi Coast Scenic Road Trip",
    destination: "Amalfi Coast, Italy",
    duration: "7 Days",
    rating: "4.92",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80",
    style: "Luxury Coastline",
    prompt: "Plan a 7-day scenic road trip across the Amalfi Coast with classic convertible rental and premium hotel stops."
  },
  {
    title: "Munnar Tea Valley Escape",
    destination: "Kerala, India",
    duration: "4 Days",
    rating: "4.88",
    image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=600&q=80",
    style: "Lush Greenery",
    prompt: "Plan a 4-day trip to Munnar and Alleppey backwaters in Kerala with spice garden strolls and houseboat cruises."
  },
  {
    title: "Goan Sandy Shore Wanderlust",
    destination: "Goa, India",
    duration: "3 Days",
    rating: "4.79",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&q=80",
    style: "Beachside Vibe",
    prompt: "Plan a 3-day beachside adventure to Goa with water sports, local Goan seafood shacks, and fort walks."
  },
  {
    title: "Paris Fine Art & Architecture",
    destination: "Paris, France",
    duration: "6 Days",
    rating: "4.97",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80",
    style: "Art & Gastronomy",
    prompt: "Plan a 6-day museum and fine art trip to Paris including Louvre tickets, architectural walks, and bistro dining."
  },
  {
    title: "Swiss Alpine Glacier Ride",
    destination: "Zermatt, Switzerland",
    duration: "6 Days",
    rating: "4.94",
    image: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=600&q=80",
    style: "Scenic Mountain",
    prompt: "Plan a 6-day scenic Zermatt and Swiss Alps itinerary including cogwheel trains and glacier views."
  }
];

export default function TrendingItineraries({ onSelectPrompt }) {
  const scrollContainerRef = useRef(null);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth * 0.75 
        : scrollLeft + clientWidth * 0.75;
      
      scrollContainerRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section id="trending-section" className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Controls and Title */}
        <div className="flex items-end justify-between mb-12">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-purple-100 dark:border-slate-800 bg-purple-50/50 dark:bg-slate-900/50 text-[10px] uppercase font-bold tracking-widest text-purple-600 dark:text-purple-400">
              <span>Trending Now</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
              Trending Itineraries
            </h2>
            <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl">
              Highly reviewed, multi-stop routes popular among international jetsetters this month.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => scroll('left')}
              className="h-12 w-12 rounded-full bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center shadow-sm active:scale-95 transition-all cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5 text-slate-700 dark:text-slate-300" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="h-12 w-12 rounded-full bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center shadow-sm active:scale-95 transition-all cursor-pointer"
            >
              <ChevronRight className="h-5 w-5 text-slate-700 dark:text-slate-300" />
            </button>
          </div>
        </div>

        {/* Netflix style carousel container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory py-4 px-2"
        >
          {TRENDING_TRIPS.map((trip, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => onSelectPrompt(trip.prompt)}
              className="snap-start shrink-0 w-[300px] sm:w-[350px] bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              {/* Image box */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={trip.image}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80';
                  }}
                  alt={trip.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 glass px-3 py-1 rounded-full text-[9px] font-bold text-slate-900 dark:text-white tracking-widest uppercase">
                  {trip.style}
                </div>
                <div className="absolute bottom-4 right-4 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-xl text-xs font-bold text-white flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {trip.rating}
                </div>
              </div>

              {/* Text content */}
              <div className="p-6 space-y-4">
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 dark:text-slate-500 flex items-center gap-1">
                    <Compass className="h-3.5 w-3.5 text-indigo-500" /> {trip.destination}
                  </span>
                  <h3 className="font-extrabold text-slate-900 dark:text-white tracking-tight mt-1.5 group-hover:text-indigo-650 line-clamp-1">
                    {trip.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/80 pt-4 text-xs">
                  <span className="font-bold text-slate-400 dark:text-slate-500">Duration</span>
                  <span className="font-extrabold text-slate-800 dark:text-slate-200">{trip.duration}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
