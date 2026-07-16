import React from 'react';
import { Mail, Phone, MapPin, Compass, ArrowRight } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-slate-200 dark:border-slate-800/30 select-none shadow-2xl transition-all duration-300 w-full">
      
      {/* Background Image of footer.png */}
      <div className="absolute inset-0 w-full h-full">
        <img 
          src="/footer.png" 
          alt="Travel Landscape Background" 
          className="w-full h-full object-cover" 
        />
        {/* Soft responsive overlay, no blur to keep the background photo sharp and clear */}
        <div className="absolute inset-0 bg-white/50 dark:bg-slate-950/70 pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 sm:px-12 py-16 space-y-12">
        
        {/* Top Section: Brand Info & Grid Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Col 1: Brand details (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            <Logo className="h-9 w-auto" />
            
            <p className="text-xs sm:text-sm text-slate-650 dark:text-slate-300 leading-relaxed max-w-md">
              AventraAI draws your next custom journey in seconds. Experience custom-tailored day-by-day itineraries, smart routing maps, and instant refinements powered by advanced intelligence.
            </p>

            {/* Newsletter or minor interactive segment */}
            <div className="flex items-center max-w-sm bg-slate-100/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 rounded-xl p-1.5 focus-within:border-indigo-500/50 focus-within:ring-2 focus-within:ring-indigo-500/10 transition-all">
              <input 
                type="email" 
                placeholder="Subscribe to travel updates..." 
                className="bg-transparent text-xs text-slate-800 dark:text-white placeholder-slate-450 dark:placeholder-slate-400 px-3 py-2 w-full focus:outline-none"
              />
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg p-2 transition-all cursor-pointer">
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Col 2: Navigation Links (3 Columns) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold text-slate-850 dark:text-white uppercase tracking-wider">
              Explore Destinations
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-350">
              <li>
                <a href="#" className="hover:text-indigo-650 dark:hover:text-indigo-400 hover:underline transition-colors flex items-center gap-1.5">
                  <Compass className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" /> Bali Luxury Escape
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-650 dark:hover:text-indigo-400 hover:underline transition-colors flex items-center gap-1.5">
                  <Compass className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" /> Udaipur Honeymoon
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-650 dark:hover:text-indigo-400 hover:underline transition-colors flex items-center gap-1.5">
                  <Compass className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" /> Kerala Backwaters
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-650 dark:hover:text-indigo-400 hover:underline transition-colors flex items-center gap-1.5">
                  <Compass className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" /> Tokyo Adventures
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Vaishnavi Details (4 Columns) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-sm font-bold text-slate-850 dark:text-white uppercase tracking-wider">
              Get in Touch
            </h4>
            
            <div className="space-y-3.5">
              {/* Email */}
              <div className="flex items-center gap-3 text-xs sm:text-sm">
                <div className="h-9 w-9 rounded-xl bg-slate-100/90 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-300">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold">Email Us</p>
                  <a href="mailto:vaishnavi@aventraai.com" className="hover:text-indigo-650 dark:hover:text-indigo-400 transition-colors font-medium text-xs text-slate-700 dark:text-slate-300">
                    vaishnavi@aventraai.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3 text-xs sm:text-sm">
                <div className="h-9 w-9 rounded-xl bg-slate-100/90 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-300">
                  <Phone className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold">Call Us</p>
                  <a href="tel:+919876543210" className="hover:text-indigo-650 dark:hover:text-indigo-400 transition-colors font-medium text-xs text-slate-700 dark:text-slate-300">
                    +91 98765 43210
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3 text-xs sm:text-sm">
                <div className="h-9 w-9 rounded-xl bg-slate-100/90 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-300 mt-0.5">
                  <MapPin className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold">Headquarters</p>
                  <p className="font-medium text-xs text-slate-700 dark:text-slate-300">Kochi, Kerala, India</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Section: Copyright & Policy Links */}
        <div className="border-t border-slate-200 dark:border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1.5">
            <span>&copy; {new Date().getFullYear()} AventraAI. All rights reserved.</span>
          </div>
          
          <div className="flex gap-4">
            <a href="#" className="hover:underline hover:text-slate-800 dark:hover:text-white transition-colors">Privacy Policy</a>
            <span>&bull;</span>
            <a href="#" className="hover:underline hover:text-slate-800 dark:hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
