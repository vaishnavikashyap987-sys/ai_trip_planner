import React from 'react';
import { Mail, Phone, MapPin, Compass, ArrowRight } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-slate-200/50 dark:border-slate-800/60 bg-gradient-to-b from-pink-100/40 via-rose-50/20 to-white dark:from-pink-950/10 dark:via-slate-950/85 dark:to-slate-950 py-16 transition-colors duration-300 w-full">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 space-y-12">
        
        {/* Top Section: Brand Info & Grid Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Col 1: Brand details (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            <Logo className="h-9 w-auto text-indigo-600 dark:text-white" />
            
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-md font-medium">
              Aventra is a world-class AI travel planner designed for modern explorers. Instantly generate optimized custom itineraries, coordinates, and routes using the power of intelligence.
            </p>

            {/* Newsletter */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Subscribe to Travel Updates</p>
              <div className="flex items-center max-w-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-1.5 focus-within:border-indigo-500/50 focus-within:ring-2 focus-within:ring-indigo-500/10 transition-all shadow-sm">
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="bg-transparent text-xs text-slate-800 dark:text-white placeholder-slate-450 dark:placeholder-slate-400 px-3 py-2.5 w-full focus:outline-none"
                />
                <button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl p-2.5 shadow-sm transition-all cursor-pointer">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation Links (3 Columns) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Popular Collections
            </h4>
            <ul className="space-y-3 text-xs text-slate-650 dark:text-slate-350 font-bold">
              <li>
                <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1.5">
                  <Compass className="h-4 w-4 text-indigo-500" /> Bali Beach Retreat
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1.5">
                  <Compass className="h-4 w-4 text-indigo-500" /> Swiss Alps Glacier Tour
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1.5">
                  <Compass className="h-4 w-4 text-indigo-500" /> Santorini Sunset Getaway
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1.5">
                  <Compass className="h-4 w-4 text-indigo-500" /> Kyoto Cultural Walks
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Details (4 Columns) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Get in Touch
            </h4>
            
            <div className="space-y-4 font-semibold">
              {/* Email */}
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 flex items-center justify-center text-slate-500 dark:text-slate-400 shadow-sm">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-wider">Email Us</p>
                  <a href="mailto:concierge@aventra.com" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-xs text-slate-700 dark:text-slate-300">
                    concierge@aventra.com
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 flex items-center justify-center text-slate-500 dark:text-slate-400 shadow-sm mt-0.5">
                  <MapPin className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-wider">Headquarters</p>
                  <p className="text-xs text-slate-700 dark:text-slate-300">Delhi, India</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Section: Copyright & Socials */}
        <div className="border-t border-slate-200/50 dark:border-slate-800/80 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-550 dark:text-slate-400 font-medium">
          <div className="flex items-center gap-1.5">
            <span>&copy; {new Date().getFullYear()} Aventra. All rights reserved.</span>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" title="Twitter">
              <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" title="Instagram">
              <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors" title="Github">
              <svg className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
            </a>
          </div>
          
          <div className="flex gap-4 font-semibold">
            <a href="#" className="hover:underline hover:text-slate-800 dark:hover:text-white transition-colors">Privacy Policy</a>
            <span>&bull;</span>
            <a href="#" className="hover:underline hover:text-slate-800 dark:hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
