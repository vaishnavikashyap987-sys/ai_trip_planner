import React from 'react';
import { motion } from 'framer-motion';
import { Clock, DollarSign, Tag, ArrowUpRight } from 'lucide-react';

const DESTINATIONS = [
  {
    name: "Bali",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    duration: "5 Days",
    budget: "₹45,000",
    category: "Tropical Luxury",
    prompt: "Plan a 5-day luxury escape to Bali with beautiful beaches, private villa resort stays, sightseeing, and cultural highlights."
  },
  {
    name: "Switzerland",
    image: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=80",
    duration: "6 Days",
    budget: "₹95,000",
    category: "Alpine Adventure",
    prompt: "Plan a 6-day luxury tour of the Swiss Alps, including stay in Interlaken, cable car rides, and dining in revolving restaurants."
  },
  {
    name: "Santorini",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
    duration: "4 Days",
    budget: "₹65,000",
    category: "Romantic Getaway",
    prompt: "Plan a 4-day romantic trip to Santorini, Greece featuring white-washed cliffside villa stays, sunset cruises, and wine tours."
  },
  {
    name: "Goa",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80",
    duration: "3 Days",
    budget: "₹12,000",
    category: "Beach Vibe",
    prompt: "Plan a 3-night budget-friendly trip to Goa with beaches, nightlife, water sports, and local food."
  },
  {
    name: "Kerala",
    image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80",
    duration: "4 Days",
    budget: "₹15,000",
    category: "Backwater Serenity",
    prompt: "Plan a 4-day backwaters trip to Kerala including houseboat stays, tea gardens in Munnar, and local spice tours."
  },
  {
    name: "Dubai",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    duration: "4 Days",
    budget: "₹55,000",
    category: "Sleek Modernity",
    prompt: "Plan a 4-day luxury city tour of Dubai including visiting Burj Khalifa, a desert safari, premium shopping, and high-end dining."
  },
  {
    name: "Japan",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
    duration: "5 Days",
    budget: "₹50,000",
    category: "Traditional Heritage",
    prompt: "Plan a 5-day cultural heritage tour of Kyoto, visiting Kinkaku-ji, Fushimi Inari Shrine, bamboo forests, and traditional tea ceremonies."
  },
  {
    name: "Paris",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
    duration: "5 Days",
    budget: "₹75,000",
    category: "Art & Elegance",
    prompt: "Plan a 5-day luxury culture trip to Paris, visiting the Eiffel Tower, Louvre Museum, Notre-Dame, and dining in Michelin-star restaurants."
  }
];

export default function PopularDestinations({ onSelectPrompt }) {
  return (
    <section id="destinations-section" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-150 dark:border-slate-800 bg-indigo-50/50 dark:bg-slate-900/50 text-[10px] uppercase font-bold tracking-widest text-indigo-600 dark:text-indigo-400">
            <span>Curated Collections</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
            Popular Destinations
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl">
            A handpicked selection of global getaways optimized for flawless routes, local stays, and verified experiences.
          </p>
        </div>

        {/* Destination Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {DESTINATIONS.map((dest, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              whileHover={{ y: -8 }}
              onClick={() => onSelectPrompt(dest.prompt)}
              className="group relative h-[420px] rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl border border-slate-200/10 dark:border-slate-800/20 transition-all duration-300"
            >
              {/* Image backdrop */}
              <div className="absolute inset-0 w-full h-full overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Luxury Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />

              {/* Top Glass Badge */}
              <div className="absolute top-5 left-5 glass px-3 py-1.5 rounded-xl text-[9px] font-bold text-white tracking-widest uppercase">
                {dest.category}
              </div>

              {/* Floating Action Circle */}
              <div className="absolute top-5 right-5 h-9 w-9 rounded-full bg-white/10 dark:bg-black/20 border border-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowUpRight className="h-4 w-4" />
              </div>

              {/* Info Overlay Panel */}
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-3 z-10">
                <h3 className="text-2xl font-extrabold tracking-tight">{dest.name}</h3>
                
                <div className="flex items-center gap-4 text-xs text-slate-200 font-medium">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-indigo-400" /> {dest.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <DollarSign className="h-3.5 w-3.5 text-emerald-400" /> {dest.budget}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
