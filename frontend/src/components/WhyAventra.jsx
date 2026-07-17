import React from 'react';
import { motion } from 'framer-motion';
import { Compass, ShieldCheck, Map, ArrowRight } from 'lucide-react';

const FEATURES = [
  {
    icon: Compass,
    title: "Personalized Planning",
    desc: "Aventra's model analyzes your unique vibe, travel speed, and interests to assemble a completely tailor-made itinerary, avoiding standard tourist traps.",
    accentColor: "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border-blue-100/20"
  },
  {
    icon: ShieldCheck,
    title: "Budget Optimization",
    desc: " फिट बैठता है exactly in your limits. Dynamic cost calculation ensures activities, transit, and sightseeing choices match your wallet without compromising quality.",
    accentColor: "bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 border-purple-100/20"
  },
  {
    icon: Map,
    title: "Interactive Itineraries",
    desc: "Manage tasks easily with our real-time checkbox tracking, dynamic map routes, and draggable activity schedules that export beautifully into offline PDFs.",
    accentColor: "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-emerald-100/20"
  }
];

export default function WhyAventra() {
  return (
    <section id="why-aventra" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-pink-105 dark:border-slate-800 bg-pink-50/50 dark:bg-slate-900/50 text-[10px] uppercase font-bold tracking-widest text-pink-650 dark:text-pink-400">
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
                className="glass p-8 rounded-[32px] border border-slate-200/50 dark:border-slate-800/60 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-6">
                  {/* Icon Box */}
                  <div className={`h-12 w-12 rounded-2xl flex items-center justify-center border shadow-sm ${feature.accentColor}`}>
                    <Icon className="h-6 w-6" />
                  </div>

                  {/* Title & Desc */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                      {feature.desc}
                    </p>
                  </div>
                </div>

                {/* Footer Micro-interaction */}
                <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 mt-8 group cursor-pointer hover:underline">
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
