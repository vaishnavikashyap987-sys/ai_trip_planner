import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

function AnimatedCounter({ value, duration = 1.5, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;
    
    let start = 0;
    const end = parseFloat(value);
    if (start === end) return;

    let totalMiliseconds = duration * 1000;
    let incrementTime = Math.abs(Math.floor(totalMiliseconds / end));
    if (incrementTime < 10) incrementTime = 10;

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function Statistics() {
  return (
    <section className="py-20 relative overflow-hidden bg-slate-900 text-white rounded-[40px] my-16 select-none shadow-2xl">
      {/* Abstract design elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:30px_30px]" />
      <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] rounded-full bg-indigo-500/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] rounded-full bg-purple-500/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        {/* STAT 1 */}
        <div className="space-y-2">
          <div className="text-5xl sm:text-6xl font-black text-indigo-400 tracking-tight font-sans">
            <AnimatedCounter value="20" suffix="K+" />
          </div>
          <p className="text-sm font-bold uppercase tracking-widest text-slate-400">Trips Generated</p>
          <p className="text-xs text-slate-500 max-w-xs mx-auto">Custom itineraries curated dynamically across cities, beaches, and scenic spots.</p>
        </div>

        {/* STAT 2 */}
        <div className="space-y-2 border-y md:border-y-0 md:border-x border-slate-800/80 py-8 md:py-0">
          <div className="text-5xl sm:text-6xl font-black text-purple-405 tracking-tight font-sans">
            <AnimatedCounter value="120" suffix="+" />
          </div>
          <p className="text-sm font-bold uppercase tracking-widest text-slate-400">Destinations Supported</p>
          <p className="text-xs text-slate-500 max-w-xs mx-auto">From Indian scenic villages to global capitals like Paris, London, and Tokyo.</p>
        </div>

        {/* STAT 3 */}
        <div className="space-y-2">
          <div className="text-5xl sm:text-6xl font-black text-emerald-400 tracking-tight font-sans">
            <AnimatedCounter value="95" suffix="%" />
          </div>
          <p className="text-sm font-bold uppercase tracking-widest text-slate-400">Satisfaction Score</p>
          <p className="text-xs text-slate-500 max-w-xs mx-auto">Travelers rating their dynamic mapping, schedule changes, and local suggestions as flawless.</p>
        </div>
      </div>
    </section>
  );
}
