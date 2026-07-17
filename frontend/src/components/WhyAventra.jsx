import React from 'react';
import { motion } from 'framer-motion';
import { Compass, ShieldCheck, Map, ArrowRight } from 'lucide-react';

const FEATURES = [
  {
    icon: Compass,
    title: "Personalized Planning",
    desc: "Tailored to your travel pace and interests. Our model builds custom routes and curated stops based on your selected style, completely skipping generic tourist traps.",
    accentColor: "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border-blue-100/20"
  },
  {
    icon: ShieldCheck,
    title: "Budget Optimization",
    desc: "Stay within your exact financial boundaries. Real-time cost estimation dynamically aligns sightseeing, dining, and transit choices with your defined budget limits.",
    accentColor: "bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 border-purple-100/20"
  },
  {
    icon: Map,
    title: "Interactive Itineraries",
    desc: "Take full control of your trip. Modify daily plans dynamically, track items with live checkmarks, view paths on the map, and export clean PDFs for offline use.",
    accentColor: "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-emerald-100/20"
  }
];

export default function WhyAventra() {
  return (
    <section id="why-aventra" className="py-24 relative overflow-hidden bg-slate-50/20 dark:bg-slate-950/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-pink-100 dark:border-slate-800/80 bg-pink-50/50 dark:bg-slate-900/50 text-[10px] uppercase font-bold tracking-widest text-pink-650 dark:text-pink-400">
            <span>Why Aventra</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
            Why Travelers Love Aventra
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
            We combined high-performance artificial intelligence with professional travel architecture to build the ultimate planner.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white/60 dark:bg-slate-900/50 backdrop-blur-xl border border-slate-205/50 dark:border-slate-800/40 rounded-[32px] p-8 shadow-md hover:shadow-2xl hover:bg-white dark:hover:bg-slate-900 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-6">
                  {/* Icon Box */}
                  <div className={`h-12 w-12 rounded-2xl flex items-center justify-center border shadow-sm ${feature.accentColor}`}>
                    <Icon className="h-6 w-6" />
                  </div>

                  {/* Title & Desc */}
                  <div className="space-y-3">
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-550 dark:text-slate-400 leading-relaxed font-semibold">
                      {feature.desc}
                    </p>
                  </div>
                </div>

                {/* Footer Micro-interaction */}
                <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-650 dark:text-indigo-400 mt-8 group cursor-pointer hover:underline">
                  <span>Learn how it works</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
