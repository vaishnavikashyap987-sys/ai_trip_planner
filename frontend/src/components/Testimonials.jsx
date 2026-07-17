import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const REVIEWS = [
  {
    name: "Sarah Jenkins",
    role: "Solo Backpacker",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80",
    rating: 5,
    text: "Aventra completely changed how my friends and I travel. We planned a 6-day trip to Zermatt in literally 5 seconds. The daily itinerary split was spot on and saved us hours of debate."
  },
  {
    name: "Rohan Malhotra",
    role: "Family Organizer",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80",
    rating: 5,
    text: "I was skeptical about AI travel planning but this is different. The budget optimization tips to rent a scooter in Goa and take the metro in Delhi saved us a lot of money without losing quality."
  },
  {
    name: "Elena Rostova",
    role: "Luxury Explorer",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&h=120&q=80",
    rating: 5,
    text: "The interactive Leaflet map integration is beautiful. I downloaded the PDF and had offline access to all our dining stops, coordinates, and checklists in Paris. Outstanding design!"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials-section" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-violet-100 dark:border-slate-800 bg-violet-50/50 dark:bg-slate-900/50 text-[10px] uppercase font-bold tracking-widest text-violet-650 dark:text-violet-400">
            <span>Verified Reviews</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
            Traveler Testimonials
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl">
            See how wanderlust seekers, families, and solo backpackers leverage Aventra for frictionless itineraries.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((rev, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass p-8 rounded-[32px] border border-slate-200/50 dark:border-slate-800/60 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative"
            >
              {/* Quote Mark Decoration */}
              <div className="absolute top-6 right-6 text-slate-200/30 dark:text-slate-800/30">
                <Quote className="h-10 w-10 rotate-180" />
              </div>

              <div className="space-y-6">
                {/* Stars */}
                <div className="flex gap-0.5">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-sm text-slate-650 dark:text-slate-350 leading-relaxed font-semibold">
                  "{rev.text}"
                </p>
              </div>

              {/* Profile Card footer */}
              <div className="flex items-center gap-3.5 border-t border-slate-100 dark:border-slate-800/80 pt-6 mt-8">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="h-11 w-11 rounded-full object-cover border border-indigo-100/30 shadow-inner"
                />
                <div>
                  <h4 className="font-extrabold text-slate-900 dark:text-white text-sm tracking-tight">{rev.name}</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">{rev.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
