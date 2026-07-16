import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Sparkles, Share2, Download, Check, ArrowRight } from 'lucide-react';

export default function HowItWorks() {
  return (
    <section id="how-it-works-section" className="relative py-16 bg-white/60 dark:bg-slate-900/50 backdrop-blur-md border border-slate-200/50 dark:border-slate-800/40 rounded-[32px] my-12 overflow-hidden px-6 sm:px-8 shadow-xl select-none">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-indigo-500/5 to-pink-500/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-14 relative z-10">
        
        {/* Header Block */}
        <div className="text-center space-y-3.5 max-w-3xl mx-auto">
          <div className="inline-block px-3 py-1 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-full text-[10px] font-bold uppercase tracking-wider">
            Simple Guide
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-tight font-sans">
            Three Steps to Perfect Plans
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-semibold">
            How AventraAI simplifies your travel organization from start to finish
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* STEP 1 */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -8 }}
            className="relative group bg-white/50 dark:bg-slate-900/60 border border-slate-200/45 dark:border-slate-800/65 rounded-[30px] p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            {/* Connector arrow */}
            <div className="hidden md:block absolute top-12 -right-4 translate-x-1/2 z-20 text-slate-300 dark:text-slate-700 pointer-events-none">
              <ArrowRight className="h-5 w-5 animate-pulse" />
            </div>

            <div className="space-y-6">
              {/* Header: Outline Number and Icon */}
              <div className="flex items-center justify-between">
                <span className="text-5xl font-black bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent opacity-80 font-sans tracking-tighter">
                  01
                </span>
                <div className="h-12 w-12 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-100/20 shadow-inner group-hover:scale-110 transition-transform duration-300">
                  <Globe className="h-5.5 w-5.5" />
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                  Share Your Dream Vibe
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  Type in your destination, dates, budget limit, and preferred activities in natural language.
                </p>
              </div>

              {/* Advanced Illustration Widget: Vibe Pills */}
              <div className="bg-slate-50/70 dark:bg-slate-950/40 rounded-2xl p-4 border border-slate-100 dark:border-slate-800/50 space-y-3 relative overflow-hidden shadow-inner select-none">
                <div className="flex flex-wrap gap-1.5">
                  {['🏖️ Beach', '💸 Under ₹20k', '📅 5 Days', '🏔️ Trekking'].map((vibe, idx) => (
                    <motion.span 
                      key={idx}
                      whileHover={{ scale: 1.05 }}
                      className="px-2.5 py-1 bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 rounded-xl text-[10px] font-bold text-slate-700 dark:text-slate-300 shadow-sm flex items-center gap-1"
                    >
                      {vibe}
                    </motion.span>
                  ))}
                </div>
                <div className="h-2 w-full bg-slate-200/50 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '75%' }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full" 
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* STEP 2 */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            whileHover={{ y: -8 }}
            className="relative group bg-white/50 dark:bg-slate-900/60 border border-slate-200/45 dark:border-slate-800/65 rounded-[30px] p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            {/* Connector arrow */}
            <div className="hidden md:block absolute top-12 -right-4 translate-x-1/2 z-20 text-slate-300 dark:text-slate-700 pointer-events-none">
              <ArrowRight className="h-5 w-5 animate-pulse" />
            </div>

            <div className="space-y-6">
              {/* Header: Outline Number and Icon */}
              <div className="flex items-center justify-between">
                <span className="text-5xl font-black bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent opacity-80 font-sans tracking-tighter">
                  02
                </span>
                <div className="h-12 w-12 rounded-2xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 flex items-center justify-center border border-purple-100/20 shadow-inner group-hover:scale-110 transition-transform duration-300">
                  <Sparkles className="h-5.5 w-5.5" />
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                  Gemini Core Maps It
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  AventraAI’s engine dynamically builds optimal routes, food recommendations, and map markers.
                </p>
              </div>

              {/* Advanced Illustration Widget: Connected Day Timeline */}
              <div className="bg-slate-50/70 dark:bg-slate-950/40 rounded-2xl p-4 border border-slate-100 dark:border-slate-800/50 relative overflow-hidden shadow-inner flex items-center justify-between px-3">
                <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 h-0.5 border-t border-dashed border-purple-300 dark:border-purple-800 pointer-events-none" />
                
                <div className="relative z-10 flex flex-col items-center">
                  <div className="h-8 w-8 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold text-[9px] shadow-sm">Day 1</div>
                  <span className="text-[8px] text-slate-400 dark:text-slate-500 mt-1 font-bold">Goa</span>
                </div>
                
                <div className="relative z-10 flex flex-col items-center">
                  <motion.div 
                    animate={{ scale: [1, 1.12, 1], rotate: [0, 180, 360] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                    className="h-8 w-8 rounded-xl bg-pink-500 text-white flex items-center justify-center font-bold text-[9px] shadow-sm shadow-pink-500/20"
                  >
                    AI
                  </motion.div>
                  <span className="text-[8px] text-pink-500 dark:text-pink-400 mt-1 font-extrabold animate-pulse">Running</span>
                </div>
                
                <div className="relative z-10 flex flex-col items-center">
                  <div className="h-8 w-8 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 flex items-center justify-center font-bold text-[9px]">Day 3</div>
                  <span className="text-[8px] text-slate-400 dark:text-slate-500 mt-1 font-bold">Finish</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* STEP 3 */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ y: -8 }}
            className="relative group bg-white/50 dark:bg-slate-900/60 border border-slate-200/45 dark:border-slate-800/65 rounded-[30px] p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="space-y-6">
              {/* Header: Outline Number and Icon */}
              <div className="flex items-center justify-between">
                <span className="text-5xl font-black bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent opacity-80 font-sans tracking-tighter">
                  03
                </span>
                <div className="h-12 w-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-100/20 shadow-inner group-hover:scale-110 transition-transform duration-300">
                  <Share2 className="h-5.5 w-5.5" />
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                  Tweak & Export Anywhere
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  Refine individual days, preview items live on the map, and download PDF outputs.
                </p>
              </div>

              {/* Advanced Illustration Widget: Mock PDF Document Download Panel */}
              <div className="bg-slate-50/70 dark:bg-slate-950/40 rounded-2xl p-3 border border-slate-100 dark:border-slate-800/50 space-y-2.5 shadow-inner">
                <div className="flex items-center justify-between border-b border-slate-200/40 dark:border-slate-800 pb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-8 bg-rose-500 rounded flex items-center justify-center text-white text-[8px] font-black tracking-tighter">PDF</div>
                    <div className="leading-tight">
                      <p className="text-[9px] font-bold text-slate-800 dark:text-white">my_trip.pdf</p>
                      <p className="text-[7px] text-slate-400">2.4 MB • Finished</p>
                    </div>
                  </div>
                  <div className="h-4.5 w-4.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                    <Check className="h-3 w-3" />
                  </div>
                </div>
                
                <div className="h-7 w-full bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold rounded-xl flex items-center justify-center gap-1 shadow-sm transition-all duration-300">
                  <Download className="h-3.5 w-3.5" /> Save Itinerary
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
