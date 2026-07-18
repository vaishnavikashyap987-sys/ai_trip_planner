import React from 'react';
import { motion } from 'framer-motion';

const CATEGORIES = [
  {
    name: "Luxury",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80",
    size: "col-span-1 md:col-span-2",
    prompt: "Plan a luxury 5-day escape with high-end resorts, private transfers, and fine dining."
  },
  {
    name: "Adventure",
    image: "https://images.unsplash.com/photo-1533240332313-0db49b459ad6?auto=format&fit=crop&w=600&q=80",
    size: "col-span-1",
    prompt: "Plan a thrilling 6-day adventure trip with trekking, rafting, and outdoor camping."
  },
  {
    name: "Beach",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    size: "col-span-1",
    prompt: "Plan a relaxing 5-day beach holiday with shore walks, coastal seafood, and sunsets."
  },
  {
    name: "Road Trips",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80",
    size: "col-span-1 md:col-span-2",
    prompt: "Plan a scenic 7-day road trip route with unique highway stops and vista points."
  },
  {
    name: "Family",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=600&q=80",
    size: "col-span-1",
    prompt: "Plan a family-friendly 5-day trip with kid-friendly activities, zoos, and museums."
  },
  {
    name: "Solo",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=600&q=80",
    size: "col-span-1",
    prompt: "Plan a solo 4-day backpacking itinerary focused on history, local cafes, and safety."
  },
  {
    name: "Food",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
    size: "col-span-1 md:col-span-2",
    prompt: "Plan a 5-day culinary exploration focusing on local street food markets and food tours."
  },
  {
    name: "Honeymoon",
    image: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=600&q=80",
    size: "col-span-1",
    prompt: "Plan a romantic 6-day honeymoon itinerary with private dinners and scenic sights."
  }
];

export default function TravelCategories({ onSelectPrompt }) {
  return (
    <section id="categories-section" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-sky-100 dark:border-slate-800 bg-sky-50/50 dark:bg-slate-900/50 text-[10px] uppercase font-bold tracking-widest text-sky-600 dark:text-sky-400">
            <span>Explore Styles</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
            Travel Categories
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl">
            Choose your signature travel style to load specialized templates configured by experts.
          </p>
        </div>

        {/* Categories Grid (Asymmetrical Layout) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              onClick={() => onSelectPrompt(cat.prompt)}
              className={`${cat.size} group relative h-64 rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl border border-slate-200/10 dark:border-slate-800/20 transition-all duration-300`}
            >
              {/* Image background */}
              <div className="absolute inset-0 w-full h-full overflow-hidden">
                <img
                  src={cat.image}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80';
                  }}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Gradient tint */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />

              {/* Text label overlay */}
              <div className="absolute bottom-6 left-6 z-10">
                <h3 className="text-xl font-bold text-white tracking-tight">{cat.name}</h3>
                <span className="text-[10px] text-slate-350 font-bold uppercase tracking-wider block mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Select Style →
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
