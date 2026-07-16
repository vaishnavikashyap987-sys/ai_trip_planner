import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, User, ArrowUpDown, Landmark, Palmtree, Utensils } from 'lucide-react';

export default function ValuePropSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 15
      }
    }
  };

  return (
    <section className="relative py-16 bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900 border-y border-slate-200/50 dark:border-slate-800/50 rounded-[32px] my-12 overflow-hidden px-6 sm:px-8 shadow-inner select-none">
      {/* Background glow effects */}
      <div className="absolute top-0 right-10 w-80 h-80 bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-pink-500/5 dark:bg-pink-500/10 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-12 relative z-10">
        
        {/* Header Block with slant dashes */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-4">
            {/* Left slanted dashes */}
            <div className="flex gap-1 items-center shrink-0">
              <span className="w-1.2 h-3.5 bg-rose-400 rounded-full transform -rotate-[22deg] origin-bottom" />
              <span className="w-1.2 h-5 bg-rose-400 rounded-full transform -rotate-[22deg] origin-bottom" />
              <span className="w-1.2 h-3.5 bg-rose-400 rounded-full transform -rotate-[22deg] origin-bottom" />
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight font-sans">
              Group trips fall apart before they start
            </h2>

            {/* Right slanted dashes */}
            <div className="flex gap-1 items-center shrink-0">
              <span className="w-1.2 h-3.5 bg-rose-400 rounded-full transform rotate-[22deg] origin-bottom" />
              <span className="w-1.2 h-5 bg-rose-400 rounded-full transform rotate-[22deg] origin-bottom" />
              <span className="w-1.2 h-3.5 bg-rose-400 rounded-full transform rotate-[22deg] origin-bottom" />
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 font-medium">
            From endless discussions to confusing budgets, AventraAI helps you plan smarter in seconds.
          </p>
        </div>

        {/* 3 Premium SaaS Mockup Cards */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Card 1: The Endless Group Chat */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -8 }}
            className="glass p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/60 shadow-sm hover:shadow-xl hover:border-indigo-500/20 dark:hover:border-indigo-400/20 transition-all duration-300 flex flex-col justify-between h-[420px]"
          >
            <div className="space-y-4">
              {/* Header Icon */}
              <div className="h-10 w-10 rounded-full bg-rose-50 dark:bg-rose-950/40 flex items-center justify-center text-rose-500 border border-rose-100 dark:border-rose-900/30">
                <MessageCircle className="h-5 w-5" />
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
                  The Endless Group Chat
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  "Where should we eat?" "What about Tuesday?" — 200 messages later, nothing's decided.
                </p>
              </div>
            </div>

            {/* Visual Chat Thread Mockup */}
            <div className="bg-slate-50/50 dark:bg-slate-900/40 rounded-2xl p-4 border border-slate-100 dark:border-slate-800/40 space-y-3 relative overflow-hidden mt-6 shadow-inner">
              {/* Message 1 */}
              <div className="flex gap-2 items-start">
                {/* SVG Avatar A */}
                <svg className="w-7 h-7 rounded-full flex-shrink-0" viewBox="0 0 32 32">
                  <circle cx="16" cy="16" r="16" fill="#FCE7F3" />
                  <path d="M16 10C12 10 10 12 10 16C10 17 11 18 11 19" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="16" cy="17" r="4.5" fill="#F472B6" />
                  <path d="M6 28C6 24 10 22 16 22S26 24 26 28" fill="#EC4899" />
                </svg>
                <div className="bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 rounded-2xl rounded-tl-none px-3.5 py-2 text-[11px] text-slate-700 dark:text-slate-350 shadow-sm leading-tight max-w-[80%]">
                  Where should we go?
                </div>
              </div>

              {/* Message 2 */}
              <div className="flex gap-2 items-start">
                {/* SVG Avatar B */}
                <svg className="w-7 h-7 rounded-full flex-shrink-0" viewBox="0 0 32 32">
                  <circle cx="16" cy="16" r="16" fill="#DBEAFE" />
                  <path d="M12 11C12 8 15 6 18 6V10" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="16" cy="17" r="4.5" fill="#60A5FA" />
                  <path d="M6 28C6 24 10 22 16 22S26 24 26 28" fill="#2563EB" />
                </svg>
                <div className="bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 rounded-2xl rounded-tl-none px-3.5 py-2 text-[11px] text-slate-700 dark:text-slate-350 shadow-sm leading-tight max-w-[80%]">
                  Beaches? Or mountains?
                </div>
              </div>

              {/* Message 3 with Typing indicator */}
              <div className="flex gap-2 items-start relative">
                {/* SVG Avatar C */}
                <svg className="w-7 h-7 rounded-full flex-shrink-0" viewBox="0 0 32 32">
                  <circle cx="16" cy="16" r="16" fill="#E0F2FE" />
                  <circle cx="16" cy="17" r="4.5" fill="#38BDF8" />
                  <path d="M6 28C6 24 10 22 16 22S26 24 26 28" fill="#0284C7" />
                </svg>
                <div className="bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 rounded-2xl rounded-tl-none px-3.5 py-2.5 shadow-sm min-w-[50px] flex items-center justify-center">
                  <div className="flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>

                {/* Floating Red Notification Badge */}
                <motion.div 
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute right-0 bottom-1.5 bg-rose-500 border-2 border-white dark:border-slate-900 rounded-full px-2 py-0.5 shadow-md flex items-center justify-center"
                >
                  <span className="text-[9px] font-black text-white tracking-tight">200+</span>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: One Person Does Everything */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -8 }}
            className="glass p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/60 shadow-sm hover:shadow-xl hover:border-indigo-500/20 dark:hover:border-indigo-400/20 transition-all duration-300 flex flex-col justify-between h-[420px]"
          >
            <div className="space-y-4">
              {/* Header Icon */}
              <div className="h-10 w-10 rounded-full bg-rose-50 dark:bg-rose-950/40 flex items-center justify-center text-rose-500 border border-rose-100 dark:border-rose-900/30">
                <User className="h-5 w-5" />
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
                  One Person Does Everything
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Somehow it's always you. Researching, booking, organizing — while everyone else just shows up.
                </p>
              </div>
            </div>

            {/* Stressed Person & Floating Cards Mockup */}
            <div className="bg-slate-50/50 dark:bg-slate-900/40 rounded-2xl h-44 border border-slate-100 dark:border-slate-800/40 relative overflow-hidden mt-6 flex items-end justify-center shadow-inner">
              
              {/* Floating Calendar Card (Top Left) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute top-3 left-3 bg-white dark:bg-slate-850 border border-slate-200/50 dark:border-slate-800/60 rounded-xl p-2 shadow-md flex flex-col items-center justify-center shrink-0 z-20"
              >
                <div className="w-6 h-1.5 bg-rose-500 rounded-t-sm" />
                <div className="grid grid-cols-3 gap-0.5 p-1 bg-slate-50 dark:bg-slate-900 rounded-b-sm">
                  {[...Array(6)].map((_, i) => (
                    <span key={i} className="w-1 h-1 bg-slate-300 dark:bg-slate-650 rounded-full" />
                  ))}
                </div>
              </motion.div>

              {/* Floating Checklist Card (Bottom Left) */}
              <motion.div 
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 3.6, ease: "easeInOut", delay: 0.4 }}
                className="absolute bottom-3 left-3 bg-white dark:bg-slate-850 border border-slate-200/50 dark:border-slate-800/60 rounded-xl p-2 shadow-md flex flex-col gap-1.5 shrink-0 z-20"
              >
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm border border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 flex items-center justify-center text-[7px] text-emerald-600 font-bold">✓</span>
                  <span className="w-7 h-1 bg-slate-200 dark:bg-slate-700 rounded" />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm border border-slate-350 bg-slate-50 dark:bg-slate-900" />
                  <span className="w-9 h-1 bg-slate-200 dark:bg-slate-700 rounded" />
                </div>
              </motion.div>

              {/* Floating Flight Ticket Card (Bottom Right) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3.8, ease: "easeInOut", delay: 0.8 }}
                className="absolute bottom-6 right-3 bg-white dark:bg-slate-850 border border-slate-200/50 dark:border-slate-800/60 rounded-xl p-2.5 shadow-md flex items-center gap-1.5 shrink-0 z-20"
              >
                <svg className="w-4.5 h-4.5 text-indigo-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                </svg>
                <div className="space-y-1">
                  <div className="w-8 h-1 bg-slate-200 dark:bg-slate-700 rounded" />
                  <div className="w-6 h-0.5 bg-slate-150 dark:bg-slate-800 rounded" />
                </div>
              </motion.div>

              {/* Stressed cloud bubble */}
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute top-6 right-12 z-20 bg-slate-100 dark:bg-slate-800 rounded-full px-2 py-1 flex items-center gap-0.5 border border-slate-200/50 dark:border-slate-750"
              >
                <svg className="w-4 h-4 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 3a6 6 0 0 0-9 9 6 6 0 0 0 9 9 6 6 0 0 0 9-9 6 6 0 0 0-9-9Z" />
                  <path d="M9 10a1.5 1.5 0 0 1 3 0v4a1.5 1.5 0 0 1-3 0" />
                </svg>
              </motion.div>

              {/* Central Character SVG Illustration */}
              <div className="relative w-40 h-36 flex items-end justify-center z-10">
                <svg className="w-32 h-32" viewBox="0 0 160 160" fill="none">
                  {/* Hair background */}
                  <circle cx="80" cy="50" r="18" fill="#2E2422" />
                  <path d="M52 82C52 60 58 52 80 52C102 52 108 60 108 82C108 98 100 106 80 106C60 106 52 98 52 82Z" fill="#2E2422" />
                  {/* Hair bun */}
                  <circle cx="80" cy="28" r="11" fill="#2E2422" />
                  
                  {/* Face */}
                  <circle cx="80" cy="84" r="23" fill="#FCE5DC" />
                  
                  {/* Eyes (Stressed down curves) */}
                  <path d="M71 82Q75 86 73 88" stroke="#2E2422" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M89 82Q85 86 87 88" stroke="#2E2422" strokeWidth="2.5" strokeLinecap="round" />
                  {/* Mouth (unhappy line) */}
                  <path d="M76 97Q80 94 84 97" stroke="#2E2422" strokeWidth="2.5" strokeLinecap="round" />
                  
                  {/* Arms holding head */}
                  <path d="M48 94C45 76 54 62 66 62" stroke="#FCE5DC" strokeWidth="7.5" strokeLinecap="round" />
                  <path d="M112 94C115 76 106 62 94 62" stroke="#FCE5DC" strokeWidth="7.5" strokeLinecap="round" />
                  
                  {/* Purple Clothes */}
                  <path d="M40 144C40 120 52 110 80 110S120 120 120 144V160H40V144Z" fill="#8B5CF6" />
                  
                  {/* Laptop */}
                  <path d="M48 148H112L118 160H42L48 148Z" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="2" />
                  <path d="M58 148V130H102V148" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
                </svg>
              </div>

            </div>
          </motion.div>

          {/* Card 3: Nobody Can Agree */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -8 }}
            className="glass p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/60 shadow-sm hover:shadow-xl hover:border-indigo-500/20 dark:hover:border-indigo-400/20 transition-all duration-300 flex flex-col justify-between h-[420px]"
          >
            <div className="space-y-4">
              {/* Header Icon */}
              <div className="h-10 w-10 rounded-full bg-rose-50 dark:bg-rose-950/40 flex items-center justify-center text-rose-500 border border-rose-100 dark:border-rose-900/30">
                <ArrowUpDown className="h-5 w-5" />
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
                  Nobody Can Agree
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  She wants museums, he wants beaches, they want food tours. Everyone's frustrated.
                </p>
              </div>
            </div>

            {/* Disagreeing Friends & Preferences Mockup */}
            <div className="bg-slate-50/50 dark:bg-slate-900/40 rounded-2xl h-44 border border-slate-100 dark:border-slate-800/40 relative overflow-hidden mt-6 flex items-end justify-center shadow-inner px-2">
              
              {/* Floating Museum Bubble (Girl 1 - Left) */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute top-3 left-4 bg-white dark:bg-slate-850 border border-slate-200/50 dark:border-slate-800/40 rounded-2xl p-2 shadow-lg text-rose-500 shrink-0 z-20"
              >
                <Landmark className="h-4.5 w-4.5" />
              </motion.div>

              {/* Floating PalmTree Bubble (Guy 1 - Center) */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ repeat: Infinity, duration: 3.4, ease: "easeInOut", delay: 0.3 }}
                className="absolute top-1 left-[43%] bg-white dark:bg-slate-850 border border-slate-200/50 dark:border-slate-800/40 rounded-2xl p-2 shadow-lg text-sky-500 shrink-0 z-20"
              >
                <Palmtree className="h-4.5 w-4.5" />
              </motion.div>

              {/* Floating Utensils Bubble (Guy 2 - Right) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut", delay: 0.6 }}
                className="absolute top-3 right-4 bg-white dark:bg-slate-850 border border-slate-200/50 dark:border-slate-800/40 rounded-2xl p-2 shadow-lg text-amber-500 shrink-0 z-20"
              >
                <Utensils className="h-4.5 w-4.5" />
              </motion.div>

              {/* Characters Row */}
              <div className="flex justify-between items-end w-full max-w-[240px] px-1 relative z-10">
                {/* Character 1 (Girl Left) */}
                <div className="flex flex-col items-center">
                  <svg className="w-16 h-18" viewBox="0 0 64 72">
                    {/* Head */}
                    <circle cx="32" cy="28" r="12" fill="#FBCFE8" />
                    {/* Hair */}
                    <path d="M18 28C18 16 24 12 32 12S46 16 46 28C46 34 44 36 40 36C38 32 36 28 32 28S26 32 24 36C20 36 18 34 18 28Z" fill="#BE185D" />
                    {/* Eyes look sideways (left) */}
                    <circle cx="28" cy="28" r="1.5" fill="#312E81" />
                    <circle cx="36" cy="28" r="1.5" fill="#312E81" />
                    {/* Clothes */}
                    <path d="M14 62C14 50 20 44 32 44S50 50 50 62V72H14V62Z" fill="#DB2777" />
                  </svg>
                </div>

                {/* Character 2 (Guy Center) */}
                <div className="flex flex-col items-center">
                  <svg className="w-16 h-18" viewBox="0 0 64 72">
                    {/* Head */}
                    <circle cx="32" cy="28" r="12" fill="#FED7AA" />
                    {/* Hair */}
                    <path d="M20 22C20 16 26 12 32 12S44 16 44 22V26H20V22Z" fill="#78350F" />
                    {/* Eyes look straight */}
                    <circle cx="28" cy="28" r="1.5" fill="#2E2422" />
                    <circle cx="36" cy="28" r="1.5" fill="#2E2422" />
                    {/* Clothes */}
                    <path d="M14 62C14 50 20 44 32 44S50 50 50 62V72H14V62Z" fill="#2563EB" />
                  </svg>
                </div>

                {/* Character 3 (Guy Right) */}
                <div className="flex flex-col items-center">
                  <svg className="w-16 h-18" viewBox="0 0 64 72">
                    {/* Head */}
                    <circle cx="32" cy="28" r="12" fill="#FFE4E6" />
                    {/* Hair */}
                    <path d="M20 24C20 16 25 14 32 14S44 16 44 24" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
                    {/* Glasses */}
                    <rect x="22" y="24" width="8" height="6" rx="2" stroke="#1E293B" strokeWidth="1.5" fill="none" />
                    <rect x="34" y="24" width="8" height="6" rx="2" stroke="#1E293B" strokeWidth="1.5" fill="none" />
                    <line x1="30" y1="27" x2="34" y2="27" stroke="#1E293B" strokeWidth="1.5" />
                    {/* Clothes */}
                    <path d="M14 62C14 50 20 44 32 44S50 50 50 62V72H14V62Z" fill="#10B981" />
                  </svg>
                </div>
              </div>

            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}
